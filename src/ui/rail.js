import { RAIL_FADE_BOTTOM, RAIL_FADE_TOP } from '../config.js';
import { getActiveGesture } from '../core/gestures.js';
import { getScrollBehavior } from '../core/utils.js';

export const setupRail = ({
  outlineList,
  chatList,
  outlineCount,
  chatCount,
  onSelectOutline,
  onSelectChat,
}) => {
  let outlineItems = [];
  let chatItems = [];
  let spyLocked = false;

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

  const renderRailSection = (
    container,
    countEl,
    items,
    emptyText,
    { reveal = false, onSelect } = {}
  ) => {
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

    const els = items.map((item, index) => {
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

        onSelect?.(item, index);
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

  const setOutline = (headings) => {
    const prevActiveIndex = outlineItems.findIndex((item) => item.active);
    const nextItems = headings.map((item) => ({
      label: item.label,
      sub: item.sub,
      active: false,
      key: item.key,
    }));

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
        item.key === outlineItems[i].key
      );

    if (!unchanged || !outlineList.children.length) {
      outlineItems = nextItems;

      renderRailSection(
        outlineList,
        outlineCount,
        outlineItems,
        'Напиши # или #### в конспекте',
        {
          onSelect: (item, index) => onSelectOutline?.(item, index),
        }
      );
    }
  };

  const setActiveOutline = (idx) => {
    if (spyLocked || idx < 0) return;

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

    if (changed && el && !outlineList.matches(':hover') && getActiveGesture() !== 'rail') {
      revealRailItem(outlineList, el);
    }
  };

  const unlockSpy = () => {
    spyLocked = false;
  };

  const renderChat = (reveal = false) => {
    renderRailSection(
      chatList,
      chatCount,
      chatItems,
      'Задай вопрос в чате',
      {
        reveal,
        onSelect: (item) => onSelectChat?.(item),
      }
    );
  };

  const addChatItem = ({ label, target }) => {
    chatItems.forEach((x) => (x.active = false));

    chatItems.push({
      label,
      sub: false,
      active: true,
      target,
    });

    renderChat(true);
  };

  renderChat(false);

  return {
    setOutline,
    setActiveOutline,
    unlockSpy,
    addChatItem,
  };
};