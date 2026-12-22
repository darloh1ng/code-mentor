import {
  COMPACT_WIDTH,
  PILL_PULL_MAX,
  PULL_CLOSE_DURATION,
  PULL_MAX,
  PULL_RESISTANCE,
  PULL_SMOOTHNESS,
  PULL_THRESHOLD,
  SWIPE_SMOOTHNESS,
  SWIPE_THRESHOLD,
} from '../config.js';
import { getActiveGesture, lockGesture, unlockGesture } from '../core/gestures.js';
import { createSmoothMotion } from '../core/motion.js';
import {
  clamp,
  getActiveElement,
  getCompactWidth,
  getWideWidth,
  reducedMotion,
} from '../core/utils.js';

export const setupDrawer = ({
  drawer,
  trigger,
  closeEdge,
  edgeHandle,
  header,
  rail,
  railResizer,
  onClose,
  onEscapeOverlay,
}) => {
  let drawerMode = 'closed';
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeStartTime = 0;
  let swipeStartPosition = 0;
  let currentDeltaX = 0;
  let swipePointerId = null;
  let swipeZone = null;
  let swipeCompactWidth = COMPACT_WIDTH;
  let swipeWideWidth = 920;
  let isSwiping = false;
  let modeAtStart = 'closed';
  let hasMoved = false;
  let maxSwipeDistance = 0;
  let lastBackquoteTime = 0;
  let lastBackquoteTarget = null;

  drawer.inert = true;
  rail.inert = true;

  const clearRailSwipeStyles = () => {
    rail.style.removeProperty('width');
    rail.style.removeProperty('opacity');
    rail.style.removeProperty('padding-inline');
    rail.style.removeProperty('border-left-color');
  };

  const renderSwipe = (position) => {
    const compact = swipeCompactWidth;
    const wide = swipeWideWidth;
    const width = clamp(position, compact, wide);
    const offset = position > wide
      ? -(position - wide)
      : Math.max(0, compact - position);

    const progress = wide > compact
      ? clamp((width - compact) / (wide - compact), 0, 1)
      : 0;

    const smoothProgress = progress * progress * (3 - 2 * progress);
    const opacity = clamp((progress - 0.12) / 0.74, 0, 1);

    drawer.style.width = width + 'px';
    drawer.style.transform = `translateX(${offset}px)`;

    rail.style.width = 215 * smoothProgress + 'px';
    rail.style.paddingInline = 12 * smoothProgress + 'px';
    rail.style.opacity = String(opacity);
    rail.style.borderLeftColor = `rgba(255, 255, 255, ${0.055 * smoothProgress})`;
  };

  const swipeMotion = createSmoothMotion(0, renderSwipe);

  const getPullDistance = (distance) => {
    return PULL_MAX * (1 - Math.exp(-distance / PULL_RESISTANCE));
  };

  const updatePullEffect = (distance) => {
    const pull = PILL_PULL_MAX * (1 - Math.exp(-distance / 48));

    edgeHandle.style.setProperty('--cm-pill-pull', -pull + 'px');
  };

  const clearPullEffect = () => {
    edgeHandle.style.removeProperty('--cm-pill-pull');
  };

  const setDrawerMode = (mode) => {
    if (mode === 'wide' && getWideWidth() <= getCompactWidth() + 1) {
      mode = 'compact';
    }

    drawerMode = mode;

    if (mode === 'closed') {
      onClose?.();
    }

    drawer.classList.remove('is-swiping');
    drawer.classList.toggle('open', mode !== 'closed');
    drawer.classList.toggle('is-wide', mode === 'wide');

    drawer.style.removeProperty('transform');

    drawer.style.width = (
      mode === 'wide' ? getWideWidth() : getCompactWidth()
    ) + 'px';

    clearRailSwipeStyles();

    trigger.classList.toggle('is-hidden', mode !== 'closed');

    closeEdge.classList.toggle('is-visible', mode !== 'closed');

    railResizer.tabIndex = mode === 'wide' ? 0 : -1;
    rail.inert = mode !== 'wide';

    if (mode === 'closed') {
      const active = getActiveElement();

      if (active && drawer.contains(active)) {
        active.blur();
      }

      drawer.inert = true;
    } else {
      drawer.inert = false;
    }
  };

  closeEdge.addEventListener('click', () => {
    if (getActiveGesture()) return;

    setDrawerMode('closed');
  });

  const launchDrawer = () => {
    if (reducedMotion.matches) {
      edgeHandle.classList.remove('is-dragging');

      clearPullEffect();

      setDrawerMode('closed');
      return;
    }

    if (!lockGesture('launch', 'default')) return;

    const start = getComputedStyle(drawer).transform;

    drawer.classList.add('is-launching');
    drawer.inert = true;

    const animation = drawer.animate(
      [
        {
          transform: start,
          offset: 0,
          easing: 'cubic-bezier(0.42, 0, 0.72, 0.48)',
        },
        {
          transform: 'translateX(13%)',
          offset: 0.24,
          easing: 'cubic-bezier(0.2, 0.68, 0.22, 1)',
        },
        {
          transform: 'translateX(calc(100% + 48px))',
          offset: 1,
        },
      ],
      {
        duration: PULL_CLOSE_DURATION,
        fill: 'forwards',
      }
    );

    const finish = () => {
      edgeHandle.classList.remove('is-dragging');

      clearPullEffect();

      drawer.classList.remove('is-launching');

      setDrawerMode('closed');

      drawer.getBoundingClientRect();

      animation.oncancel = null;
      animation.cancel();

      unlockGesture('launch');
    };

    animation.onfinish = finish;
    animation.oncancel = finish;
  };

  const startSwipe = (e) => {
    if (e.button !== 0 || !e.isPrimary || isSwiping) return;
    if (!lockGesture('drawer', 'grabbing')) return;

    e.preventDefault();

    isSwiping = true;
    hasMoved = false;
    maxSwipeDistance = 0;

    swipeZone = e.currentTarget;
    swipePointerId = e.pointerId;
    modeAtStart = drawerMode;

    swipeStartX = e.clientX;
    swipeStartY = e.clientY;
    swipeStartTime = performance.now();

    currentDeltaX = 0;

    swipeCompactWidth = getCompactWidth();
    swipeWideWidth = getWideWidth();

    const rect = drawer.getBoundingClientRect();

    swipeStartPosition = modeAtStart === 'closed'
      ? -48
      : clamp(window.innerWidth - 12 - rect.left, 0, swipeWideWidth);

    swipeZone.setPointerCapture(e.pointerId);

    if (swipeZone === edgeHandle) {
      edgeHandle.classList.add('is-dragging');
    }
  };

  const moveSwipe = (e) => {
    if (!isSwiping || e.pointerId !== swipePointerId) return;

    currentDeltaX = e.clientX - swipeStartX;

    const deltaY = e.clientY - swipeStartY;

    maxSwipeDistance = Math.max(
      maxSwipeDistance,
      Math.hypot(currentDeltaX, deltaY)
    );

    if (!hasMoved) {
      if (Math.abs(currentDeltaX) < SWIPE_THRESHOLD) return;
      if (Math.abs(currentDeltaX) < Math.abs(deltaY) * 0.5) return;

      hasMoved = true;

      drawer.classList.add('is-swiping');

      if (modeAtStart === 'closed') {
        trigger.classList.add('is-hidden');
      }

      swipeMotion.move(swipeStartPosition, 0);
    }

    let position = swipeStartPosition - currentDeltaX;

    if (modeAtStart === 'wide') {
      if (swipeZone === edgeHandle && currentDeltaX < 0) {
        const distance = -currentDeltaX;
        const pull = getPullDistance(distance);

        updatePullEffect(distance);

        swipeMotion.move(
          swipeWideWidth + pull,
          PULL_SMOOTHNESS
        );

        return;
      }

      clearPullEffect();

      position = clamp(position, swipeCompactWidth, swipeWideWidth);
    } else {
      position = clamp(position, -48, swipeWideWidth);
    }

    swipeMotion.move(position, SWIPE_SMOOTHNESS);
  };

  const finishSwipe = (e) => {
    if (!isSwiping || e.pointerId !== swipePointerId) return;

    const zone = swipeZone;
    const cancelled = e.type === 'pointercancel' || e.type === 'lostpointercapture';

    if (!cancelled) {
      currentDeltaX = e.clientX - swipeStartX;

      const deltaY = e.clientY - swipeStartY;

      maxSwipeDistance = Math.max(
        maxSwipeDistance,
        Math.hypot(currentDeltaX, deltaY)
      );

      if (
        !hasMoved &&
        Math.abs(currentDeltaX) >= SWIPE_THRESHOLD &&
        Math.abs(currentDeltaX) >= Math.abs(deltaY) * 0.5
      ) {
        hasMoved = true;
      }
    }

    isSwiping = false;
    swipePointerId = null;
    swipeZone = null;

    swipeMotion.stop();

    unlockGesture('drawer');

    const shouldLaunch =
      !cancelled &&
      hasMoved &&
      modeAtStart === 'wide' &&
      zone === edgeHandle &&
      -currentDeltaX >= PULL_THRESHOLD;

    if (shouldLaunch) {
      launchDrawer();
      return;
    }

    edgeHandle.classList.remove('is-dragging');

    clearPullEffect();

    if (cancelled) {
      setDrawerMode(modeAtStart);
      return;
    }

    if (
      hasMoved &&
      modeAtStart === 'wide' &&
      zone === edgeHandle &&
      currentDeltaX < 0
    ) {
      drawer.getBoundingClientRect();

      setDrawerMode('wide');
      return;
    }

    if (!hasMoved) {
      if (maxSwipeDistance > 8) {
        setDrawerMode(modeAtStart);
        return;
      }

      if (zone === trigger) {
        setDrawerMode('compact');
      } else if (zone === edgeHandle) {
        setDrawerMode('closed');
      }

      return;
    }

    const elapsed = Math.max(1, performance.now() - swipeStartTime);
    const distance = Math.abs(currentDeltaX);
    const velocity = distance / elapsed;
    const isFling = velocity > 0.38 && distance >= 22;
    const widthDifference = swipeWideWidth - swipeCompactWidth;
    const switchDistance = clamp(widthDifference * 0.16, 36, 75);
    const closeDistance = clamp(swipeCompactWidth * 0.22, 55, 92);

    let nextMode = modeAtStart;

    if (modeAtStart === 'wide') {
      if (currentDeltaX > 0 && (distance >= switchDistance || isFling)) {
        nextMode = 'compact';
      } else {
        nextMode = 'wide';
      }
    } else if (modeAtStart === 'compact') {
      if (currentDeltaX > 0) {
        if (distance >= closeDistance || isFling) {
          nextMode = 'closed';
        }
      } else if (currentDeltaX < 0) {
        if (distance >= switchDistance || isFling) {
          nextMode = 'wide';
        }
      }
    } else if (modeAtStart === 'closed') {
      const pullLeft = -currentDeltaX;

      if (pullLeft > 0 && (pullLeft >= closeDistance || isFling)) {
        nextMode = pullLeft >= (swipeCompactWidth + swipeWideWidth) * 0.5
          ? 'wide'
          : 'compact';
      }
    }

    if (drawer.classList.contains('is-swiping')) {
      drawer.getBoundingClientRect();
    }

    setDrawerMode(nextMode);
  };

  [trigger, edgeHandle, header].forEach((zone) => {
    zone.addEventListener('pointerdown', startSwipe);
    zone.addEventListener('pointermove', moveSwipe);
    zone.addEventListener('pointerup', finishSwipe);
    zone.addEventListener('pointercancel', finishSwipe);
    zone.addEventListener('lostpointercapture', finishSwipe);
  });

  window.addEventListener('resize', () => {
    if (isSwiping) return;

    if (drawerMode === 'wide' && getWideWidth() <= getCompactWidth() + 1) {
      setDrawerMode('compact');
      return;
    }

    drawer.style.width = (
      drawerMode === 'wide' ? getWideWidth() : getCompactWidth()
    ) + 'px';
  });

  document.addEventListener('keydown', (e) => {
    if (getActiveGesture()) return;

    if (e.key === 'Escape' && drawerMode !== 'closed') {
      if (onEscapeOverlay?.()) {
        e.preventDefault();
        return;
      }

      setDrawerMode('closed');
      return;
    }

    if (
      e.altKey ||
      e.ctrlKey ||
      e.metaKey ||
      e.repeat ||
      e.isComposing ||
      e.code !== 'Backquote'
    ) {
      return;
    }

    const active = getActiveElement();

    const isTyping =
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.isContentEditable);

    if (!isTyping) {
      if (e.shiftKey) return;

      e.preventDefault();

      setDrawerMode(drawerMode === 'closed' ? 'compact' : 'closed');

      return;
    }

    if (!drawer.contains(active)) return;

    const now = performance.now();

    if (
      lastBackquoteTime > 0 &&
      now - lastBackquoteTime < 320 &&
      lastBackquoteTarget === active
    ) {
      e.preventDefault();

      lastBackquoteTime = 0;
      lastBackquoteTarget = null;

      if (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') {
        const pos = active.selectionStart || 0;

        if (pos > 0 && /[ёЁ`~]/.test(active.value[pos - 1])) {
          active.value = active.value.slice(0, pos - 1) + active.value.slice(pos);

          active.setSelectionRange(pos - 1, pos - 1);
          active.dispatchEvent(new Event('input', { bubbles: true }));
        }
      } else if (active.isContentEditable) {
        const selection = window.getSelection();

        if (selection?.rangeCount && selection.isCollapsed) {
          const range = selection.getRangeAt(0);
          const node = range.startContainer;
          const offset = range.startOffset;

          if (
            node.nodeType === Node.TEXT_NODE &&
            offset > 0 &&
            /[ёЁ`~]/.test(node.textContent[offset - 1])
          ) {
            range.setStart(node, offset - 1);
            range.deleteContents();

            selection.removeAllRanges();
            selection.addRange(range);

            active.dispatchEvent(new Event('input', { bubbles: true }));
          }
        }
      }

      setDrawerMode('closed');
    } else {
      lastBackquoteTime = now;
      lastBackquoteTarget = active;
    }
  });

  return {
    setMode: setDrawerMode,
  };
};