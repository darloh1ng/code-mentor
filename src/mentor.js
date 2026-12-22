import { setupChat } from './features/chat.js';
import { setupNoteEditor } from './features/noteEditor.js';
import { styles } from './styles/index.js';
import { setupDrawer } from './ui/drawer.js';
import { setupRail } from './ui/rail.js';
import { setupWorkspaceSplitters } from './ui/resizer.js';
import { setupScrollbar } from './ui/scrollbar.js';
import { drawerTemplate } from './ui/template.js';

const trigger = document.createElement('div');
trigger.id = 'cm-trigger';
document.body.appendChild(trigger);

const closeEdge = document.createElement('div');
closeEdge.id = 'cm-close-edge';
document.body.appendChild(closeEdge);

const styleTag = document.createElement('style');
styleTag.textContent = styles;
document.head.appendChild(styleTag);

const drawer = document.createElement('aside');
drawer.id = 'cm-drawer';
drawer.innerHTML = drawerTemplate;
document.body.appendChild(drawer);

const edgeHandle = drawer.querySelector('.cm-edge-handle');
const header = drawer.querySelector('.cm-header');
const workspace = drawer.querySelector('.cm-workspace');
const noteSection = drawer.querySelector('.cm-note');
const resizer = drawer.querySelector('.cm-resizer');
const defaultTick = drawer.querySelector('.cm-default-tick');
const noteContent = drawer.querySelector('.cm-note-content');
const scrollTopBtn = drawer.querySelector('.cm-scroll-top');
const copyBtn = drawer.querySelector('.cm-copy-btn');
const body = drawer.querySelector('.cm-body');
const composer = drawer.querySelector('.cm-composer');
const attachmentsBox = drawer.querySelector('.cm-attachments');
const fileInput = drawer.querySelector('.cm-file-input');
const attachBtn = drawer.querySelector('.cm-attach-btn');
const attachMenu = drawer.querySelector('.cm-attach-menu');
const addFileBtn = drawer.querySelector('.cm-add-file');
const micBtn = drawer.querySelector('.cm-mic-btn');
const input = drawer.querySelector('.cm-input');
const sendBtn = drawer.querySelector('.cm-send');
const railEl = drawer.querySelector('.cm-rail');
const railSpace = drawer.querySelector('.cm-rail-space');
const railResizer = drawer.querySelector('.cm-rail-resizer');
const railDefaultTick = drawer.querySelector('.cm-rail-default-tick');
const outlineList = drawer.querySelector('[data-rail="outline"]');
const chatList = drawer.querySelector('[data-rail="chat"]');
const outlineCount = drawer.querySelector('[data-count="outline"]');
const chatCount = drawer.querySelector('[data-count="chat"]');

let noteEditor = null;
let chat = null;

const rail = setupRail({
  outlineList,
  chatList,
  outlineCount,
  chatCount,
  onSelectOutline: (_item, index) => noteEditor?.scrollToHeading(index),
  onSelectChat: (item) => chat?.scrollToMessage(item.target),
});

noteEditor = setupNoteEditor({
  noteContent,
  scrollTopBtn,
  copyBtn,
  onHeadingsChange: (headings) => rail.setOutline(headings),
  onActiveHeadingChange: (index) => rail.setActiveOutline(index),
  onUserScroll: () => rail.unlockSpy(),
});

chat = setupChat({
  body,
  composer,
  attachmentsBox,
  fileInput,
  attachBtn,
  attachMenu,
  addFileBtn,
  micBtn,
  input,
  sendBtn,
  onAddChatItem: (item) => rail.addChatItem(item),
});

setupScrollbar(noteEditor.getScrollElement(), () => rail.unlockSpy());
setupScrollbar(body);

setupWorkspaceSplitters({
  workspace,
  noteSection,
  resizer,
  defaultTick,
  body,
  railSpace,
  railResizer,
  railDefaultTick,
});

setupDrawer({
  drawer,
  trigger,
  closeEdge,
  edgeHandle,
  header,
  rail: railEl,
  railResizer,
  onClose: () => chat.closeAttachMenu(),
  onEscapeOverlay: () => {
    if (!chat.isAttachMenuOpen()) return false;

    chat.closeAttachMenu(true);
    return true;
  },
});