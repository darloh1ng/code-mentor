import { lockGesture, unlockGesture } from '../core/gestures.js';
import { createSmoothMotion } from '../core/motion.js';
import { clamp } from '../core/utils.js';

export const setupScrollbar = (container, onUserScroll) => {
  const wrap = container.closest('.cm-scroll-wrap') || container.parentElement;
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