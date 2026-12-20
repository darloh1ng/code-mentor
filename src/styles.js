export const styles = /*css*/ `
  #cm-trigger {
    position: fixed;
    top: 0;
    right: 0;
    width: 32px;
    height: 100vh;
    z-index: 999999;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 6px;
    touch-action: none;
    user-select: none;
  }

  #cm-close-edge {
    position: fixed;
    top: 0;
    right: 0;
    width: 12px;
    height: 100vh;
    z-index: 999999;
    background: transparent;
    pointer-events: none;
    user-select: none;
  }

  #cm-close-edge.is-visible {
    pointer-events: auto;
  }

  #cm-trigger::after,
  .cm-edge-handle::after {
    content: '';
    width: 4.4px;
    height: 70px;
    flex-shrink: 0;
    border-radius: 99px;
    background: rgba(148, 163, 184, 0.35);
    backdrop-filter: blur(8px);
    box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.3);
    transition:
      width 0.72s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.72s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.72s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.72s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.45s ease,
      transform 0.27s ease,
      translate 0.52s cubic-bezier(0.22, 1, 0.36, 1);
  }

  #cm-trigger.is-hidden {
    pointer-events: none;
  }

  #cm-trigger.is-hidden::after {
    opacity: 0;
  }

  #cm-trigger:not(.is-hidden)::after {
    transition-duration: 0.72s, 0.72s, 0.72s, 0.72s, 0.29s, 0.27s, 0.52s;
  }

  #cm-trigger:hover::after,
  .cm-edge-handle:hover::after {
    width: 5.3px;
    height: 91px;
    background: rgba(148, 163, 184, 0.56);
    box-shadow:
      inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),
      0 4px 14px rgba(0, 0, 0, 0.13);
  }

  #cm-trigger:active::after,
  .cm-edge-handle:active::after,
  .cm-edge-handle.is-dragging::after {
    transform: scaleY(0.96);
    background: rgba(148, 163, 184, 0.68);
    transition-duration: 0.16s;
  }

  #cm-drawer {
    --cm-bg: rgba(20, 20, 22, 0.985);
    --cm-surface: rgba(255, 255, 255, 0.04);
    --cm-border: rgba(255, 255, 255, 0.08);
    --cm-text-primary: #E2E8F0;
    --cm-text-secondary: #CBD5E1;
    --cm-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    --cm-font-mono: ui-monospace, 'SF Mono', 'JetBrains Mono', 'Cascadia Code', Menlo, Consolas, monospace;

    position: fixed;
    top: 12px;
    right: 12px;
    width: 420px;
    max-width: calc(100vw - 24px);
    height: calc(100vh - 24px);
    z-index: 999998;
    border-radius: 16px;
    background: var(--cm-bg);
    backdrop-filter: blur(24px);
    box-shadow:
      inset 0 1px 0 0 rgba(255, 255, 255, 0.07),
      inset 0 0 0 1px rgba(255, 255, 255, 0.06),
      0 24px 48px rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    transform: translateX(calc(100% + 48px));
    pointer-events: none;
    transition:
      transform 0.46s cubic-bezier(0.22, 1, 0.36, 1),
      width 0.46s cubic-bezier(0.22, 1, 0.36, 1);
  }

  #cm-drawer.open {
    transform: translateX(0);
    pointer-events: auto;
  }

  #cm-drawer.is-swiping {
    transition: none;
    will-change: transform, width;
  }

  .cm-edge-handle {
    position: absolute;
    top: 0;
    left: -40px;
    width: 52px;
    height: 100%;
    z-index: 20;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 18px;
    box-sizing: border-box;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .cm-edge-handle::before {
    content: '';
    position: absolute;
    top: 50%;
    right: -6px;
    width: 74px;
    height: 210px;
    transform: translateY(-50%);
    background: transparent;
    cursor: inherit;
    touch-action: none;
  }

  .cm-edge-handle::after {
    position: relative;
    pointer-events: none;
    translate: var(--cm-pill-pull, 0px) 0;
  }

  #cm-drawer .cm-edge-handle.is-dragging::after {
    transition-duration: 0.16s, 0.16s, 0.16s, 0.16s, 0.16s, 0.16s, 0.09s;
  }

  #cm-drawer:not(.open):not(.is-swiping) .cm-edge-handle::after {
    opacity: 0;
  }

  .cm-edge-handle:active,
  .cm-edge-handle.is-dragging {
    cursor: grabbing;
  }

  #cm-drawer.is-launching {
    pointer-events: none;
    will-change: transform;
  }

  #cm-drawer.is-launching .cm-edge-handle::after {
    transition: none;
    opacity: 1;
    width: 5.3px;
    height: 91px;
    transform: scaleY(0.96);
    background: rgba(148, 163, 184, 0.68);
    box-shadow:
      inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),
      0 4px 14px rgba(0, 0, 0, 0.13);
  }

  .cm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 16px;
    padding-inline: 20px;
    border-bottom: 1px solid var(--cm-border);
    flex-shrink: 0;
    touch-action: none;
    user-select: none;
  }

  .cm-title {
    font-family: var(--cm-font);
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: var(--cm-text-primary);
  }

  .cm-shell {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: row;
  }

  .cm-main {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .cm-workspace {
    position: relative;
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }

  .cm-note {
    position: relative;
    height: 65%;
    display: flex;
    flex-direction: column;
    background: rgba(255, 255, 255, 0.02);
    overflow: hidden;
    flex-shrink: 0;
  }

  .cm-note-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 10px 4px;
    padding-inline: 20px 16px;
    flex-shrink: 0;
  }

  .cm-note-label {
    font-family: var(--cm-font);
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: rgba(255, 255, 255, 0.35);
  }

  .cm-note-actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .cm-copy-btn {
    padding-block: 3px;
    padding-inline: 8px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    background: transparent;
    color: rgba(255, 255, 255, 0.5);
    font-family: var(--cm-font);
    font-size: 11px;
    cursor: pointer;
    transition:
      background-color 0.27s ease,
      color 0.27s ease,
      border-color 0.27s ease,
      transform 0.27s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-copy-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.16);
    color: #F8FAFC;
  }

  .cm-scroll-top {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    background: transparent;
    color: rgba(255, 255, 255, 0.5);
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transform: translateY(2px);
    transition:
      opacity 0.31s ease,
      transform 0.36s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.27s ease,
      color 0.27s ease,
      border-color 0.27s ease;
  }

  .cm-scroll-top.is-visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }

  .cm-scroll-top:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.16);
    color: #F8FAFC;
  }

  .cm-note-content {
    flex: 1;
    min-width: 0;
    min-height: 0;
    margin-right: 6px;
    padding-block: 6px 24px;
    padding-inline: max(20px, calc((100% - 604px) / 2));
    box-sizing: border-box;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    font-family: var(--cm-font);
    font-size: 13.5px;
    line-height: 1.65;
    color: var(--cm-text-primary);
    outline: none;
    white-space: pre-wrap;
    overflow-wrap: break-word;
    word-break: break-word;
  }

  .cm-note-content > * {
    max-width: 100%;
    box-sizing: border-box;
  }

  .cm-note-content:empty::before {
    content: attr(data-placeholder);
    color: rgba(255, 255, 255, 0.25);
    pointer-events: none;
  }

  .cm-note-h1 {
    font-size: 16.5px;
    font-weight: 700;
    color: #F8FAFC;
    margin-top: 8px;
    margin-bottom: 4px;
    letter-spacing: -0.01em;
    border-radius: 6px;
    transition: background-color 0.36s ease;
  }

  .cm-note-h4 {
    display: block;
    width: fit-content;
    max-width: 100%;
    padding: 2px 8px;
    margin-top: 6px;
    margin-bottom: 2px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.065);
    border-left: 2px solid rgba(255, 255, 255, 0.45);
    font-size: 13.5px;
    font-weight: 600;
    color: #F4F4F5;
    transition: background-color 0.36s ease;
  }

  .cm-note-flash,
  .cm-msg-flash {
    background-color: rgba(255, 255, 255, 0.16) !important;
  }

  @property --cm-fade-top {
    syntax: '<length>';
    inherits: false;
    initial-value: 0px;
  }

  @property --cm-fade-bottom {
    syntax: '<length>';
    inherits: false;
    initial-value: 0px;
  }

  .cm-rail {
    position: relative;
    width: 0;
    opacity: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    padding-block: 17px 20px;
    padding-inline: 0;
    border-left: 1px solid transparent;
    background: rgba(255, 255, 255, 0.012);
    font-family: var(--cm-font);
    flex-shrink: 0;
    pointer-events: none;
    transition:
      width 0.46s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.34s ease,
      padding-inline 0.46s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.38s ease;
  }

  #cm-drawer.is-wide .cm-rail {
    width: 215px;
    opacity: 1;
    padding-inline: 12px;
    border-left-color: rgba(255, 255, 255, 0.055);
    pointer-events: auto;
  }

  #cm-drawer.is-swiping .cm-rail {
    transition: none;
    pointer-events: none;
  }

  .cm-rail-space {
    --cm-rail-ratio: 60%;
    position: relative;
    display: flex;
    flex-direction: column;
    flex: 1;
    min-height: 0;
    min-width: 0;
  }

  .cm-rail-group {
    position: relative;
    display: flex;
    flex-direction: column;
    min-height: 0;
    min-width: 0;
    box-sizing: border-box;
    background: transparent;
  }

  .cm-rail-group--outline {
    height: var(--cm-rail-ratio);
    padding-bottom: 17px;
    flex-shrink: 0;
  }

  .cm-rail-group--chat {
    flex: 1;
    padding-top: 17px;
    padding-bottom: 8px;
  }

  .cm-rail-resizer {
    position: absolute;
    top: var(--cm-rail-ratio);
    left: -12px;
    right: -12px;
    height: 28px;
    transform: translateY(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    cursor: row-resize;
    touch-action: none;
    user-select: none;
    outline: none;
  }

  .cm-rail-resizer::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    height: 25px;
    background: radial-gradient(
      ellipse 64% 48% at 50% 50%,
      rgba(0, 0, 0, 0.22) 0%,
      rgba(0, 0, 0, 0.11) 35%,
      rgba(0, 0, 0, 0.035) 65%,
      transparent 100%
    );
    opacity: 0.85;
    pointer-events: none;
    transition:
      opacity 0.49s ease,
      transform 0.58s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-rail-resizer::after {
    content: '';
    position: absolute;
    inset-inline: 4px;
    height: 14px;
    background: radial-gradient(
      ellipse 58% 48% at 50% 50%,
      rgba(255, 255, 255, 0.085) 0%,
      rgba(255, 255, 255, 0.048) 28%,
      rgba(255, 255, 255, 0.018) 58%,
      transparent 100%
    );
    opacity: 0.68;
    transform: scaleX(0.94);
    pointer-events: none;
    transition:
      opacity 0.49s ease,
      transform 0.58s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.45s ease;
  }

  .cm-rail-resizer:hover::before {
    opacity: 1;
    transform: scaleY(1.15);
  }

  .cm-rail-resizer:hover::after,
  .cm-rail-resizer:focus-visible::after {
    opacity: 1;
    transform: scaleX(1) scaleY(1.18);
    filter: brightness(1.3);
    transition-duration: 0.36s;
  }

  .cm-rail-resizer.is-dragging::after {
    opacity: 1;
    transform: scaleX(1) scaleY(1.25);
    filter: brightness(1.6);
    transition-duration: 0.29s;
  }

  .cm-rail-resizer.is-snapped::after {
    opacity: 1;
    transform: scaleX(0.92) scaleY(1.4);
    filter: brightness(2);
    transition-duration: 0.25s;
  }

  .cm-rail-default-tick {
    position: absolute;
    top: var(--cm-rail-default, 60%);
    left: -9px;
    width: 12px;
    height: 12px;
    z-index: 11;
    opacity: 0;
    border-radius: 50%;
    transform: translateY(-50%) scale(0.7);
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.55),
      rgba(255, 255, 255, 0.12) 38%,
      transparent 72%
    );
    pointer-events: none;
    transition:
      opacity 0.4s ease,
      transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-rail-space.is-dragging .cm-rail-default-tick {
    opacity: 0.4;
    transform: translateY(-50%) scale(1);
  }

  .cm-rail-space .cm-rail-default-tick.is-snapped {
    opacity: 0.65;
    transform: translateY(-50%) scale(1.25);
  }

  .cm-rail-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    height: 20px;
    margin-bottom: 8px;
    padding-inline: 8px;
    flex-shrink: 0;
    font-family: var(--cm-font);
    font-size: 12.5px;
    font-weight: 550;
    line-height: 1;
    letter-spacing: -0.015em;
    color: rgba(255, 255, 255, 0.52);
    user-select: none;
    transition: color 0.36s ease;
  }

  .cm-rail-title-text {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  .cm-rail-icon {
    display: block;
    width: 14px;
    height: 14px;
    flex-shrink: 0;
    color: rgba(255, 255, 255, 0.42);
    transition: color 0.36s ease;
  }

  .cm-rail-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 16px;
    height: 16px;
    font-family: var(--cm-font);
    font-size: 11px;
    font-weight: 400;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    color: rgba(255, 255, 255, 0.26);
    transition: color 0.36s ease;
  }

  .cm-rail-group:hover .cm-rail-title {
    color: rgba(255, 255, 255, 0.68);
  }

  .cm-rail-group:hover .cm-rail-icon {
    color: rgba(255, 255, 255, 0.6);
  }

  .cm-rail-group:hover .cm-rail-count {
    color: rgba(255, 255, 255, 0.42);
  }

  .cm-rail-list {
    position: relative;
    flex: 1;
    min-height: 0;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding-bottom: 6px;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    -webkit-mask-image: linear-gradient(
      to bottom,
      transparent 0,
      #000 var(--cm-fade-top),
      #000 calc(100% - var(--cm-fade-bottom)),
      rgba(0, 0, 0, 0.35) calc(100% - var(--cm-fade-bottom) * 0.62),
      transparent calc(100% - var(--cm-fade-bottom) * 0.3)
    );
    mask-image: linear-gradient(
      to bottom,
      transparent 0,
      #000 var(--cm-fade-top),
      #000 calc(100% - var(--cm-fade-bottom)),
      rgba(0, 0, 0, 0.35) calc(100% - var(--cm-fade-bottom) * 0.62),
      transparent calc(100% - var(--cm-fade-bottom) * 0.3)
    );
    transition:
      --cm-fade-top 0.36s ease,
      --cm-fade-bottom 0.4s ease,
      scrollbar-color 0.31s ease;
    scrollbar-width: thin;
    scrollbar-color: transparent transparent;
  }

  .cm-rail-list:hover {
    scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
  }

  .cm-rail-empty {
    flex-shrink: 0;
    padding: 5px 8px;
    font-size: 12px;
    font-weight: 400;
    line-height: 1.5;
    color: rgba(255, 255, 255, 0.28);
  }

  .cm-rail-item {
    position: relative;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    min-width: 0;
    min-height: 29px;
    padding: 5px 8px;
    border: 0;
    border-radius: 7px;
    box-sizing: border-box;
    background: transparent;
    font-family: var(--cm-font);
    font-size: 12.5px;
    font-weight: 450;
    line-height: 1.45;
    letter-spacing: -0.005em;
    color: rgba(255, 255, 255, 0.58);
    cursor: pointer;
    transition:
      background-color 0.27s ease,
      color 0.27s ease;
  }

  .cm-rail-label {
    display: block;
    flex: 1;
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 14px), transparent);
    mask-image: linear-gradient(to right, #000 calc(100% - 14px), transparent);
  }

  .cm-rail-item.is-sub {
    padding-left: 17px;
    font-size: 12.5px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.43);
  }

  .cm-rail-list--log .cm-rail-item {
    padding-block: 6px;
    font-size: 12.5px;
    font-weight: 400;
    line-height: 1.45;
    color: rgba(255, 255, 255, 0.5);
  }

  .cm-rail-list--log .cm-rail-label {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    white-space: normal;
    overflow-wrap: anywhere;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .cm-rail-item:hover {
    background: rgba(255, 255, 255, 0.045);
    color: rgba(255, 255, 255, 0.88);
    transition-duration: 0.18s;
  }

  .cm-rail-item.is-active {
    background: rgba(255, 255, 255, 0.085);
    color: #F4F4F5;
  }

  .cm-rail-item.is-active:hover {
    background: rgba(255, 255, 255, 0.105);
    color: #FFFFFF;
  }

  .cm-rail-item:active {
    background: rgba(255, 255, 255, 0.12);
    transition-duration: 0.11s;
  }

  .cm-rail-more {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 17px;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    height: 14px;
    padding: 0;
    border: 0;
    background: transparent;
    font-family: var(--cm-font);
    font-size: 11px;
    font-weight: 450;
    line-height: 14px;
    color: rgba(255, 255, 255, 0.38);
    cursor: pointer;
    opacity: 0;
    pointer-events: none;
    transform: translateY(3px);
    transition:
      opacity 0.31s ease,
      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      color 0.22s ease;
  }

  .cm-rail-group--chat .cm-rail-more {
    bottom: 8px;
  }

  .cm-rail-more.is-visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }

  .cm-rail-more:hover {
    color: rgba(255, 255, 255, 0.82);
  }

  .cm-rail-more svg {
    flex-shrink: 0;
    transition: transform 0.22s ease;
  }

  .cm-rail-more:hover svg {
    transform: translateY(1px);
  }

  .cm-resizer {
    position: relative;
    height: 13px;
    margin-block: -6px;
    z-index: 10;
    cursor: row-resize;
    display: flex;
    align-items: center;
    flex-shrink: 0;
    touch-action: none;
    user-select: none;
  }

  .cm-resizer::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    height: 1px;
    background: rgba(255, 255, 255, 0.065);
    transition:
      background-color 0.31s ease,
      height 0.27s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-resizer:hover::before,
  .cm-resizer.is-dragging::before {
    height: 2px;
    background: rgba(255, 255, 255, 0.28);
  }

  .cm-resizer.is-snapped::before {
    background: rgba(255, 255, 255, 0.55);
  }

  .cm-default-tick {
    position: absolute;
    top: 65%;
    left: 6px;
    width: 7px;
    height: 2px;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.28);
    opacity: 0;
    transform: translateY(-50%);
    pointer-events: none;
    z-index: 11;
    transition:
      opacity 0.4s ease,
      width 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.36s ease,
      box-shadow 0.36s ease;
  }

  .cm-workspace.is-dragging .cm-default-tick {
    opacity: 0.55;
  }

  .cm-workspace .cm-default-tick.is-snapped {
    opacity: 1;
    width: 11px;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
  }

  .cm-body {
    flex: 1;
    min-height: 0;
    min-width: 0;
    margin-right: 6px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-block: 12px;
    padding-inline: max(20px, calc((100% - 604px) / 2));
    box-sizing: border-box;
    overflow-y: auto;
    overflow-x: hidden;
    overscroll-behavior: contain;
    font-family: var(--cm-font);
    color: var(--cm-text-secondary);
  }

  .cm-body > :first-child {
    margin-top: auto;
  }

  .cm-msg-user {
    align-self: flex-end;
    flex-shrink: 0;
    max-width: 82%;
    padding-block: 7px;
    padding-inline: 12px;
    border-radius: 14px 14px 4px 14px;
    background: rgba(255, 255, 255, 0.09);
    border: 1px solid rgba(255, 255, 255, 0.09);
    color: var(--cm-text-primary);
    font-size: 13px;
    line-height: 1.45;
    white-space: pre-wrap;
    overflow-wrap: break-word;
    word-break: break-word;
    transition: background-color 0.36s ease;
    animation: cm-message-in 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes cm-message-in {
    from {
      opacity: 0;
      transform: translateY(7px) scale(0.985);
    }

    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .cm-msg-files {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 4px;
  }

  .cm-msg-file-tag {
    padding: 2px 7px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.08);
    font-size: 11px;
    color: rgba(255, 255, 255, 0.72);
  }

  .cm-footer {
    padding-block: 8px 16px;
    padding-inline: 20px 16px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
  }

  .cm-composer {
    position: relative;
    width: 100%;
    max-width: 680px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 8px 10px;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.048);
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.24);
    box-sizing: border-box;
    cursor: text;
    transition:
      background-color 0.67s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.67s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-composer:focus-within {
    background: rgba(255, 255, 255, 0.068);
    border-color: rgba(255, 255, 255, 0.16);
  }

  .cm-composer.is-sending {
    background: rgba(255, 255, 255, 0.085);
    border-color: rgba(255, 255, 255, 0.26);
    transition-duration: 0.31s;
  }

  .cm-attachments {
    display: none;
    flex-wrap: wrap;
    gap: 6px;
    padding-inline: 4px;
  }

  .cm-attachments.has-items {
    display: flex;
  }

  .cm-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    max-width: 180px;
    padding: 3px 8px 3px 10px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.08);
    font-family: var(--cm-font);
    font-size: 11.5px;
    color: var(--cm-text-primary);
  }

  .cm-chip-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .cm-chip-del {
    padding: 0;
    border: 0;
    background: transparent;
    color: rgba(255, 255, 255, 0.45);
    font-size: 13px;
    line-height: 1;
    cursor: pointer;
    transition: color 0.22s ease;
  }

  .cm-chip-del:hover {
    color: #FFFFFF;
  }

  .cm-composer-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .cm-tool-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: rgba(255, 255, 255, 0.55);
    cursor: pointer;
    flex-shrink: 0;
    transition:
      background-color 0.27s ease,
      color 0.27s ease,
      transform 0.27s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-tool-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #F8FAFC;
  }

  .cm-attach-btn svg {
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-attach-btn.is-active {
    background: rgba(255, 255, 255, 0.09);
    color: rgba(255, 255, 255, 0.92);
  }

  .cm-attach-btn.is-active svg {
    transform: rotate(45deg);
  }

  .cm-attach-menu {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 0;
    z-index: 50;
    display: flex;
    flex-direction: column;
    gap: 3px;
    width: 232px;
    min-height: 164px;
    max-width: 100%;
    padding: 8px;
    box-sizing: border-box;
    border: 1px solid rgba(255, 255, 255, 0.075);
    border-radius: 23px;
    background: rgba(34, 34, 37, 0.98);
    backdrop-filter: blur(24px);
    box-shadow:
      0 16px 42px rgba(0, 0, 0, 0.32),
      0 4px 12px rgba(0, 0, 0, 0.13),
      inset 0 1px 0 rgba(255, 255, 255, 0.025);
    cursor: default;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(8px) scale(0.965);
    transform-origin: 24px bottom;
    transition:
      opacity 0.2s ease,
      transform 0.27s cubic-bezier(0.4, 0, 0.2, 1),
      visibility 0s linear 0.27s;
  }

  .cm-attach-menu.is-open {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0) scale(1);
    transition:
      opacity 0.25s ease,
      transform 0.42s cubic-bezier(0.16, 1, 0.3, 1),
      visibility 0s;
  }

  .cm-attach-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 41px;
    padding: 10px 13px;
    border: 0;
    border-radius: 15px;
    box-sizing: border-box;
    background: transparent;
    font-family: var(--cm-font);
    font-size: 13px;
    font-weight: 400;
    line-height: 1.4;
    letter-spacing: -0.005em;
    text-align: left;
    color: rgba(255, 255, 255, 0.82);
    cursor: pointer;
    user-select: none;
    flex-shrink: 0;
    transition:
      background-color 0.29s ease,
      color 0.27s ease;
  }

  .cm-attach-item svg {
    display: block;
    flex-shrink: 0;
    color: rgba(255, 255, 255, 0.62);
    transition: color 0.27s ease;
  }

  .cm-attach-item:hover,
  .cm-attach-item:focus-visible {
    background: rgba(255, 255, 255, 0.055);
    color: #FFFFFF;
    outline: none;
  }

  .cm-attach-item:hover svg,
  .cm-attach-item:focus-visible svg {
    color: rgba(255, 255, 255, 0.92);
  }

  .cm-attach-item:active {
    background: rgba(255, 255, 255, 0.085);
    transition-duration: 0.12s;
  }

  .cm-tool-btn.is-recording {
    background: rgba(239, 68, 68, 0.2);
    color: #F87171;
    animation: cm-pulse-mic 1.2s infinite ease-in-out;
  }

  @keyframes cm-pulse-mic {
    0%, 100% {
      transform: scale(1);
    }

    50% {
      transform: scale(1.1);
    }
  }

  .cm-input {
    flex: 1;
    min-width: 0;
    display: block;
    height: 20px;
    max-height: 140px;
    padding: 0 2px;
    margin: 0;
    border: 0;
    background: transparent;
    color: var(--cm-text-primary);
    font-family: var(--cm-font);
    font-size: 13.5px;
    line-height: 20px;
    overflow-y: hidden;
    resize: none;
    outline: none;
  }

  .cm-input::placeholder {
    color: rgba(255, 255, 255, 0.32);
    line-height: 20px;
  }

  .cm-send {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.09);
    color: rgba(255, 255, 255, 0.72);
    cursor: pointer;
    flex-shrink: 0;
    transition:
      background-color 0.49s cubic-bezier(0.22, 1, 0.36, 1),
      color 0.49s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.27s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-send:hover {
    background: rgba(255, 255, 255, 0.18);
    color: #FFFFFF;
  }

  .cm-composer.is-sending .cm-send {
    background: rgba(255, 255, 255, 0.24);
    color: #FFFFFF;
    transition-duration: 0.31s;
  }

  .cm-copy-btn:active,
  .cm-tool-btn:active,
  .cm-send:active {
    transform: scale(0.93);
  }

  .cm-note-content,
  .cm-body {
    scrollbar-width: auto;
    scrollbar-color: rgba(255, 255, 255, 0.24) rgba(255, 255, 255, 0.02);
  }

  .cm-note-content::-webkit-scrollbar,
  .cm-body::-webkit-scrollbar {
    width: 14px;
  }

  .cm-note-content::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.025);
    border-radius: 99px;
    margin-block: 4px;
  }

  .cm-body::-webkit-scrollbar-track {
    background: transparent;
  }

  .cm-note-content::-webkit-scrollbar-thumb,
  .cm-body::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.22);
    border-radius: 99px;
    border: 4px solid transparent;
    background-clip: content-box;
    min-height: 36px;
  }

  .cm-note-content::-webkit-scrollbar-thumb:hover,
  .cm-body::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.48);
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .cm-note-content::-webkit-scrollbar-thumb:active,
  .cm-body::-webkit-scrollbar-thumb:active {
    background-color: rgba(255, 255, 255, 0.68);
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .cm-input::-webkit-scrollbar {
    width: 6px;
  }

  .cm-input::-webkit-scrollbar-track {
    background: transparent;
  }

  .cm-input::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.24);
    border-radius: 99px;
  }

  @media (prefers-reduced-motion: reduce) {
    #cm-drawer,
    #cm-drawer *,
    #cm-drawer *::before,
    #cm-drawer *::after,
    #cm-trigger::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
`;