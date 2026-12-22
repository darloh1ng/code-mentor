import { syntaxTree } from '@codemirror/language';
import { Decoration, ViewPlugin, WidgetType } from '@codemirror/view';

const LANG_LABELS = {
  js: 'JavaScript',
  javascript: 'JavaScript',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  jsx: 'JSX',
  tsx: 'TSX',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
  py: 'Python',
  python: 'Python',
  sh: 'Shell',
  bash: 'Bash',
  sql: 'SQL',
  md: 'Markdown'
};

const CALLOUT_META = {
  note: { label: 'Note', cls: 'note' },
  info: { label: 'Info', cls: 'info' },
  tip: { label: 'Tip', cls: 'tip' },
  hint: { label: 'Tip', cls: 'tip' },
  important: { label: 'Important', cls: 'tip' },
  warning: { label: 'Warning', cls: 'warning' },
  caution: { label: 'Caution', cls: 'warning' },
  danger: { label: 'Danger', cls: 'danger' },
  error: { label: 'Error', cls: 'danger' },
  example: { label: 'Example', cls: 'example' },
  quote: { label: 'Quote', cls: 'quote' }
};


const CALLOUT_ICONS = {
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
  tip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
  warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  danger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  example: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>'
};

const COPY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';

const CHECK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

class BulletWidget extends WidgetType {
  eq() {
    return true;
  }

  toDOM() {
    const span = document.createElement('span');
    span.className = 'cm-lp-bullet';
    span.setAttribute('aria-hidden', 'true');
    return span;
  }
}

class CalloutHeaderWidget extends WidgetType {
  constructor(cls, title) {
    super();
    this.cls = cls;
    this.title = title;
  }

  eq(other) {
    return other.cls === this.cls && other.title === this.title;
  }

  toDOM() {
    const wrap = document.createElement('span');
    wrap.className = `cm-lp-callout-title cm-lp-callout-title--${this.cls}`;

    const icon = document.createElement('span');
    icon.className = 'cm-lp-callout-icon';
    icon.innerHTML = CALLOUT_ICONS[this.cls] || CALLOUT_ICONS.note;

    const label = document.createElement('span');
    label.className = 'cm-lp-callout-label';
    label.textContent = this.title;

    wrap.appendChild(icon);
    wrap.appendChild(label);
    return wrap;
  }
}

class CodeFenceHeadWidget extends WidgetType {
  constructor(lang) {
    super();
    this.lang = lang;
  }

  eq(other) {
    return other.lang === this.lang;
  }

  toDOM(view) {
    const wrap = document.createElement('span');
    wrap.className = 'cm-lp-code-head';

    const langEl = document.createElement('span');
    langEl.className = 'cm-lp-code-lang';
    langEl.textContent = this.lang;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cm-lp-code-copy';
    btn.title = 'Копировать код';
    btn.innerHTML = COPY_ICON;

    let timer = null;

    const resetCopyState = () => {
      clearTimeout(timer);
      timer = null;
      if (!btn.isConnected) return;
      btn.classList.remove('is-copied');
      btn.innerHTML = COPY_ICON;
    };

    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      e.stopPropagation();
    });

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!wrap.isConnected) return;

      const pos = view.posAtDOM(wrap);
      let node = syntaxTree(view.state).resolveInner(pos, 1);
      while (node && node.name !== 'FencedCode') {
        node = node.parent;
      }
      if (!node) return;

      const doc = view.state.doc;
      const firstLine = doc.lineAt(node.from);
      const lastLine = doc.lineAt(node.to);
      const hasClosing =
        lastLine.number > firstLine.number && /^\s*(`{3,}|~{3,})\s*$/.test(lastLine.text);
      const start = firstLine.to + 1;
      const end = hasClosing ? Math.max(start, lastLine.from - 1) : node.to;
      const code = start <= end ? doc.sliceString(start, end) : '';

      navigator.clipboard?.writeText(code).catch(() => {});

      btn.classList.add('is-copied');
      btn.innerHTML = CHECK_ICON;
      clearTimeout(timer);
      timer = setTimeout(resetCopyState, 1400);
    });

    wrap.appendChild(langEl);
    wrap.appendChild(btn);
    return wrap;
  }
}

function hasSelectionOverlap(selection, from, to) {
  for (const range of selection.ranges) {
    if (range.from <= to && range.to >= from) return true;
  }
  return false;
}

function hasLineOverlap(doc, selection, from, to) {
  const startLine = doc.lineAt(from).number;
  const endLine = doc.lineAt(to).number;
  for (const range of selection.ranges) {
    const selStart = doc.lineAt(range.from).number;
    const selEnd = doc.lineAt(range.to).number;
    if (selStart <= endLine && selEnd >= startLine) return true;
  }
  return false;
}

function overlapsRanges(ranges, from, to) {
  for (const r of ranges) {
    if (from < r.to && to > r.from) return true;
  }
  return false;
}

function decorateInlinePair(decos, selection, node, markName, className) {
  const marks = node.node.getChildren(markName);
  if (marks.length !== 2) return;

  const [open, close] = marks;
  if (open.to < close.from) {
    decos.push(Decoration.mark({ class: className }).range(open.to, close.from));
  }

  if (hasSelectionOverlap(selection, node.from, node.to)) {
    decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(open.from, open.to));
    decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(close.from, close.to));
  } else {
    decos.push(Decoration.replace({}).range(open.from, open.to));
    decos.push(Decoration.replace({}).range(close.from, close.to));
  }
}

function buildDecorations(view) {
  const { state } = view;
  const { doc, selection } = state;
  const tree = syntaxTree(state);
  const decos = [];
  const codeRanges = [];
  const linkRanges = [];
  const decoratedQuoteLines = new Set();
  const replacedCalloutLines = new Set();

  for (const { from, to } of view.visibleRanges) {
    const visStartLine = doc.lineAt(from).number;
    const visEndLine = doc.lineAt(to).number;

    tree.iterate({
      from,
      to,
      enter(node) {
        const name = node.type.name;

        if (name === 'FencedCode') {
          codeRanges.push({ from: node.from, to: node.to });

          const firstLine = doc.lineAt(node.from);
          const lastLine = doc.lineAt(node.to);
          const startNum = Math.max(firstLine.number, visStartLine);
          const endNum = Math.min(lastLine.number, visEndLine);
          const hasClosing =
            lastLine.number > firstLine.number && /^\s*(`{3,}|~{3,})\s*$/.test(lastLine.text);
          const blockActive = hasLineOverlap(doc, selection, node.from, node.to);
          const hideClosing =
            hasClosing &&
            lastLine.number >= visStartLine &&
            lastLine.number <= visEndLine &&
            !blockActive;

          for (let n = startNum; n <= endNum; n++) {
            const line = doc.line(n);
            let cls = 'cm-lp-codeblock';
            if (n === firstLine.number) cls += ' cm-lp-codeblock-head';
            if (n === lastLine.number) {
              cls += ' cm-lp-codeblock-tail';
              if (hideClosing) cls += ' cm-lp-codeblock-end';
            }
            decos.push(Decoration.line({ class: cls }).range(line.from));
          }

          if (
            firstLine.number >= visStartLine &&
            firstLine.number <= visEndLine &&
            firstLine.from < firstLine.to
          ) {
            const fenceMatch = firstLine.text.match(/^\s*(?:`{3,}|~{3,})\s*([^\s`~]*)/);
            const rawLang = fenceMatch ? fenceMatch[1].toLowerCase() : '';
            const langLabel = LANG_LABELS[rawLang] || (fenceMatch ? fenceMatch[1] : '');
            decos.push(
              Decoration.mark({
                class: blockActive ? 'cm-lp-mark' : 'cm-lp-fence-lang'
              }).range(firstLine.from, firstLine.to)
            );
            if (!blockActive && langLabel) {
              decos.push(
                Decoration.line({
                  attributes: { 'data-code-lang': langLabel }
                }).range(firstLine.from)
              );
            }
          }

          if (hideClosing && lastLine.from < lastLine.to) {
            decos.push(Decoration.replace({}).range(lastLine.from, lastLine.to));
          }

          return false;
        }

        if (name === 'CodeBlock') {
          codeRanges.push({ from: node.from, to: node.to });
          const firstLine = doc.lineAt(node.from);
          const lastLine = doc.lineAt(node.to);
          const startNum = Math.max(firstLine.number, visStartLine);
          const endNum = Math.min(lastLine.number, visEndLine);
          for (let n = startNum; n <= endNum; n++) {
            const line = doc.line(n);
            let cls = 'cm-lp-codeblock';
            if (n === firstLine.number) cls += ' cm-lp-codeblock-head';
            if (n === lastLine.number) cls += ' cm-lp-codeblock-tail';
            decos.push(Decoration.line({ class: cls }).range(line.from));
          }
          return false;
        }

        if (name === 'Blockquote') {
          const firstLine = doc.lineAt(node.from);
          const lastLine = doc.lineAt(node.to);
          const match = firstLine.text.match(/^>\s*\[!([a-zA-Z0-9_-]+)\]([+-])?(?:\s+(.*))?$/);
          const startNum = Math.max(firstLine.number, visStartLine);
          const endNum = Math.min(lastLine.number, visEndLine);

          if (match) {
            const rawType = match[1].toLowerCase();
            const meta = CALLOUT_META[rawType] || { label: match[1], cls: 'note' };
            const title = (match[3] || '').trim() || meta.label;

            for (let n = startNum; n <= endNum; n++) {
              const line = doc.line(n);
              if (decoratedQuoteLines.has(line.from)) continue;
              decoratedQuoteLines.add(line.from);

              let cls = `cm-lp-callout cm-lp-callout--${meta.cls}`;
              if (n === firstLine.number) cls += ' cm-lp-callout-head';
              if (n === lastLine.number) cls += ' cm-lp-callout-tail';
              if (
                n !== firstLine.number &&
                /^>\s*$/.test(line.text) &&
                !hasLineOverlap(doc, selection, line.from, line.to)
              ) {
                cls += ' cm-lp-callout-gap';
              }
              decos.push(Decoration.line({ class: cls }).range(line.from));
            }

            if (
              firstLine.number >= visStartLine &&
              firstLine.number <= visEndLine &&
              firstLine.from < firstLine.to &&
              !hasLineOverlap(doc, selection, firstLine.from, firstLine.to) &&
              !replacedCalloutLines.has(firstLine.from)
            ) {
              replacedCalloutLines.add(firstLine.from);
              decos.push(
                Decoration.replace({
                  widget: new CalloutHeaderWidget(meta.cls, title)
                }).range(firstLine.from, firstLine.to)
              );
            }
          } else {
            for (let n = startNum; n <= endNum; n++) {
              const line = doc.line(n);
              if (decoratedQuoteLines.has(line.from)) continue;
              decoratedQuoteLines.add(line.from);
              decos.push(Decoration.line({ class: 'cm-lp-quote' }).range(line.from));
            }
          }
          return;
        }

        const lineFrom = doc.lineAt(node.from).from;
        if (replacedCalloutLines.has(lineFrom)) {
          return false;
        }

        if (name.startsWith('ATXHeading')) {
          const level = Number(name.slice(10));
          if (level >= 1 && level <= 6) {
            decos.push(
              Decoration.line({ class: `cm-lp-heading cm-lp-h${level}` }).range(lineFrom)
            );
          }
          return;
        }

        if (name === 'HeaderMark' || name === 'QuoteMark') {
          const lineActive = hasLineOverlap(doc, selection, node.from, node.to);
          if (lineActive) {
            decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(node.from, node.to));
          } else {
            const hasSpace = doc.sliceString(node.to, node.to + 1) === ' ';
            decos.push(Decoration.replace({}).range(node.from, hasSpace ? node.to + 1 : node.to));
          }
          return;
        }

        if (name === 'ListMark') {
          const mark = doc.sliceString(node.from, node.to);
          if (mark === '-' || mark === '*' || mark === '+') {
            if (hasLineOverlap(doc, selection, node.from, node.to)) {
              decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(node.from, node.to));
            } else {
              decos.push(
                Decoration.replace({ widget: new BulletWidget() }).range(node.from, node.to)
              );
            }
          } else {
            decos.push(Decoration.mark({ class: 'cm-lp-list-num' }).range(node.from, node.to));
          }
          return;
        }

        if (name === 'StrongEmphasis') {
          decorateInlinePair(decos, selection, node, 'EmphasisMark', 'cm-lp-bold');
          return;
        }

        if (name === 'Emphasis') {
          decorateInlinePair(decos, selection, node, 'EmphasisMark', 'cm-lp-italic');
          return;
        }

        if (name === 'Strikethrough') {
          decorateInlinePair(decos, selection, node, 'StrikethroughMark', 'cm-lp-strike');
          return;
        }

        if (name === 'InlineCode') {
          codeRanges.push({ from: node.from, to: node.to });
          decorateInlinePair(decos, selection, node, 'CodeMark', 'cm-lp-inline-code');
          return false;
        }

        if (name === 'Link') {
          linkRanges.push({ from: node.from, to: node.to });
          const marks = node.node.getChildren('LinkMark');
          if (marks.length >= 4) {
            const labelFrom = marks[0].to;
            const labelTo = marks[1].from;
            if (labelFrom < labelTo) {
              decos.push(Decoration.mark({ class: 'cm-lp-link' }).range(labelFrom, labelTo));
            }
            if (hasSelectionOverlap(selection, node.from, node.to)) {
              decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(marks[0].from, marks[0].to));
              decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(marks[1].from, node.to));
            } else {
              decos.push(Decoration.replace({}).range(marks[0].from, marks[0].to));
              decos.push(Decoration.replace({}).range(marks[1].from, node.to));
            }
          }
        }
      }
    });
  }

  const visitedLines = new Set();
  for (const { from, to } of view.visibleRanges) {
    const startLine = doc.lineAt(from).number;
    const endLine = doc.lineAt(to).number;

    for (let n = startLine; n <= endLine; n++) {
      if (visitedLines.has(n)) continue;
      visitedLines.add(n);

      const line = doc.line(n);
      if (replacedCalloutLines.has(line.from)) continue;

      const re = /\[\[([^\]\n|]+)(?:\|([^\]\n]+))?\]\]/g;
      let m;
      while ((m = re.exec(line.text)) !== null) {
        const wFrom = line.from + m.index;
        const wTo = wFrom + m[0].length;
        if (overlapsRanges(codeRanges, wFrom, wTo) || overlapsRanges(linkRanges, wFrom, wTo)) {
          continue;
        }

        const target = m[1];
        const alias = m[2];
        const active = hasSelectionOverlap(selection, wFrom, wTo);

        if (active) {
          decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(wFrom, wFrom + 2));
          if (alias !== undefined) {
            const pipePos = wFrom + 2 + target.length;
            decos.push(Decoration.mark({ class: 'cm-lp-wikilink' }).range(wFrom + 2, pipePos));
            decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(pipePos, pipePos + 1));
            decos.push(Decoration.mark({ class: 'cm-lp-wikilink' }).range(pipePos + 1, wTo - 2));
          } else {
            decos.push(Decoration.mark({ class: 'cm-lp-wikilink' }).range(wFrom + 2, wTo - 2));
          }
          decos.push(Decoration.mark({ class: 'cm-lp-mark' }).range(wTo - 2, wTo));
        } else if (alias !== undefined) {
          const textFrom = wFrom + 2 + target.length + 1;
          decos.push(Decoration.replace({}).range(wFrom, textFrom));
          if (textFrom < wTo - 2) {
            decos.push(Decoration.mark({ class: 'cm-lp-wikilink' }).range(textFrom, wTo - 2));
          }
          decos.push(Decoration.replace({}).range(wTo - 2, wTo));
        } else {
          decos.push(Decoration.replace({}).range(wFrom, wFrom + 2));
          if (wFrom + 2 < wTo - 2) {
            decos.push(Decoration.mark({ class: 'cm-lp-wikilink' }).range(wFrom + 2, wTo - 2));
          }
          decos.push(Decoration.replace({}).range(wTo - 2, wTo));
        }
      }
    }
  }

  return Decoration.set(decos, true);
}

export const livePreview = ViewPlugin.fromClass(
  class {
    constructor(view) {
      this.decorations = buildDecorations(view);
    }

    update(update) {
      const prevRanges = update.startState.selection.ranges;
      const nextRanges = update.state.selection.ranges;
      const selectionChanged =
        update.selectionSet &&
        (prevRanges.length !== nextRanges.length ||
          prevRanges.some((r, i) => r.from !== nextRanges[i].from || r.to !== nextRanges[i].to));

      if (update.docChanged || update.viewportChanged || selectionChanged) {
        this.decorations = buildDecorations(update.view);
      }
    }
  },
  {
    decorations: (v) => v.decorations
  }
);