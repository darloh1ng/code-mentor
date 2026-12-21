import { styles } from './styles.js';

const trigger = document.createElement('div');
trigger.id = 'cm-trigger';
document.body.appendChild(trigger);

const closeEdge = document.createElement('div');
closeEdge.id = 'cm-close-edge';
document.body.appendChild(closeEdge);

const styleTag = document.createElement('style');
styleTag.textContent = styles;
document.head.appendChild(styleTag);

const drawer = document.createElement('aside');
drawer.id = 'cm-drawer';
drawer.innerHTML = /*html*/ `
  <div class="cm-edge-handle" title="Нажать — закрыть • Тянуть влево — расширить • Вправо — свернуть"></div>

  <header class="cm-header">
    <span class="cm-title">Code Mentor</span>
  </header>

  <div class="cm-shell">
    <div class="cm-main">
      <div class="cm-workspace">
        <section class="cm-note">
          <div class="cm-note-head">
            <span class="cm-note-label">Конспект</span>
            <div class="cm-note-actions">
              <button class="cm-scroll-top" type="button" title="Наверх конспекта">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button class="cm-copy-btn" type="button" title="Скопировать">Copy</button>
            </div>
          </div>
          <div class="cm-scroll-wrap">
            <div class="cm-note-content" contenteditable="true" spellcheck="false" data-placeholder="Здесь появится конспект..."></div>
          </div>
        </section>

        <div class="cm-resizer" title="Тянуть — изменить размер • Двойной клик — сбросить"></div>
        <div class="cm-default-tick"></div>

        <div class="cm-scroll-wrap">
          <main class="cm-body"></main>
        </div>
      </div>

      <footer class="cm-footer">
        <div class="cm-composer">
          <div class="cm-attach-menu" id="cm-attach-menu" inert>
            <button class="cm-attach-item cm-add-file" type="button">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 15V3.5M12 3.5L7.5 8M12 3.5L16.5 8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M4 14V17.5C4 19.15 5.35 20.5 7 20.5H17C18.65 20.5 20 19.15 20 17.5V14" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Добавить файл</span>
            </button>
          </div>

          <div class="cm-attachments"></div>
          <div class="cm-composer-row">
            <input class="cm-file-input" type="file" multiple hidden />

            <button class="cm-tool-btn cm-attach-btn" type="button" aria-label="Прикрепить файл" aria-expanded="false" aria-controls="cm-attach-menu">
              <svg width="16.8" height="16.8" viewBox="0 0 16 16" fill="none">
                <path d="M8 2.9V13.1M2.9 8H13.1" stroke="currentColor" stroke-width="1.58" stroke-linecap="round"/>
              </svg>
            </button>

            <textarea class="cm-input" rows="1" placeholder="Спросить Code Mentor"></textarea>

            <button class="cm-tool-btn cm-mic-btn" type="button" title="Голосовой ввод">
              <svg width="15.7" height="15.7" viewBox="0 0 16 16" fill="none">
                <rect x="5.8" y="2.1" width="4.4" height="7.3" rx="2.2" stroke="currentColor" stroke-width="1.42"/>
                <path d="M3.3 7.8C3.3 10.4 5.4 12.5 8 12.5C10.6 12.5 12.7 10.4 12.7 7.8M8 12.5V14.4" stroke="currentColor" stroke-width="1.42" stroke-linecap="round"/>
              </svg>
            </button>

            <button class="cm-send" type="button" title="Отправить">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M12.5 4.5V8.5C12.5 9.6 11.6 10.5 10.5 10.5H3.5M3.5 10.5L6.5 7.5M3.5 10.5L6.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>

    <aside class="cm-rail">
      <div class="cm-rail-space">
        <div class="cm-rail-group cm-rail-group--outline">
          <div class="cm-rail-title">
            <span class="cm-rail-title-text">
              <svg class="cm-rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M16 19H3"/>
                <path d="M16 12H3"/>
                <path d="M21 5h.01"/>
                <path d="M21 12h.01"/>
                <path d="M21 19h.01"/>
                <path d="M16 5H3"/>
              </svg>
              <span>Темы</span>
            </span>
            <span class="cm-rail-count" data-count="outline"></span>
          </div>

          <div class="cm-rail-list cm-rail-list--tree" data-rail="outline"></div>

          <button class="cm-rail-more" type="button" tabindex="-1" aria-label="Показать ещё">
            <span>ещё <span class="cm-rail-more-n"></span></span>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>

        <div class="cm-rail-resizer" role="separator" aria-label="Размер блоков навигации" aria-orientation="horizontal" aria-valuenow="60" tabindex="-1" title="Тянуть — изменить размер • Двойной клик — сбросить"></div>
        <div class="cm-rail-default-tick"></div>

        <div class="cm-rail-group cm-rail-group--chat">
          <div class="cm-rail-title">
            <span class="cm-rail-title-text">
              <svg class="cm-rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 7v5l4 2"/>
                <path d="M3 3v5h5"/>
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              </svg>
              <span>Чат</span>
            </span>
            <span class="cm-rail-count" data-count="chat"></span>
          </div>

          <div class="cm-rail-list cm-rail-list--log" data-rail="chat"></div>

          <button class="cm-rail-more" type="button" tabindex="-1" aria-label="Показать ещё">
            <span>ещё <span class="cm-rail-more-n"></span></span>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </aside>
  </div>
`;
document.body.appendChild(drawer);

const edgeHandle = drawer.querySelector('.cm-edge-handle');
const header = drawer.querySelector('.cm-header');
const workspace = drawer.querySelector('.cm-workspace');
const noteSection = drawer.querySelector('.cm-note');
const resizer = drawer.querySelector('.cm-resizer');
const defaultTick = drawer.querySelector('.cm-default-tick');
const noteContent = drawer.querySelector('.cm-note-content');
const scrollTopBtn = drawer.querySelector('.cm-scroll-top');
const copyBtn = drawer.querySelector('.cm-copy-btn');
const body = drawer.querySelector('.cm-body');
const composer = drawer.querySelector('.cm-composer');
const attachmentsBox = drawer.querySelector('.cm-attachments');
const fileInput = drawer.querySelector('.cm-file-input');
const attachBtn = drawer.querySelector('.cm-attach-btn');
const attachMenu = drawer.querySelector('.cm-attach-menu');
const addFileBtn = drawer.querySelector('.cm-add-file');
const micBtn = drawer.querySelector('.cm-mic-btn');
const input = drawer.querySelector('.cm-input');
const sendBtn = drawer.querySelector('.cm-send');
const rail = drawer.querySelector('.cm-rail');
const railSpace = drawer.querySelector('.cm-rail-space');
const railResizer = drawer.querySelector('.cm-rail-resizer');
const railDefaultTick = drawer.querySelector('.cm-rail-default-tick');
const outlineList = drawer.querySelector('[data-rail="outline"]');
const chatList = drawer.querySelector('[data-rail="chat"]');
const outlineCount = drawer.querySelector('[data-count="outline"]');
const chatCount = drawer.querySelector('[data-count="chat"]');

const COMPACT_WIDTH = 420;
const STORAGE_NOTE_KEY = 'cm_note_text_v1';
const STORAGE_RAIL_KEY = 'cm_rail_ratio_v2';
const RAIL_FADE_TOP = 16;
const RAIL_FADE_BOTTOM = 44;
let railDefaultRatio = 60;
const RAIL_MIN_HEIGHT = 96;
const DEFAULT_RATIO = 65;
const SWIPE_THRESHOLD = 5;
const SWIPE_SMOOTHNESS = 21;
const PULL_THRESHOLD = 52;
const PULL_MAX = 42;
const PILL_PULL_MAX = 11;
const PULL_RESISTANCE = 59;
const PULL_SMOOTHNESS = 23;
const PULL_CLOSE_DURATION = 490;
const RESIZE_SMOOTHNESS = 29;
const SNAP_SMOOTHNESS = 52;
const RESET_SMOOTHNESS = 76;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const getCompactWidth = () => {
  return Math.max(1, Math.min(COMPACT_WIDTH, window.innerWidth - 24));
};

const getWideWidth = () => {
  return Math.max(
    getCompactWidth(),
    Math.min(920, Math.round(window.innerWidth * 0.78), window.innerWidth - 24)
  );
};

const getScrollBehavior = () => reducedMotion.matches ? 'auto' : 'smooth';

let drawerMode = 'closed';
let outlineItems = [];
let chatItems = [];
let spyLocked = false;
let railRatio = null;
let noteKeepBottom = false;
let activeGesture = null;
let previousSelect = '';
let previousCursor = '';

drawer.inert = true;
rail.inert = true;

const lockGesture = (name, cursor) => {
  if (activeGesture) return false;

  activeGesture = name;

  previousSelect = document.body.style.userSelect;
  previousCursor = document.body.style.cursor;

  document.body.style.userSelect = 'none';
  document.body.style.cursor = cursor;

  return true;
};

const unlockGesture = (name) => {
  if (activeGesture !== name) return;

  activeGesture = null;

  document.body.style.userSelect = previousSelect;
  document.body.style.cursor = previousCursor;
};

const createSmoothMotion = (initialValue, render) => {
  let current = initialValue;
  let target = initialValue;
  let frame = 0;
  let lastTime = 0;
  let smoothness = RESIZE_SMOOTHNESS;

  const animate = (time) => {
    const delta = lastTime ? Math.min(time - lastTime, 50) : 16.67;

    lastTime = time;

    const factor = 1 - Math.exp(-delta / smoothness);

    current += (target - current) * factor;

    if (Math.abs(target - current) < 0.015) {
      current = target;
      frame = 0;
      lastTime = 0;
      render(current);
      return;
    }

    render(current);
    frame = requestAnimationFrame(animate);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    target = current;
  };

  const move = (value, duration = RESIZE_SMOOTHNESS) => {
    target = value;
    smoothness = duration;

    if (reducedMotion.matches || duration === 0) {
      stop();
      current = value;
      target = value;
      render(current);
      return;
    }

    if (!frame) {
      frame = requestAnimationFrame(animate);
    }
  };

  const get = () => current;
  const getTarget = () => target;

  return { move, stop, get, getTarget };
};

const flashElement = (el, className) => {
  if (!el) return;

  el.classList.add(className);

  setTimeout(() => el.classList.remove(className), 650);
};

const updateRailScroll = (list) => {
  const group = list.closest('.cm-rail-group');
  const more = group.querySelector('.cm-rail-more');
  const rows = list.querySelectorAll('.cm-rail-item');
  const last = rows[rows.length - 1];
  const visibleBottom = list.scrollTop + list.clientHeight;
  const hasAbove = list.scrollTop > 2;
  const hasBelow = !!last && last.offsetTop + last.offsetHeight > visibleBottom + 1;

  list.style.setProperty('--cm-fade-top', hasAbove ? RAIL_FADE_TOP + 'px' : '0px');
  list.style.setProperty('--cm-fade-bottom', hasBelow ? RAIL_FADE_BOTTOM + 'px' : '0px');

  if (hasBelow) {
    const edge = visibleBottom - RAIL_FADE_BOTTOM * 0.5;
    let hidden = 0;

    rows.forEach((el) => {
      if (el.offsetTop >= edge) hidden++;
    });

    more.querySelector('.cm-rail-more-n').textContent = Math.max(1, hidden);
  }

  more.classList.toggle('is-visible', hasBelow);
};

const revealRailItem = (list, el) => {
  if (!el || !list.clientHeight) return;

  const padTop = 24;
  const padBottom = RAIL_FADE_BOTTOM + 8;
  const top = el.offsetTop;
  const bottom = top + el.offsetHeight;

  if (top < list.scrollTop + padTop) {
    list.scrollTo({
      top: Math.max(0, top - padTop),
      behavior: getScrollBehavior(),
    });
  } else if (bottom > list.scrollTop + list.clientHeight - padBottom) {
    list.scrollTo({
      top: bottom - list.clientHeight + padBottom,
      behavior: getScrollBehavior(),
    });
  }
};

const scrollNoteToHeading = (el) => {
  const top =
    el.getBoundingClientRect().top -
    noteContent.getBoundingClientRect().top +
    noteContent.scrollTop;

  noteContent.scrollTo({
    top: Math.max(0, top - noteContent.clientHeight * 0.18),
    behavior: getScrollBehavior(),
  });
};

const scrollChatToMessage = (el) => {
  const top =
    el.getBoundingClientRect().top -
    body.getBoundingClientRect().top +
    body.scrollTop;

  body.scrollTo({
    top: Math.max(0, top - (body.clientHeight - el.offsetHeight) / 2),
    behavior: getScrollBehavior(),
  });
};

const renderRailSection = (container, countEl, items, emptyText, { reveal = false } = {}) => {
  const isTree = container.dataset.rail === 'outline';
  const prevScroll = container.scrollTop;

  container.innerHTML = '';
  countEl.textContent = items.length > 0 ? items.length : '';

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'cm-rail-empty';
    empty.textContent = emptyText;
    container.appendChild(empty);

    updateRailScroll(container);
    return;
  }

  const fragment = document.createDocumentFragment();

  const els = items.map((item) => {
    const el = document.createElement('div');
    el.className = 'cm-rail-item' + (item.sub ? ' is-sub' : '') + (item.active ? ' is-active' : '');
    el.title = item.label;

    const label = document.createElement('span');
    label.className = 'cm-rail-label';
    label.textContent = item.label;

    el.appendChild(label);
    item.el = el;

    el.addEventListener('click', () => {
      items.forEach((x) => (x.active = x === item));
      els.forEach((node, i) => node.classList.toggle('is-active', items[i] === item));

      if (isTree) spyLocked = true;

      if (item.target && document.contains(item.target)) {
        if (isTree) {
          scrollNoteToHeading(item.target);
        } else {
          scrollChatToMessage(item.target);
        }

        flashElement(item.target, item.flashClass);
      }
    });

    fragment.appendChild(el);

    return el;
  });

  container.appendChild(fragment);
  container.scrollTop = prevScroll;

  if (reveal) {
    const i = items.findIndex((x) => x.active);

    if (i >= 0) revealRailItem(container, els[i]);
  }

  updateRailScroll(container);
};

[outlineList, chatList].forEach((list) => {
  let raf = 0;

  const schedule = () => {
    if (raf) return;

    raf = requestAnimationFrame(() => {
      raf = 0;
      updateRailScroll(list);
    });
  };

  list.addEventListener('scroll', schedule, { passive: true });

  new ResizeObserver(schedule).observe(list);

  list
    .closest('.cm-rail-group')
    .querySelector('.cm-rail-more')
    .addEventListener('click', () => {
      list.scrollBy({
        top: list.clientHeight * 0.75,
        behavior: getScrollBehavior(),
      });
    });
});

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
    localStorage.removeItem(STORAGE_RAIL_KEY);
  } else {
    localStorage.setItem(STORAGE_RAIL_KEY, String(railRatio));
  }
};

const savedRailRatio = Number(localStorage.getItem(STORAGE_RAIL_KEY));

if (Number.isFinite(savedRailRatio) && savedRailRatio > 0 && savedRailRatio < 100) {
  railRatio = savedRailRatio;
}

updateRailDefault();
renderRailRatio();

const setupResizer = ({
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

  if (activeGesture !== 'rail') {
    renderRailRatio();
  }
});

splitObserver.observe(workspace);
splitObserver.observe(railSpace);

const getSpyIndex = () => {
  if (outlineItems.length === 0) return -1;

  const canScroll = noteContent.scrollHeight > noteContent.clientHeight + 2;
  const atBottom =
    noteContent.scrollTop + noteContent.clientHeight >= noteContent.scrollHeight - 2;

  if (canScroll && atBottom) return outlineItems.length - 1;

  const probe = noteContent.getBoundingClientRect().top + noteContent.clientHeight * 0.3;

  let idx = 0;

  outlineItems.forEach((item, i) => {
    if (item.target.getBoundingClientRect().top <= probe) idx = i;
  });

  return idx;
};

const setActiveOutline = (idx) => {
  let changed = false;

  outlineItems.forEach((item, i) => {
    const on = i === idx;

    if (item.active !== on) {
      item.active = on;
      item.el?.classList.toggle('is-active', on);
      changed = true;
    }
  });

  const el = outlineItems[idx]?.el;

  if (changed && el && !outlineList.matches(':hover') && activeGesture !== 'rail') {
    revealRailItem(outlineList, el);
  }
};

const updateSpy = () => {
  if (spyLocked) return;

  const idx = getSpyIndex();

  if (idx >= 0) setActiveOutline(idx);
};

const syncOutlineFromNote = () => {
  const prevActiveIndex = outlineItems.findIndex((item) => item.active);
  const nextItems = [];

  Array.from(noteContent.children).forEach((lineEl) => {
    const rawText = lineEl.textContent.trim();
    const isSub = /^####\s+/.test(rawText);
    const isMain = /^#{1,3}\s+/.test(rawText);
    const label = rawText.replace(/^#{1,4}\s+/, '').trim();

    lineEl.classList.toggle('cm-note-h1', isMain && !!label);
    lineEl.classList.toggle('cm-note-h4', isSub && !!label);

    if ((isMain || isSub) && label) {
      nextItems.push({
        label,
        sub: isSub,
        active: false,
        target: lineEl,
        flashClass: 'cm-note-flash',
      });
    }
  });

  if (nextItems.length > 0) {
    const idx = prevActiveIndex >= 0 && prevActiveIndex < nextItems.length
      ? prevActiveIndex
      : 0;

    nextItems[idx].active = true;
  }

  const unchanged =
    outlineItems.length === nextItems.length &&
    nextItems.every((item, i) =>
      item.label === outlineItems[i].label &&
      item.sub === outlineItems[i].sub &&
      item.target === outlineItems[i].target
    );

  if (!unchanged || !outlineList.children.length) {
    outlineItems = nextItems;

    renderRailSection(
      outlineList,
      outlineCount,
      outlineItems,
      'Напиши # или #### в конспекте'
    );
  }

  updateSpy();
};

const loadSavedNote = () => {
  const saved = localStorage.getItem(STORAGE_NOTE_KEY);

  if (saved) {
    noteContent.innerHTML = '';

    saved.split('\n').forEach((line) => {
      const div = document.createElement('div');

      if (line.length > 0) {
        div.textContent = line;
      } else {
        div.appendChild(document.createElement('br'));
      }

      noteContent.appendChild(div);
    });
  }

  syncOutlineFromNote();
  renderRailSection(chatList, chatCount, chatItems, 'Задай вопрос в чате');
};

noteContent.addEventListener('input', () => {
  const text = noteContent.innerText;

  if (text.trim() === '') {
    noteContent.innerHTML = '';
    localStorage.removeItem(STORAGE_NOTE_KEY);
  } else {
    localStorage.setItem(STORAGE_NOTE_KEY, text);
  }

  syncOutlineFromNote();
});

loadSavedNote();

const setupScrollbar = (container, onUserScroll) => {
  const wrap = container.parentElement;
  const track = document.createElement('div');
  track.className = 'cm-scrollbar';

  const thumb = document.createElement('div');
  thumb.className = 'cm-scrollbar-thumb';

  track.appendChild(thumb);
  wrap.appendChild(track);

  let raf = 0;
  let dragging = false;
  let pointerId = null;
  let grabOffset = 0;
  let startY = 0;
  let moved = false;
  let lastWrittenScroll = 0;
  let lastVisible = null;
  let lastThumbHeight = -1;

  const getMetrics = () => {
    const trackHeight = track.clientHeight;
    const scrollHeight = container.scrollHeight;
    const clientHeight = container.clientHeight;
    const maxScroll = scrollHeight - clientHeight;

    if (trackHeight <= 0 || maxScroll <= 1) {
      return {
        visible: false,
        trackHeight,
        maxScroll: 0,
        thumbHeight: 0,
        maxThumbTop: 0,
      };
    }

    const thumbHeight = clamp(
      (clientHeight / scrollHeight) * trackHeight,
      32,
      trackHeight
    );
    const maxThumbTop = Math.max(0, trackHeight - thumbHeight);

    return { visible: true, trackHeight, maxScroll, thumbHeight, maxThumbTop };
  };

  const update = (scrollValue = container.scrollTop) => {
    const { visible, maxScroll, thumbHeight, maxThumbTop } = getMetrics();

    if (lastVisible !== visible) {
      lastVisible = visible;
      track.classList.toggle('is-visible', visible);
    }

    if (!visible) return;

    if (Math.abs(thumbHeight - lastThumbHeight) > 0.1) {
      lastThumbHeight = thumbHeight;
      thumb.style.height = thumbHeight + 'px';
    }

    const ratio = maxScroll > 0
      ? clamp(scrollValue / maxScroll, 0, 1)
      : 0;
    const thumbTop = ratio * maxThumbTop;

    thumb.style.transform = `translateY(${thumbTop}px)`;
  };

  const scrollMotion = createSmoothMotion(0, (value) => {
    container.scrollTop = value;
    lastWrittenScroll = container.scrollTop;
    update(value);
  });

  const schedule = () => {
    if (raf) return;

    raf = requestAnimationFrame(() => {
      raf = 0;
      update();
    });
  };

  const moveToThumbTop = (thumbTop, maxThumbTop, maxScroll, duration) => {
    const clampedTop = clamp(thumbTop, 0, maxThumbTop);
    const ratio = maxThumbTop > 0 ? clampedTop / maxThumbTop : 0;

    scrollMotion.move(ratio * maxScroll, duration);
  };

  track.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary || dragging) return;

    const metrics = getMetrics();

    if (!metrics.visible || metrics.maxThumbTop <= 0) return;
    if (!lockGesture('scrollbar', 'default')) return;

    e.preventDefault();
    e.stopPropagation();

    onUserScroll?.();

    dragging = true;
    moved = false;
    pointerId = e.pointerId;
    startY = e.clientY;

    const currentScroll = container.scrollTop;

    lastWrittenScroll = currentScroll;
    scrollMotion.move(currentScroll, 0);

    track.classList.add('is-dragging');
    track.setPointerCapture(e.pointerId);

    const trackRect = track.getBoundingClientRect();
    const pointerY = e.clientY - trackRect.top;

    if (e.target === thumb) {
      const thumbRect = thumb.getBoundingClientRect();

      grabOffset = e.clientY - thumbRect.top;
    } else {
      const targetTop = clamp(
        pointerY - metrics.thumbHeight / 2,
        0,
        metrics.maxThumbTop
      );

      grabOffset = pointerY - targetTop;

      moveToThumbTop(targetTop, metrics.maxThumbTop, metrics.maxScroll, 28);
    }
  });

  track.addEventListener('pointermove', (e) => {
    if (!dragging || e.pointerId !== pointerId) return;

    if (!moved && Math.abs(e.clientY - startY) < 2) return;

    moved = true;

    const metrics = getMetrics();

    if (!metrics.visible || metrics.maxThumbTop <= 0) return;

    const trackRect = track.getBoundingClientRect();
    const pointerY = e.clientY - trackRect.top;

    moveToThumbTop(
      pointerY - grabOffset,
      metrics.maxThumbTop,
      metrics.maxScroll,
      16
    );
  });

  const stop = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;

    dragging = false;
    pointerId = null;

    track.classList.remove('is-dragging');
    unlockGesture('scrollbar');
  };

  track.addEventListener('pointerup', stop);
  track.addEventListener('pointercancel', stop);
  track.addEventListener('lostpointercapture', stop);

  ['wheel', 'touchstart', 'keydown'].forEach((type) => {
    container.addEventListener(type, () => {
      scrollMotion.stop();
    }, { passive: true });
  });

  container.addEventListener('scroll', () => {
    if (Math.abs(container.scrollTop - lastWrittenScroll) > 1.5) {
      scrollMotion.stop();
    }

    update();
  }, { passive: true });

  new ResizeObserver(schedule).observe(container);
  new MutationObserver(schedule).observe(container, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  update();
};

setupScrollbar(noteContent, () => {
  spyLocked = false;
});
setupScrollbar(body);

let spyRaf = 0;

noteContent.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle(
    'is-visible',
    noteContent.scrollTop > noteContent.clientHeight * 1.5
  );

  if (spyRaf) return;

  spyRaf = requestAnimationFrame(() => {
    spyRaf = 0;
    updateSpy();
  });
}, { passive: true });

['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => {
  noteContent.addEventListener(
    type,
    () => {
      spyLocked = false;
    },
    { passive: true, capture: true }
  );
});

scrollTopBtn.addEventListener('click', () => {
  spyLocked = false;

  noteContent.scrollTo({
    top: 0,
    behavior: getScrollBehavior(),
  });
});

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
    closeAttachMenu();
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
    if (drawer.contains(document.activeElement)) {
      document.activeElement.blur();
    }

    drawer.inert = true;
  } else {
    drawer.inert = false;
  }
};

closeEdge.addEventListener('click', () => {
  if (activeGesture) return;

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

let lastBackquoteTime = 0;
let lastBackquoteTarget = null;

document.addEventListener('keydown', (e) => {
  if (activeGesture) return;

  if (e.key === 'Escape' && drawerMode !== 'closed') {
    if (isAttachMenuOpen) {
      e.preventDefault();

      closeAttachMenu(true);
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

  const active = document.activeElement;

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

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(noteContent.innerText);
    copyBtn.textContent = 'Copied';
  } catch {
    copyBtn.textContent = 'Ошибка';
  }

  setTimeout(() => (copyBtn.textContent = 'Copy'), 1200);
});

let attachedFiles = [];

const renderAttachments = () => {
  attachmentsBox.innerHTML = '';
  attachmentsBox.classList.toggle('has-items', attachedFiles.length > 0);

  attachedFiles.forEach((file, index) => {
    const chip = document.createElement('div');
    chip.className = 'cm-chip';

    const name = document.createElement('span');
    name.className = 'cm-chip-name';
    name.textContent = file.name;

    const del = document.createElement('button');
    del.className = 'cm-chip-del';
    del.type = 'button';
    del.textContent = '×';

    del.addEventListener('click', (e) => {
      e.stopPropagation();

      attachedFiles.splice(index, 1);

      renderAttachments();
    });

    chip.append(name, del);
    attachmentsBox.appendChild(chip);
  });
};

let isAttachMenuOpen = false;

const openAttachMenu = () => {
  isAttachMenuOpen = true;

  attachMenu.inert = false;
  attachMenu.classList.add('is-open');
  attachBtn.classList.add('is-active');
  attachBtn.setAttribute('aria-expanded', 'true');
};

const closeAttachMenu = (restoreFocus = false) => {
  if (!isAttachMenuOpen) return;

  isAttachMenuOpen = false;

  attachMenu.classList.remove('is-open');
  attachBtn.classList.remove('is-active');
  attachBtn.setAttribute('aria-expanded', 'false');

  if (restoreFocus) {
    attachBtn.focus({ preventScroll: true });
  }

  attachMenu.inert = true;
};

attachBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  if (isAttachMenuOpen) {
    closeAttachMenu();
  } else {
    openAttachMenu();

    if (e.detail === 0) {
      addFileBtn.focus({ preventScroll: true });
    }
  }
});

addFileBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  closeAttachMenu(true);

  fileInput.click();
});

document.addEventListener('pointerdown', (e) => {
  if (!isAttachMenuOpen) return;
  if (attachMenu.contains(e.target) || attachBtn.contains(e.target)) return;

  closeAttachMenu();
}, true);

document.addEventListener('focusin', (e) => {
  if (!isAttachMenuOpen) return;
  if (attachMenu.contains(e.target) || attachBtn.contains(e.target)) return;

  closeAttachMenu();
});

fileInput.addEventListener('change', () => {
  if (!fileInput.files?.length) return;

  attachedFiles.push(...Array.from(fileInput.files));

  fileInput.value = '';

  renderAttachments();
  input.focus();
});

input.addEventListener('paste', (e) => {
  const items = e.clipboardData?.items;

  if (!items) return;

  const files = [];

  for (const item of items) {
    if (item.kind === 'file') {
      const f = item.getAsFile();

      if (f) files.push(f);
    }
  }

  if (files.length > 0) {
    attachedFiles.push(...files);

    renderAttachments();
  }
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let isRecording = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();

  recognition.lang = 'ru-RU';
  recognition.interimResults = false;
  recognition.continuous = false;

  recognition.addEventListener('result', (e) => {
    const transcript = Array.from(e.results)
      .map((r) => r[0].transcript)
      .join(' ')
      .trim();

    if (transcript) {
      input.value = (input.value ? input.value + ' ' : '') + transcript;

      input.dispatchEvent(new Event('input'));
    }
  });

  recognition.addEventListener('end', () => {
    isRecording = false;

    micBtn.classList.remove('is-recording');
  });

  recognition.addEventListener('error', () => {
    isRecording = false;

    micBtn.classList.remove('is-recording');
  });
}

micBtn.addEventListener('click', (e) => {
  e.stopPropagation();

  if (!recognition) {
    input.placeholder = 'Голосовой ввод не поддерживается в этом браузере';
    return;
  }

  if (isRecording) {
    recognition.stop();
  } else {
    try {
      recognition.start();

      isRecording = true;

      micBtn.classList.add('is-recording');
    } catch {
      isRecording = false;

      micBtn.classList.remove('is-recording');
    }
  }
});

composer.addEventListener('click', (e) => {
  if (!e.target.closest('button, input, .cm-attach-menu')) {
    input.focus();
  }
});

const resizeInput = () => {
  if (!input.value) {
    input.style.height = '20px';
    input.style.overflowY = 'hidden';
    return;
  }

  input.style.height = '20px';

  const raw = input.scrollHeight;
  const nextHeight = raw <= 24 ? 20 : Math.min(raw, 140);

  input.style.height = nextHeight + 'px';
  input.style.overflowY = raw > 140 ? 'auto' : 'hidden';
};

const sendMessage = () => {
  const text = input.value.trim();

  if (!text && attachedFiles.length === 0) return;

  composer.classList.add('is-sending');

  setTimeout(() => composer.classList.remove('is-sending'), 250);

  const userMsg = document.createElement('div');
  userMsg.className = 'cm-msg-user';

  if (attachedFiles.length > 0) {
    const filesWrap = document.createElement('div');
    filesWrap.className = 'cm-msg-files';

    attachedFiles.forEach((f) => {
      const tag = document.createElement('span');
      tag.className = 'cm-msg-file-tag';
      tag.textContent = '📎 ' + f.name;

      filesWrap.appendChild(tag);
    });

    userMsg.appendChild(filesWrap);
  }

  if (text) {
    const textNode = document.createElement('div');
    textNode.textContent = text;

    userMsg.appendChild(textNode);
  }

  body.appendChild(userMsg);

  const chatLabel = text || attachedFiles.map((f) => f.name).join(', ');

  chatItems.forEach((x) => (x.active = false));

  chatItems.push({
    label: chatLabel,
    sub: false,
    active: true,
    target: userMsg,
    flashClass: 'cm-msg-flash',
  });

  renderRailSection(chatList, chatCount, chatItems, 'Задай вопрос в чате', {
    reveal: true,
  });

  attachedFiles = [];

  renderAttachments();

  input.value = '';

  resizeInput();

  body.scrollTo({
    top: body.scrollHeight,
    behavior: getScrollBehavior(),
  });
};

input.addEventListener('input', resizeInput);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();

    sendMessage();
  }
});

sendBtn.addEventListener('click', sendMessage);