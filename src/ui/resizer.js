import {
  DEFAULT_RATIO,
  RAIL_DEFAULT_RATIO,
  RAIL_MIN_HEIGHT,
  RESET_SMOOTHNESS,
  RESIZE_SMOOTHNESS,
  SNAP_SMOOTHNESS,
  STORAGE_RAIL_KEY,
} from '../config.js';
import { getActiveGesture, lockGesture, unlockGesture } from '../core/gestures.js';
import { createSmoothMotion } from '../core/motion.js';
import { storage } from '../core/storage.js';
import { clamp } from '../core/utils.js';

export const setupResizer = ({
  name,
  handle,
  container,
  tick,
  motion,
  getDefaultRatio,
  getLimits,
  apply,
  onStart,
  onFinish,
}) => {
  let dragging = false;
  let pointerId = null;
  let dragOffset = 0;
  let wasSnapped = true;
  let snapTimer = 0;
  let resetTimer = 0;
  let startY = 0;
  let moved = false;

  const flashSnap = () => {
    clearTimeout(snapTimer);

    tick.classList.add('is-snapped');

    snapTimer = setTimeout(() => {
      tick.classList.remove('is-snapped');
    }, 340);
  };

  const reset = () => {
    clearTimeout(resetTimer);

    onStart?.();

    handle.classList.add('is-snapped');

    apply(getDefaultRatio(), RESET_SMOOTHNESS);
    flashSnap();

    wasSnapped = true;

    onFinish?.();

    resetTimer = setTimeout(() => {
      handle.classList.remove('is-snapped');
    }, 450);
  };

  handle.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || dragging || !e.isPrimary) return;
    if (!lockGesture(name, 'row-resize')) return;

    e.preventDefault();

    clearTimeout(resetTimer);

    const rect = handle.getBoundingClientRect();

    dragging = true;
    moved = false;
    pointerId = e.pointerId;
    startY = e.clientY;
    dragOffset = e.clientY - (rect.top + rect.height / 2);
    wasSnapped = Math.abs(motion.get() - getDefaultRatio()) < 0.1;

    handle.classList.remove('is-snapped');
    handle.classList.add('is-dragging');

    container.classList.add('is-dragging');

    handle.setPointerCapture(e.pointerId);

    onStart?.();
  });

  handle.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pointerId) return;

    if (!moved && Math.abs(e.clientY - startY) < 2) return;

    moved = true;

    const rect = container.getBoundingClientRect();

    if (!rect.height) return;

    const y = e.clientY - rect.top - dragOffset;
    const defaultRatio = getDefaultRatio();
    const defaultY = rect.height * (defaultRatio / 100);
    const distance = Math.abs(y - defaultY);
    const snapDistance = wasSnapped ? 19 : 12;
    const attractionDistance = 36;
    const { min, max } = getLimits();

    let percent = clamp((y / rect.height) * 100, min, max);

    if (distance <= snapDistance) {
      percent = defaultRatio;

      handle.classList.add('is-snapped');

      if (!wasSnapped) {
        flashSnap();
        wasSnapped = true;
      }

      apply(percent, SNAP_SMOOTHNESS);
    } else {
      handle.classList.remove('is-snapped');
      wasSnapped = false;

      if (distance < attractionDistance) {
        const strength = 1 - (distance - 12) / (attractionDistance - 12);
        const attraction = strength * strength * 0.72;

        percent += (defaultRatio - percent) * attraction;
      }

      apply(percent, RESIZE_SMOOTHNESS);
    }
  });

  const stop = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;

    dragging = false;
    pointerId = null;

    handle.classList.remove('is-dragging', 'is-snapped');
    container.classList.remove('is-dragging');

    unlockGesture(name);

    if (moved) onFinish?.();
  };

  handle.addEventListener('pointerup', stop);
  handle.addEventListener('pointercancel', stop);
  handle.addEventListener('lostpointercapture', stop);

  handle.addEventListener('dblclick', (e) => {
    e.preventDefault();
    reset();
  });

  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();

      const step = e.shiftKey ? 5 : 2;
      const direction = e.key === 'ArrowUp' ? -1 : 1;
      const { min, max } = getLimits();

      onStart?.();

      apply(clamp(motion.getTarget() + step * direction, min, max), 43);

      onFinish?.();
    } else if (e.key === 'Enter' || e.key === 'Home') {
      e.preventDefault();
      reset();
    }
  });
};

export const setupWorkspaceSplitters = ({
  workspace,
  noteSection,
  resizer,
  defaultTick,
  body,
  railSpace,
  railResizer,
  railDefaultTick,
}) => {
  let railDefaultRatio = RAIL_DEFAULT_RATIO;
  let railRatio = null;
  let noteKeepBottom = false;

  const railMotion = createSmoothMotion(railDefaultRatio, (value) => {
    railSpace.style.setProperty('--cm-rail-ratio', value + '%');
  });

  const noteMotion = createSmoothMotion(DEFAULT_RATIO, (value) => {
    noteSection.style.height = value + '%';

    if (noteKeepBottom) {
      body.scrollTop = body.scrollHeight;
    }
  });

  const updateRailDefault = () => {
    const workspaceRect = workspace.getBoundingClientRect();
    const railRect = railSpace.getBoundingClientRect();

    if (!railRect.height || !workspaceRect.height) return;

    const defaultY =
      workspaceRect.top +
      workspaceRect.height * (DEFAULT_RATIO / 100) +
      0.5;

    railDefaultRatio = clamp(
      ((defaultY - railRect.top) / railRect.height) * 100,
      0,
      100
    );

    railSpace.style.setProperty('--cm-rail-default', railDefaultRatio + '%');
  };

  const getRailLimits = () => {
    const height = railSpace.clientHeight;

    if (!height) return { min: 15, max: 85 };

    const min = Math.min(40, Math.max(12, (RAIL_MIN_HEIGHT / height) * 100));

    return {
      min: Math.min(min, railDefaultRatio),
      max: Math.max(100 - min, railDefaultRatio),
    };
  };

  const renderRailRatio = (duration = 0) => {
    const { min, max } = getRailLimits();
    const value = clamp(railRatio ?? railDefaultRatio, min, max);

    railMotion.move(value, duration);

    railResizer.setAttribute('aria-valuenow', Math.round(value));
    railResizer.setAttribute('aria-valuemin', Math.ceil(min));
    railResizer.setAttribute('aria-valuemax', Math.floor(max));
  };

  const applyRailRatio = (value, duration = 0) => {
    const { min, max } = getRailLimits();

    railRatio = Math.abs(value - railDefaultRatio) < 0.001
      ? null
      : clamp(value, min, max);

    renderRailRatio(duration);
  };

  const saveRailRatio = () => {
    if (railRatio === null) {
      storage.remove(STORAGE_RAIL_KEY);
    } else {
      storage.set(STORAGE_RAIL_KEY, String(railRatio));
    }
  };

  const savedRailRatio = Number(storage.get(STORAGE_RAIL_KEY));

  if (Number.isFinite(savedRailRatio) && savedRailRatio > 0 && savedRailRatio < 100) {
    railRatio = savedRailRatio;
  }

  updateRailDefault();
  renderRailRatio();

  setupResizer({
    name: 'rail',
    handle: railResizer,
    container: railSpace,
    tick: railDefaultTick,
    motion: railMotion,
    getDefaultRatio: () => railDefaultRatio,
    getLimits: getRailLimits,
    apply: applyRailRatio,
    onFinish: saveRailRatio,
  });

  setupResizer({
    name: 'note',
    handle: resizer,
    container: workspace,
    tick: defaultTick,
    motion: noteMotion,
    getDefaultRatio: () => DEFAULT_RATIO,
    getLimits: () => ({ min: 20, max: 85 }),
    apply: (value, duration) => noteMotion.move(value, duration),
    onStart: () => {
      noteKeepBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 30;
    },
  });

  let lastWorkspaceHeight = 0;
  let lastRailHeight = 0;

  const splitObserver = new ResizeObserver(() => {
    const workspaceHeight = workspace.getBoundingClientRect().height;
    const railHeight = railSpace.getBoundingClientRect().height;

    if (
      workspaceHeight === lastWorkspaceHeight &&
      railHeight === lastRailHeight
    ) {
      return;
    }

    lastWorkspaceHeight = workspaceHeight;
    lastRailHeight = railHeight;

    updateRailDefault();

    if (getActiveGesture() !== 'rail') {
      renderRailRatio();
    }
  });

  splitObserver.observe(workspace);
  splitObserver.observe(railSpace);
};