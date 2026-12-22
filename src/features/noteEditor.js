import { STORAGE_NOTE_KEY } from '../config.js';
import { storage } from '../core/storage.js';
import { flashElement, getScrollBehavior } from '../core/utils.js';

export const setupNoteEditor = ({
  noteContent,
  scrollTopBtn,
  copyBtn,
  onHeadingsChange,
  onActiveHeadingChange,
  onUserScroll,
}) => {
  let headings = [];
  let spyRaf = 0;

  const getText = () => noteContent.innerText;

  const renderText = (text) => {
    noteContent.innerHTML = '';

    if (!text) return;

    text.split('\n').forEach((line) => {
      const div = document.createElement('div');

      if (line.length > 0) {
        div.textContent = line;
      } else {
        div.appendChild(document.createElement('br'));
      }

      noteContent.appendChild(div);
    });
  };

  const syncHeadings = () => {
    const nextHeadings = [];

    Array.from(noteContent.children).forEach((lineEl) => {
      const rawText = lineEl.textContent.trim();
      const isSub = /^####\s+/.test(rawText);
      const isMain = /^#{1,3}\s+/.test(rawText);
      const label = rawText.replace(/^#{1,4}\s+/, '').trim();

      lineEl.classList.toggle('cm-note-h1', isMain && !!label);
      lineEl.classList.toggle('cm-note-h4', isSub && !!label);

      if ((isMain || isSub) && label) {
        nextHeadings.push({
          label,
          sub: isSub,
          key: lineEl,
          target: lineEl,
        });
      }
    });

    headings = nextHeadings;
    onHeadingsChange?.(headings);
  };

  const getHeadings = () => headings;

  const getActiveHeadingIndex = () => {
    if (headings.length === 0) return -1;

    const canScroll = noteContent.scrollHeight > noteContent.clientHeight + 2;
    const atBottom =
      noteContent.scrollTop + noteContent.clientHeight >= noteContent.scrollHeight - 2;

    if (canScroll && atBottom) return headings.length - 1;

    const probe = noteContent.getBoundingClientRect().top + noteContent.clientHeight * 0.3;

    let idx = 0;

    headings.forEach((item, i) => {
      if (item.target.getBoundingClientRect().top <= probe) idx = i;
    });

    return idx;
  };

  const scrollToHeading = (index) => {
    const item = headings[index];

    if (!item?.target || !document.contains(item.target)) return;

    const top =
      item.target.getBoundingClientRect().top -
      noteContent.getBoundingClientRect().top +
      noteContent.scrollTop;

    noteContent.scrollTo({
      top: Math.max(0, top - noteContent.clientHeight * 0.18),
      behavior: getScrollBehavior(),
    });

    flashElement(item.target, 'cm-note-flash');
  };

  const scrollToTop = () => {
    onUserScroll?.();

    noteContent.scrollTo({
      top: 0,
      behavior: getScrollBehavior(),
    });
  };

  const isScrolledFar = () => noteContent.scrollTop > noteContent.clientHeight * 1.5;

  const setText = (text) => {
    if (!text || text.trim() === '') {
      noteContent.innerHTML = '';
      storage.remove(STORAGE_NOTE_KEY);
    } else {
      renderText(text);
      storage.set(STORAGE_NOTE_KEY, text);
    }

    syncHeadings();
    onActiveHeadingChange?.(getActiveHeadingIndex());
  };

  const load = () => {
    const saved = storage.get(STORAGE_NOTE_KEY);

    if (saved) renderText(saved);

    syncHeadings();
    onActiveHeadingChange?.(getActiveHeadingIndex());
  };

  noteContent.addEventListener('input', () => {
    const text = getText();

    if (text.trim() === '') {
      noteContent.innerHTML = '';
      storage.remove(STORAGE_NOTE_KEY);
    } else {
      storage.set(STORAGE_NOTE_KEY, text);
    }

    syncHeadings();
    onActiveHeadingChange?.(getActiveHeadingIndex());
  });

  noteContent.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('is-visible', isScrolledFar());

    if (spyRaf) return;

    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      onActiveHeadingChange?.(getActiveHeadingIndex());
    });
  }, { passive: true });

  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => {
    noteContent.addEventListener(
      type,
      () => {
        onUserScroll?.();
      },
      { passive: true, capture: true }
    );
  });

  scrollTopBtn.addEventListener('click', scrollToTop);

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(getText());
      copyBtn.textContent = 'Copied';
    } catch {
      copyBtn.textContent = 'Ошибка';
    }

    setTimeout(() => (copyBtn.textContent = 'Copy'), 1200);
  });

  load();

  return {
    getText,
    setText,
    getHeadings,
    getActiveHeadingIndex,
    scrollToHeading,
    scrollToTop,
    isScrolledFar,
    getScrollElement: () => noteContent,
  };
};