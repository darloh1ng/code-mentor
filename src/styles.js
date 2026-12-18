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
  }

  #cm-trigger::after {
    content: '';
    width: 4.4px;
    height: 70px;
    border-radius: 99px;
    background: rgba(148, 163, 184, 0.35);
    backdrop-filter: blur(8px);
    box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.3);
    transition:
      width 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      opacity 0.5s ease,
      transform 0.3s ease;
  }

  #cm-trigger.is-hidden::after {
    opacity: 0;
  }

  #cm-trigger:hover::after {
    width: 5.3px;
    height: 91px;
    background: rgba(148, 163, 184, 0.56);
    box-shadow: 
      inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),
      0 4px 14px rgba(0, 0, 0, 0.13);
  }

  #cm-trigger:active::after {
    transform: scaleY(0.96);
    background: rgba(148, 163, 184, 0.68);
    transition-duration: 0.18s;
  }

  #cm-drawer {
    --cm-bg: linear-gradient(180deg, rgba(28, 28, 30, 0.96) 0%, rgba(19, 19, 21, 0.98) 100%);
    --cm-surface: rgba(255, 255, 255, 0.04);
    --cm-border: rgba(255, 255, 255, 0.08);
    --cm-text-primary: #E2E8F0;
    --cm-text-secondary: #CBD5E1;
    --cm-accent: #818CF8;
    --cm-font: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;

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
    transform: translateX(calc(100% + 24px));
    transition:
      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      width 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }

  #cm-drawer.open {
    transform: translateX(0);
  }

  #cm-drawer.is-swiping {
    transition: none;
  }

  .cm-edge-handle {
    position: absolute;
    top: 0;
    left: -34px;
    width: 46px;
    height: 100%;
    z-index: 20;
    cursor: grab;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 18px;
    box-sizing: border-box;
  }

  .cm-edge-handle::after {
    content: '';
    width: 4.4px;
    height: 70px;
    border-radius: 99px;
    background: rgba(148, 163, 184, 0.35);
    backdrop-filter: blur(8px);
    box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.3);
    transition:
      width 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      height 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      background-color 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.8s cubic-bezier(0.16, 1, 0.3, 1),
      transform 0.3s ease;
  }

  .cm-edge-handle:hover::after {
    width: 5.3px;
    height: 91px;
    background: rgba(148, 163, 184, 0.56);
    box-shadow: 
      inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),
      0 4px 14px rgba(0, 0, 0, 0.13);
  }

  .cm-edge-handle:active {
    cursor: grabbing;
  }

  .cm-edge-handle:active::after {
    transform: scaleY(0.96);
    background: rgba(148, 163, 184, 0.68);
    transition-duration: 0.18s;
  }

  .cm-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 16px;
    padding-inline: 20px;
    border-bottom: 1px solid var(--cm-border);
    flex-shrink: 0;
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
    transition: background 0.2s, color 0.2s, border-color 0.2s;
  }

  .cm-copy-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.16);
    color: #F8FAFC;
  }

  .cm-note-content {
    flex: 1;
    margin-right: 6px;
    padding-block: 6px 24px;
    padding-inline: max(20px, calc((100% - 604px) / 2));
    box-sizing: border-box;
    overflow-y: auto;
    font-family: var(--cm-font);
    font-size: 13.5px;
    line-height: 1.65;
    color: var(--cm-text-primary);
    outline: none;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .cm-note-content:empty::before {
    content: attr(data-placeholder);
    color: rgba(255, 255, 255, 0.25);
    pointer-events: none;
  }

  .cm-scroll-top {
    position: absolute;
    right: 22px;
    bottom: 10px;
    width: 26px;
    height: 26px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 50%;
    background: rgba(28, 28, 32, 0.88);
    color: rgba(255, 255, 255, 0.72);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    opacity: 0;
    transform: translateY(6px);
    pointer-events: none;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.35);
    transition: opacity 0.22s ease, transform 0.22s ease, background-color 0.2s ease, color 0.2s ease;
  }

  .cm-scroll-top.is-visible {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  .cm-scroll-top:hover {
    background: rgba(45, 45, 52, 0.96);
    color: #FFFFFF;
  }

  .cm-rail {
    width: 0;
    opacity: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    gap: 22px;
    padding-block: 14px;
    padding-inline: 0;
    border-left: 1px solid transparent;
    background: rgba(255, 255, 255, 0.012);
    font-family: var(--cm-font);
    flex-shrink: 0;
    transition:
      width 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.25s ease,
      padding-inline 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.3s ease;
  }

  #cm-drawer.is-wide .cm-rail {
    width: 215px;
    opacity: 1;
    padding-inline: 14px 10px;
    border-left-color: rgba(255, 255, 255, 0.055);
  }

  .cm-rail-group {
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .cm-rail-group--outline {
    flex: 1.35;
  }

  .cm-rail-group--chat {
    flex: 1;
  }

  .cm-rail-title {
    font-size: 10.5px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.07em;
    color: rgba(255, 255, 255, 0.3);
    margin-bottom: 8px;
    padding-left: 8px;
    flex-shrink: 0;
  }

  .cm-rail-list {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    overflow-y: auto;
  }

  .cm-rail-item {
    padding: 5px 8px;
    border-radius: 7px;
    color: rgba(255, 255, 255, 0.52);
    font-size: 12.5px;
    line-height: 1.4;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: background-color 0.15s ease, color 0.15s ease;
  }

  .cm-rail-item:hover {
    background: rgba(255, 255, 255, 0.05);
    color: #F8FAFC;
  }

  .cm-rail-item.is-sub {
    padding-left: 18px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.38);
  }

  .cm-rail-item.is-active {
    color: #A5B4FC;
    background: rgba(129, 140, 248, 0.1);
  }

  .cm-resizer {
    position: relative;
    height: 9px;
    margin-block: -4px;
    z-index: 10;
    cursor: row-resize;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .cm-resizer::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    height: 1px;
    background: rgba(255, 255, 255, 0.065);
    transition: background-color 0.25s ease, height 0.2s ease;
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
      opacity 0.35s ease,
      width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
      background-color 0.3s ease,
      box-shadow 0.3s ease;
  }

  .cm-workspace.is-dragging .cm-default-tick {
    opacity: 0.55;
  }

  .cm-default-tick.is-snapped {
    opacity: 1;
    width: 11px;
    background: rgba(255, 255, 255, 0.9);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.5);
  }

  .cm-body {
    flex: 1;
    min-height: 0;
    margin-right: 6px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-block: 12px;
    padding-inline: max(20px, calc((100% - 604px) / 2));
    box-sizing: border-box;
    overflow-y: auto;
    font-family: var(--cm-font);
    color: var(--cm-text-secondary);
  }

  .cm-body > :first-child {
    margin-top: auto;
  }

  .cm-msg-user {
    align-self: flex-end;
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
    word-break: break-word;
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
      background-color 0.5s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cm-composer:focus-within {
    background: rgba(255, 255, 255, 0.068);
    border-color: rgba(255, 255, 255, 0.16);
  }

  .cm-composer.is-sending {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(129, 140, 248, 0.38);
    transition-duration: 0.3s;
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
  }

  .cm-chip-del:hover {
    color: #FFFFFF;
  }

  .cm-composer-row {
    display: flex;
    align-items: flex-end;
    gap: 6px;
  }

  .cm-tool-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: rgba(255, 255, 255, 0.55);
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 0.2s ease, color 0.2s ease;
  }

  .cm-tool-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #F8FAFC;
  }

  .cm-tool-btn.is-recording {
    background: rgba(239, 68, 68, 0.2);
    color: #F87171;
    animation: cm-pulse-mic 1.2s infinite ease-in-out;
  }

  @keyframes cm-pulse-mic {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.1); }
  }

  .cm-input {
    flex: 1;
    display: block;
    height: 20px;
    max-height: 140px;
    padding: 4px 2px;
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
    border: none;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.09);
    color: rgba(255, 255, 255, 0.72);
    cursor: pointer;
    flex-shrink: 0;
    transition:
      background-color 0.35s ease,
      color 0.35s ease;
  }

  .cm-send:hover {
    background: rgba(255, 255, 255, 0.18);
    color: #FFFFFF;
  }

  .cm-composer.is-sending .cm-send {
    background: rgba(129, 140, 248, 0.35);
    color: #FFFFFF;
  }

  .cm-note-content,
  .cm-body,
  .cm-rail-list {
    scrollbar-width: auto;
    scrollbar-color: rgba(255, 255, 255, 0.24) rgba(255, 255, 255, 0.02);
  }

  .cm-note-content::-webkit-scrollbar,
  .cm-body::-webkit-scrollbar,
  .cm-rail-list::-webkit-scrollbar {
    width: 14px;
  }

  .cm-note-content::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.025);
    border-radius: 99px;
    margin-block: 4px;
  }

  .cm-body::-webkit-scrollbar-track,
  .cm-rail-list::-webkit-scrollbar-track {
    background: transparent;
  }

  .cm-note-content::-webkit-scrollbar-thumb,
  .cm-body::-webkit-scrollbar-thumb,
  .cm-rail-list::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.22);
    border-radius: 99px;
    border: 4px solid transparent;
    background-clip: content-box;
    min-height: 36px;
  }

  .cm-note-content::-webkit-scrollbar-thumb:hover,
  .cm-body::-webkit-scrollbar-thumb:hover,
  .cm-rail-list::-webkit-scrollbar-thumb:hover {
    background-color: rgba(255, 255, 255, 0.48);
    border: 2px solid transparent;
    background-clip: content-box;
  }

  .cm-note-content::-webkit-scrollbar-thumb:active,
  .cm-body::-webkit-scrollbar-thumb:active,
  .cm-rail-list::-webkit-scrollbar-thumb:active {
    background-color: rgba(129, 140, 248, 0.75);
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
`;