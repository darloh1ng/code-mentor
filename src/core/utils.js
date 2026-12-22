import { COMPACT_WIDTH, WIDE_MAX_WIDTH } from '../config.js';

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const getCompactWidth = () => {
  return Math.max(1, Math.min(COMPACT_WIDTH, window.innerWidth - 24));
};

export const getWideWidth = () => {
  return Math.max(
    getCompactWidth(),
    Math.min(WIDE_MAX_WIDTH, Math.round(window.innerWidth * 0.78), window.innerWidth - 24)
  );
};

export const getScrollBehavior = () => (reducedMotion.matches ? 'auto' : 'smooth');

export const getActiveElement = (root = document) => {
  let active = root.activeElement;

  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }

  return active;
};

export const flashElement = (el, className) => {
  if (!el) return;

  el.classList.add(className);

  setTimeout(() => el.classList.remove(className), 650);
};