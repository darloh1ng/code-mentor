let activeGesture = null;
let previousSelect = '';
let previousCursor = '';

export const getActiveGesture = () => activeGesture;

export const lockGesture = (name, cursor) => {
  if (activeGesture) return false;

  activeGesture = name;

  previousSelect = document.body.style.userSelect;
  previousCursor = document.body.style.cursor;

  document.body.style.userSelect = 'none';
  document.body.style.cursor = cursor;

  return true;
};

export const unlockGesture = (name) => {
  if (activeGesture !== name) return;

  activeGesture = null;

  document.body.style.userSelect = previousSelect;
  document.body.style.cursor = previousCursor;
};