export const drawerTemplate = /*html*/ `
  <div class="cm-edge-handle" title="Нажать — закрыть • Тянуть влево — расширить • Вправо — свернуть"></div>

  <header class="cm-header">
    <span class="cm-title">Code Mentor</span>
  </header>

  <div class="cm-shell">
    <div class="cm-main">
      <div class="cm-workspace">
        <section class="cm-note">
          <div class="cm-note-head">
            <span class="cm-note-label">Конспект</span>
            <div class="cm-note-actions">
              <button class="cm-scroll-top" type="button" title="Наверх конспекта">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                  <path d="M8 12.5V3.5M8 3.5L4 7.5M8 3.5L12 7.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button class="cm-copy-btn" type="button" title="Скопировать">Copy</button>
            </div>
          </div>
          <div class="cm-scroll-wrap">
            <div class="cm-note-content" contenteditable="true" spellcheck="false" data-placeholder="Здесь появится конспект..."></div>
          </div>
        </section>

        <div class="cm-resizer" title="Тянуть — изменить размер • Двойной клик — сбросить"></div>
        <div class="cm-default-tick"></div>

        <div class="cm-scroll-wrap">
          <main class="cm-body"></main>
        </div>
      </div>

      <footer class="cm-footer">
        <div class="cm-composer">
          <div class="cm-attach-menu" id="cm-attach-menu" inert>
            <button class="cm-attach-item cm-add-file" type="button">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 15V3.5M12 3.5L7.5 8M12 3.5L16.5 8" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M4 14V17.5C4 19.15 5.35 20.5 7 20.5H17C18.65 20.5 20 19.15 20 17.5V14" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>Добавить файл</span>
            </button>
          </div>

          <div class="cm-attachments"></div>
          <div class="cm-composer-row">
            <input class="cm-file-input" type="file" multiple hidden />

            <button class="cm-tool-btn cm-attach-btn" type="button" aria-label="Прикрепить файл" aria-expanded="false" aria-controls="cm-attach-menu">
              <svg width="16.8" height="16.8" viewBox="0 0 16 16" fill="none">
                <path d="M8 2.9V13.1M2.9 8H13.1" stroke="currentColor" stroke-width="1.58" stroke-linecap="round"/>
              </svg>
            </button>

            <textarea class="cm-input" rows="1" placeholder="Спросить Code Mentor"></textarea>

            <button class="cm-tool-btn cm-mic-btn" type="button" title="Голосовой ввод">
              <svg width="15.7" height="15.7" viewBox="0 0 16 16" fill="none">
                <rect x="5.8" y="2.1" width="4.4" height="7.3" rx="2.2" stroke="currentColor" stroke-width="1.42"/>
                <path d="M3.3 7.8C3.3 10.4 5.4 12.5 8 12.5C10.6 12.5 12.7 10.4 12.7 7.8M8 12.5V14.4" stroke="currentColor" stroke-width="1.42" stroke-linecap="round"/>
              </svg>
            </button>

            <button class="cm-send" type="button" title="Отправить">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d="M12.5 4.5V8.5C12.5 9.6 11.6 10.5 10.5 10.5H3.5M3.5 10.5L6.5 7.5M3.5 10.5L6.5 13.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </footer>
    </div>

    <aside class="cm-rail">
      <div class="cm-rail-space">
        <div class="cm-rail-group cm-rail-group--outline">
          <div class="cm-rail-title">
            <span class="cm-rail-title-text">
              <svg class="cm-rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M16 19H3"/>
                <path d="M16 12H3"/>
                <path d="M21 5h.01"/>
                <path d="M21 12h.01"/>
                <path d="M21 19h.01"/>
                <path d="M16 5H3"/>
              </svg>
              <span>Темы</span>
            </span>
            <span class="cm-rail-count" data-count="outline"></span>
          </div>

          <div class="cm-rail-list cm-rail-list--tree" data-rail="outline"></div>

          <button class="cm-rail-more" type="button" tabindex="-1" aria-label="Показать ещё">
            <span>ещё <span class="cm-rail-more-n"></span></span>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>

        <div class="cm-rail-resizer" role="separator" aria-label="Размер блоков навигации" aria-orientation="horizontal" aria-valuenow="60" tabindex="-1" title="Тянуть — изменить размер • Двойной клик — сбросить"></div>
        <div class="cm-rail-default-tick"></div>

        <div class="cm-rail-group cm-rail-group--chat">
          <div class="cm-rail-title">
            <span class="cm-rail-title-text">
              <svg class="cm-rail-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 7v5l4 2"/>
                <path d="M3 3v5h5"/>
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              </svg>
              <span>Чат</span>
            </span>
            <span class="cm-rail-count" data-count="chat"></span>
          </div>

          <div class="cm-rail-list cm-rail-list--log" data-rail="chat"></div>

          <button class="cm-rail-more" type="button" tabindex="-1" aria-label="Показать ещё">
            <span>ещё <span class="cm-rail-more-n"></span></span>
            <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
              <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </aside>
  </div>
`;