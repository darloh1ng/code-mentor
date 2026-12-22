import { RESIZE_SMOOTHNESS } from '../config.js';
import { reducedMotion } from './utils.js';

export const createSmoothMotion = (initialValue, render) => {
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