import { styles } from './styles.js';

const trigger = document.createElement('div');
trigger.id = 'cm-trigger';
document.body.appendChild(trigger);

const styleTag = document.createElement('style');
styleTag.textContent = styles;
document.head.appendChild(styleTag);

const drawer = document.createElement('aside');
drawer.id = 'cm-drawer';
drawer.innerHTML = /*html*/ `
  <div class="cm-edge-handle" title="Тянуть влево — расширить • Вправо — свернуть / закрыть"></div>
  <header class="cm-header">
    <span class="cm-title">Code Mentor</span>
  </header>

  <div class="cm-shell">
    <div class="cm-main">
      <div class="cm-workspace">
        <section class="cm-note">
          <div class="cm-note-head">
            <span class="cm-note-label">Конспект</span>
            <button class="cm-copy-btn" type="button" title="Скопировать">Copy</button>
          </div>
          <div class="cm-note-content" contenteditable="true" spellcheck="false" data-placeholder="Здесь появится конспект..."></div>
          <button class="cm-scroll-top" type="button" title="Наверх конспекта">
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
              <path d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </section>

        <div class="cm-resizer" title="Тянуть — изменить размер • Двойной клик — сбросить"></div>
        <div class="cm-default-tick"></div>

        <main class="cm-body"></main>
      </div>

      <footer class="cm-footer">
        <div class="cm-composer">
          <div class="cm-attachments"></div>
          <div class="cm-composer-row">
            <input class="cm-file-input" type="file" multiple hidden />
            <button class="cm-tool-btn cm-attach-btn" type="button" title="Прикрепить файл или изображение">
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
      <div class="cm-rail-group cm-rail-group--outline">
        <div class="cm-rail-title">Темы</div>
        <div class="cm-rail-list" data-rail="outline"></div>
      </div>
      <div class="cm-rail-group cm-rail-group--chat">
        <div class="cm-rail-title">Чат</div>
        <div class="cm-rail-list" data-rail="chat"></div>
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
const micBtn = drawer.querySelector('.cm-mic-btn');
const input = drawer.querySelector('.cm-input');
const sendBtn = drawer.querySelector('.cm-send');
const outlineList = drawer.querySelector('[data-rail="outline"]');
const chatList = drawer.querySelector('[data-rail="chat"]');

const COMPACT_WIDTH = 420;
const getWideWidth = () => Math.min(920, Math.round(window.innerWidth * 0.78));

let drawerMode = 'closed';

const railMockData = {
  outline: [
    { label: 'Объекты в JS', sub: false, active: true },
    { label: 'Что это', sub: true },
    { label: 'Когда использовать', sub: true },
    { label: 'Создание объекта', sub: true },
    { label: 'Методы и копирование', sub: true },
    { label: 'Деструктуризация', sub: true },
    { label: 'Важные нюансы', sub: true },
  ],
  chat: [
    { label: 'Копирование объектов', sub: false, active: true },
    { label: 'Оператор in и for..in', sub: false },
    { label: 'Spread-оператор ...user', sub: false },
  ],
};

const renderRailSection = (container, items) => {
  container.innerHTML = '';
  for (const item of items) {
    const el = document.createElement('div');
    el.className = 'cm-rail-item' + (item.sub ? ' is-sub' : '') + (item.active ? ' is-active' : '');
    el.textContent = item.label;
    el.addEventListener('click', () => {
      items.forEach((x) => (x.active = false));
      item.active = true;
      renderRailSection(container, items);
    });
    container.appendChild(el);
  }
};

renderRailSection(outlineList, railMockData.outline);
renderRailSection(chatList, railMockData.chat);

noteContent.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('is-visible', noteContent.scrollTop > 120);
});

scrollTopBtn.addEventListener('click', () => {
  noteContent.scrollTo({ top: 0, behavior: 'smooth' });
});

let closeMorphTimer = null;

const setDrawerMode = (mode) => {
  clearTimeout(closeMorphTimer);
  drawerMode = mode;
  drawer.style.transform = '';

  if (mode === 'closed') {
    drawer.classList.add('is-closing');
    drawer.classList.remove('open', 'is-wide');
    drawer.style.width = COMPACT_WIDTH + 'px';
    if (drawer.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    closeMorphTimer = setTimeout(() => {
      trigger.classList.remove('is-hidden');
      drawer.classList.remove('is-closing');
    }, 320);
  } else if (mode === 'compact') {
    drawer.classList.remove('is-closing', 'is-wide');
    drawer.classList.add('open');
    drawer.style.width = COMPACT_WIDTH + 'px';
    trigger.classList.add('is-hidden');
  } else if (mode === 'wide') {
    drawer.classList.remove('is-closing');
    drawer.classList.add('open', 'is-wide');
    drawer.style.width = getWideWidth() + 'px';
    trigger.classList.add('is-hidden');
  }
};

let lastBackquoteTime = 0;

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawerMode !== 'closed') {
    setDrawerMode('closed');
    return;
  }

  if (e.altKey || e.ctrlKey || e.metaKey || e.code !== 'Backquote') {
    return;
  }

  const active = document.activeElement;
  const isTyping =
    active &&
    (active.tagName === 'INPUT' ||
      active.tagName === 'TEXTAREA' ||
      active.isContentEditable);

  if (!isTyping) {
    e.preventDefault();
    if (e.shiftKey) {
      setDrawerMode(drawerMode === 'wide' ? 'compact' : 'wide');
    } else {
      setDrawerMode(drawerMode === 'closed' ? 'compact' : 'closed');
    }
    return;
  }

  const now = performance.now();
  if (now - lastBackquoteTime < 320) {
    e.preventDefault();
    lastBackquoteTime = 0;

    if (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') {
      const pos = active.selectionStart || 0;
      if (pos > 0 && /[ёЁ`~]/.test(active.value[pos - 1])) {
        active.value = active.value.slice(0, pos - 1) + active.value.slice(pos);
        active.setSelectionRange(pos - 1, pos - 1);
      }
    } else if (active.isContentEditable) {
      document.execCommand('delete', false, null);
    }

    setDrawerMode('closed');
  } else {
    lastBackquoteTime = now;
  }
});

let swipeStartX = 0;
let swipeStartTime = 0;
let currentDeltaX = 0;
let isSwiping = false;
let modeAtStart = 'closed';
let hasMoved = false;

const startSwipe = (e) => {
  if (e.button !== 0) return;
  isSwiping = true;
  hasMoved = false;
  modeAtStart = drawerMode;
  swipeStartX = e.clientX;
  swipeStartTime = performance.now();
  currentDeltaX = 0;
  drawer.classList.add('is-swiping');
  e.currentTarget.setPointerCapture(e.pointerId);
  document.body.style.userSelect = 'none';
};

const moveSwipe = (e) => {
  if (!isSwiping) return;
  currentDeltaX = e.clientX - swipeStartX;
  if (Math.abs(currentDeltaX) > 4) hasMoved = true;

  const wideW = getWideWidth();

  if (modeAtStart === 'closed') {
    const pullLeft = Math.max(0, -currentDeltaX);
    if (pullLeft <= COMPACT_WIDTH) {
      drawer.style.width = COMPACT_WIDTH + 'px';
      const closedOffset = COMPACT_WIDTH + 24;
      drawer.style.transform = `translateX(${Math.max(0, closedOffset - pullLeft)}px)`;
      drawer.classList.remove('is-wide');
    } else {
      drawer.style.transform = 'translateX(0px)';
      drawer.style.width = Math.min(wideW, pullLeft) + 'px';
      drawer.classList.toggle('is-wide', pullLeft >= (COMPACT_WIDTH + wideW) * 0.5);
    }
  } else if (modeAtStart === 'compact') {
    if (currentDeltaX >= 0) {
      drawer.style.width = COMPACT_WIDTH + 'px';
      drawer.style.transform = `translateX(${currentDeltaX}px)`;
      drawer.classList.remove('is-wide');
    } else {
      const nextW = Math.min(wideW, COMPACT_WIDTH - currentDeltaX);
      drawer.style.transform = 'translateX(0px)';
      drawer.style.width = nextW + 'px';
      drawer.classList.toggle('is-wide', nextW >= (COMPACT_WIDTH + wideW) * 0.5);
    }
  } else if (modeAtStart === 'wide') {
    if (currentDeltaX <= 0) {
      drawer.style.transform = 'translateX(0px)';
      drawer.style.width = wideW + 'px';
    } else {
      const nextW = wideW - currentDeltaX;
      if (nextW >= COMPACT_WIDTH) {
        drawer.style.transform = 'translateX(0px)';
        drawer.style.width = nextW + 'px';
        drawer.classList.toggle('is-wide', nextW >= (COMPACT_WIDTH + wideW) * 0.5);
      } else {
        drawer.style.width = COMPACT_WIDTH + 'px';
        drawer.style.transform = `translateX(${COMPACT_WIDTH - nextW}px)`;
        drawer.classList.remove('is-wide');
      }
    }
  }
};

const endSwipe = (e) => {
  if (!isSwiping) return;
  isSwiping = false;
  drawer.classList.remove('is-swiping');
  document.body.style.userSelect = '';

  if (!hasMoved && (e.currentTarget === trigger || e.currentTarget === edgeHandle)) {
    setDrawerMode(modeAtStart === 'closed' ? 'compact' : 'closed');
    return;
  }

  const elapsed = Math.max(1, performance.now() - swipeStartTime);
  const distance = Math.abs(currentDeltaX);
  const velocity = distance / elapsed;
  const isFling = velocity > 0.45 && distance > 28;
  const wideW = getWideWidth();

  if (modeAtStart === 'closed') {
    const pullLeft = -currentDeltaX;
    if (pullLeft <= 0) {
      setDrawerMode('closed');
    } else if (isFling || pullLeft > COMPACT_WIDTH * 0.28) {
      setDrawerMode(pullLeft >= (COMPACT_WIDTH + wideW) * 0.5 ? 'wide' : 'compact');
    } else {
      setDrawerMode('closed');
    }
  } else if (modeAtStart === 'compact') {
    if (currentDeltaX > 0) {
      const closing = isFling || currentDeltaX > COMPACT_WIDTH * 0.28;
      setDrawerMode(closing ? 'closed' : 'compact');
    } else {
      const openingWide = isFling || -currentDeltaX > (wideW - COMPACT_WIDTH) * 0.28;
      setDrawerMode(openingWide ? 'wide' : 'compact');
    }
  } else if (modeAtStart === 'wide') {
    if (currentDeltaX <= 0) {
      setDrawerMode('wide');
    } else if (isFling) {
      setDrawerMode(currentDeltaX > (wideW - COMPACT_WIDTH) * 0.65 ? 'closed' : 'compact');
    } else {
      const remainingW = wideW - currentDeltaX;
      if (remainingW < COMPACT_WIDTH * 0.6) {
        setDrawerMode('closed');
      } else if (remainingW < (COMPACT_WIDTH + wideW) * 0.5) {
        setDrawerMode('compact');
      } else {
        setDrawerMode('wide');
      }
    }
  }
};

[trigger, edgeHandle, header].forEach((zone) => {
  zone.addEventListener('pointerdown', startSwipe);
  zone.addEventListener('pointermove', moveSwipe);
  zone.addEventListener('pointerup', endSwipe);
  zone.addEventListener('pointercancel', endSwipe);
});

edgeHandle.addEventListener('dblclick', (e) => {
  e.stopPropagation();
  setDrawerMode(drawerMode === 'wide' ? 'compact' : 'wide');
});

const DEFAULT_RATIO = 65;
let isResizing = false;
let wasSnapped = true;

resizer.addEventListener('pointerdown', (e) => {
  isResizing = true;
  resizer.classList.add('is-dragging');
  workspace.classList.add('is-dragging');
  resizer.setPointerCapture(e.pointerId);
  document.body.style.userSelect = 'none';
});

resizer.addEventListener('pointermove', (e) => {
  if (!isResizing) return;
  const rect = workspace.getBoundingClientRect();
  let percent = ((e.clientY - rect.top) / rect.height) * 100;
  percent = Math.min(Math.max(percent, 20), 85);

  const isNearDefault = Math.abs(percent - DEFAULT_RATIO) <= 2.5;

  if (isNearDefault) {
    percent = DEFAULT_RATIO;
    resizer.classList.add('is-snapped');
    if (!wasSnapped) {
      defaultTick.classList.add('is-snapped');
      setTimeout(() => defaultTick.classList.remove('is-snapped'), 350);
      wasSnapped = true;
    }
  } else {
    resizer.classList.remove('is-snapped');
    wasSnapped = false;
  }

  noteSection.style.height = percent + '%';
  body.scrollTop = body.scrollHeight;
});

const stopResize = () => {
  if (!isResizing) return;
  isResizing = false;
  resizer.classList.remove('is-dragging', 'is-snapped');
  workspace.classList.remove('is-dragging');
  document.body.style.userSelect = '';
};

resizer.addEventListener('pointerup', stopResize);
resizer.addEventListener('pointercancel', stopResize);

resizer.addEventListener('dblclick', () => {
  noteSection.style.height = DEFAULT_RATIO + '%';
  body.scrollTop = body.scrollHeight;
  defaultTick.classList.add('is-snapped');
  setTimeout(() => defaultTick.classList.remove('is-snapped'), 350);
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(noteContent.innerText);
  copyBtn.textContent = 'Copied';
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

attachBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  fileInput.click();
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
    isRecording = true;
    micBtn.classList.add('is-recording');
    recognition.start();
  }
});

composer.addEventListener('click', (e) => {
  if (e.target === composer || e.target === attachmentsBox) {
    input.focus();
  }
});

const resizeInput = () => {
  input.style.height = '20px';
  const nextHeight = Math.min(input.scrollHeight, 140);
  input.style.height = nextHeight + 'px';
  input.style.overflowY = input.scrollHeight > 140 ? 'auto' : 'hidden';
};

const sendMessage = () => {
  const text = input.value.trim();
  if (!text && attachedFiles.length === 0) return;

  composer.classList.add('is-sending');
  setTimeout(() => composer.classList.remove('is-sending'), 280);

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

  attachedFiles = [];
  renderAttachments();
  input.value = '';
  resizeInput();
  body.scrollTop = body.scrollHeight;
};

input.addEventListener('input', resizeInput);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

sendBtn.addEventListener('click', sendMessage);