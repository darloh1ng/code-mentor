import { flashElement, getScrollBehavior } from '../core/utils.js';

export const setupChat = ({
  body,
  composer,
  attachmentsBox,
  fileInput,
  attachBtn,
  attachMenu,
  addFileBtn,
  micBtn,
  input,
  sendBtn,
  onAddChatItem,
}) => {
  let attachedFiles = [];
  let isAttachMenuOpen = false;
  let recognition = null;
  let isRecording = false;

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

  const scrollToMessage = (el) => {
    if (!el || !document.contains(el)) return;

    const top =
      el.getBoundingClientRect().top -
      body.getBoundingClientRect().top +
      body.scrollTop;

    body.scrollTo({
      top: Math.max(0, top - (body.clientHeight - el.offsetHeight) / 2),
      behavior: getScrollBehavior(),
    });

    flashElement(el, 'cm-msg-flash');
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

    onAddChatItem?.({
      label: chatLabel,
      target: userMsg,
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

  return {
    isAttachMenuOpen: () => isAttachMenuOpen,
    closeAttachMenu,
    scrollToMessage,
  };
};