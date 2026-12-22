import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
import {
  javascriptLanguage,
  jsxLanguage,
  tsxLanguage,
  typescriptLanguage
} from '@codemirror/lang-javascript';
import { markdown, markdownLanguage } from '@codemirror/lang-markdown';
import { tags } from '@lezer/highlight';
import { Strikethrough } from '@lezer/markdown';
import { livePreview } from './livePreview.js';
import { EditorState } from '@codemirror/state';
import { EditorView, keymap, placeholder } from '@codemirror/view';
import { STORAGE_NOTE_KEY } from '../config.js';
import { storage } from '../core/storage.js';
import { flashElement, getScrollBehavior } from '../core/utils.js';

function resolveCodeLanguage(info) {
  const lang = info.trim().toLowerCase();
  if (lang === 'js' || lang === 'javascript' || lang === 'mjs' || lang === 'cjs') {
    return javascriptLanguage;
  }
  if (lang === 'jsx') {
    return jsxLanguage;
  }
  if (lang === 'ts' || lang === 'typescript') {
    return typescriptLanguage;
  }
  if (lang === 'tsx') {
    return tsxLanguage;
  }
  return null;
}

const codeHighlightStyle = HighlightStyle.define([
  { tag: tags.comment, color: 'rgba(255, 255, 255, 0.36)', fontStyle: 'italic' },
  { tag: [tags.keyword, tags.operatorKeyword, tags.controlKeyword, tags.definitionKeyword], color: '#c792ea' },
  { tag: [tags.string, tags.special(tags.string)], color: '#a8d58c' },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: '#e5a971' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: '#7aa2f7' },
  { tag: [tags.typeName, tags.className], color: '#e5c07b' },
  { tag: tags.propertyName, color: '#7dcfff' },
  { tag: [tags.variableName, tags.definition(tags.variableName)], color: 'rgba(255, 255, 255, 0.9)' },
  { tag: [tags.operator, tags.punctuation, tags.bracket], color: 'rgba(255, 255, 255, 0.56)' },
  { tag: tags.regexp, color: '#f7768e' }
]);

export const setupNoteEditor = ({
  noteContent,
  scrollTopBtn,
  copyBtn,
  onHeadingsChange,
  onActiveHeadingChange,
  onUserScroll
}) => {
  let headings = [];
  let spyRaf = 0;

  const syncHeadings = (doc) => {
    const nextHeadings = [];

    for (let i = 1; i <= doc.lines; i++) {
      const line = doc.line(i);
      const rawText = line.text.trim();
      const isSub = /^####\s+/.test(rawText);
      const isMain = /^#{1,3}\s+/.test(rawText);
      const label = rawText.replace(/^#{1,4}\s+/, '').trim();

      if ((isMain || isSub) && label) {
        nextHeadings.push({
          label,
          sub: isSub,
          key: i,
          pos: line.from
        });
      }
    }

    headings = nextHeadings;
    onHeadingsChange?.(headings);
  };

  const getActiveHeadingIndex = () => {
    if (headings.length === 0) return -1;

    const scroller = view.scrollDOM;
    const canScroll = scroller.scrollHeight > scroller.clientHeight + 2;
    const atBottom =
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;

    if (canScroll && atBottom) return headings.length - 1;

    const probe = scroller.scrollTop + scroller.clientHeight * 0.3;
    let idx = 0;

    headings.forEach((item, i) => {
      if (view.lineBlockAt(item.pos).top <= probe) idx = i;
    });

    return idx;
  };

  const saved = storage.get(STORAGE_NOTE_KEY) || '';

  const view = new EditorView({
    state: EditorState.create({
      doc: saved,
      extensions: [
        history(),
        keymap.of([indentWithTab, ...defaultKeymap, ...historyKeymap]),
        markdown({
          base: markdownLanguage,
          codeLanguages: resolveCodeLanguage,
          extensions: [Strikethrough]
        }),
        syntaxHighlighting(codeHighlightStyle),
        livePreview,
        EditorView.lineWrapping,
        placeholder('Здесь появится конспект...'),
        EditorView.updateListener.of((update) => {
          if (!update.docChanged) return;

          const text = update.state.doc.toString();

          if (text.trim() === '') {
            storage.remove(STORAGE_NOTE_KEY);
          } else {
            storage.set(STORAGE_NOTE_KEY, text);
          }

          syncHeadings(update.state.doc);
          onActiveHeadingChange?.(getActiveHeadingIndex());
        })
      ]
    }),
    parent: noteContent
  });

  const scroller = view.scrollDOM;

  const getText = () => view.state.doc.toString();

  const setText = (text = '') => {
    view.dispatch({
      changes: {
        from: 0,
        to: view.state.doc.length,
        insert: text
      }
    });
  };

  const getHeadings = () => headings;

  const scrollToHeading = (index) => {
    const item = headings[index];
    if (!item) return;

    const block = view.lineBlockAt(item.pos);

    scroller.scrollTo({
      top: Math.max(0, block.top - scroller.clientHeight * 0.18),
      behavior: getScrollBehavior()
    });

    const dom = view.domAtPos(item.pos);
    const node = dom.node.nodeType === 1 ? dom.node : dom.node.parentElement;
    const lineEl = node?.closest('.cm-line');

    flashElement(lineEl, 'cm-note-flash');
  };

  const scrollToTop = () => {
    onUserScroll?.();

    scroller.scrollTo({
      top: 0,
      behavior: getScrollBehavior()
    });
  };

  const isScrolledFar = () => scroller.scrollTop > scroller.clientHeight * 1.5;

  scroller.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('is-visible', isScrolledFar());

    if (spyRaf) return;

    spyRaf = requestAnimationFrame(() => {
      spyRaf = 0;
      onActiveHeadingChange?.(getActiveHeadingIndex());
    });
  }, { passive: true });

  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((type) => {
    scroller.addEventListener(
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

  syncHeadings(view.state.doc);
  onActiveHeadingChange?.(getActiveHeadingIndex());

  return {
    getText,
    setText,
    getHeadings,
    getActiveHeadingIndex,
    scrollToHeading,
    scrollToTop,
    isScrolledFar,
    getScrollElement: () => scroller
  };
};