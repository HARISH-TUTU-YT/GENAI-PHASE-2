/**
 * main.js — StudyBot Application Controller
 * Handles UI, chat sessions, and wires everything together.
 */

import './style.css';
import {
  loadChats, saveChats, loadActiveChatId, saveActiveChatId,
  loadTheme, saveTheme, createChatSession, generateId
} from './utils/storage.js';
import { getBotResponse } from './chat/chatEngine.js';

// ===== STATE =====
let chats = {};        // { [id]: ChatSession }
let activeChatId = null;
let isTyping = false;

// ===== DOM REFS =====
const sidebar         = document.getElementById('sidebar');
const sidebarOverlay  = document.getElementById('sidebar-overlay');
const btnNewChat      = document.getElementById('btn-new-chat');
const chatList        = document.getElementById('chat-list');
const welcomeScreen   = document.getElementById('welcome-screen');
const msgContainer    = document.getElementById('messages-container');
const chatWindow      = document.getElementById('chat-window');
const typingIndicator = document.getElementById('typing-indicator');
const userInput       = document.getElementById('user-input');
const btnSend         = document.getElementById('btn-send');
const themeToggle     = document.getElementById('theme-toggle');
const topbarTitle     = document.getElementById('topbar-title');
const btnClearChat    = document.getElementById('btn-clear-chat');
const btnHamburger    = document.getElementById('btn-hamburger');

// ===== INIT =====

function init() {
  // Load theme
  const theme = loadTheme();
  applyTheme(theme);
  themeToggle.checked = theme === 'light';

  // Load chats
  chats = loadChats();
  activeChatId = loadActiveChatId();

  // Validate active chat exists
  if (activeChatId && !chats[activeChatId]) {
    activeChatId = null;
  }

  // If no chats at all, create the first one
  if (Object.keys(chats).length === 0) {
    createNewChat();
  } else {
    // Pick last active or most recent
    if (!activeChatId) {
      activeChatId = Object.values(chats)
        .sort((a, b) => b.updatedAt - a.updatedAt)[0].id;
    }
    renderChatList();
    renderMessages();
  }

  // Wire up topic chips on welcome screen
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.dataset.query;
      if (query) {
        userInput.value = query;
        handleSend();
      }
    });
  });
}

// ===== THEME =====

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

themeToggle.addEventListener('change', () => {
  const theme = themeToggle.checked ? 'light' : 'dark';
  applyTheme(theme);
  saveTheme(theme);
});

// ===== SIDEBAR TOGGLE (mobile) =====

btnHamburger.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('visible');
});

sidebarOverlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('visible');
});

// ===== NEW CHAT =====

function createNewChat() {
  const id = generateId();
  const session = createChatSession(id, 'New Chat');
  chats[id] = session;
  setActiveChat(id);
  saveChats(chats);
  renderChatList();
  renderMessages();
}

btnNewChat.addEventListener('click', () => {
  createNewChat();
  // Close sidebar on mobile
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('visible');
});

// ===== SET ACTIVE CHAT =====

function setActiveChat(id) {
  activeChatId = id;
  saveActiveChatId(id);
  topbarTitle.textContent = chats[id]?.title || 'StudyBot';
}

// ===== RENDER CHAT LIST =====

function renderChatList() {
  chatList.innerHTML = '';
  const sorted = Object.values(chats).sort((a, b) => b.updatedAt - a.updatedAt);

  if (sorted.length === 0) {
    chatList.innerHTML = '<div style="padding: 8px 10px; font-size: 0.78rem; color: var(--text-muted);">No chats yet.</div>';
    return;
  }

  sorted.forEach(session => {
    const item = document.createElement('div');
    item.className = `chat-item${session.id === activeChatId ? ' active' : ''}`;
    item.dataset.id = session.id;

    item.innerHTML = `
      <span class="chat-item-icon">💬</span>
      <span class="chat-item-title">${escapeHtml(session.title)}</span>
      <button class="chat-item-delete" title="Delete chat" aria-label="Delete chat">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    `;

    // Select chat
    item.addEventListener('click', (e) => {
      if (e.target.closest('.chat-item-delete')) return;
      setActiveChat(session.id);
      renderChatList();
      renderMessages();
      // Close sidebar on mobile
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('visible');
    });

    // Delete chat
    item.querySelector('.chat-item-delete').addEventListener('click', (e) => {
      e.stopPropagation();
      deleteChat(session.id);
    });

    chatList.appendChild(item);
  });
}

// ===== DELETE CHAT =====

function deleteChat(id) {
  delete chats[id];
  saveChats(chats);

  if (Object.keys(chats).length === 0) {
    createNewChat();
  } else {
    if (activeChatId === id) {
      activeChatId = Object.values(chats).sort((a, b) => b.updatedAt - a.updatedAt)[0].id;
      saveActiveChatId(activeChatId);
    }
    renderChatList();
    renderMessages();
  }
}

// ===== CLEAR CHAT =====

btnClearChat.addEventListener('click', () => {
  if (!activeChatId || !chats[activeChatId]) return;
  if (!confirm('Clear all messages in this chat?')) return;
  chats[activeChatId].messages = [];
  chats[activeChatId].context = { lastIntent: null, lastTopic: null, awaitingExample: false };
  chats[activeChatId].title = 'New Chat';
  chats[activeChatId].updatedAt = Date.now();
  saveChats(chats);
  renderChatList();
  renderMessages();
});

// ===== RENDER MESSAGES =====

function renderMessages() {
  const session = chats[activeChatId];
  if (!session) return;

  topbarTitle.textContent = session.title || 'StudyBot';
  msgContainer.innerHTML = '';

  if (session.messages.length === 0) {
    welcomeScreen.classList.remove('hidden');
    msgContainer.classList.add('hidden');
  } else {
    welcomeScreen.classList.add('hidden');
    msgContainer.classList.remove('hidden');
    session.messages.forEach(msg => {
      appendMessageDOM(msg.role, msg.content, msg.timestamp, false);
    });
    scrollToBottom();
  }
}

// ===== APPEND MESSAGE TO DOM =====

/**
 * @param {'user'|'bot'} role
 * @param {string} content - HTML string for bot, plain text for user
 * @param {number} timestamp
 * @param {boolean} animate - use typewriter effect
 */
function appendMessageDOM(role, content, timestamp, animate = true) {
  const row = document.createElement('div');
  row.className = `message-row ${role}`;

  const time = formatTime(timestamp);

  if (role === 'user') {
    row.innerHTML = `
      <div class="message-avatar">U</div>
      <div class="message-content">
        <div class="bubble">${escapeHtml(content)}</div>
        <span class="message-time">${time}</span>
      </div>
    `;
    msgContainer.appendChild(row);
  } else {
    // Bot message
    const bubbleId = `bubble_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    row.innerHTML = `
      <div class="message-avatar">🤖</div>
      <div class="message-content">
        <div class="bubble" id="${bubbleId}"></div>
        <span class="message-time">${time}</span>
      </div>
    `;
    msgContainer.appendChild(row);

    const bubbleEl = document.getElementById(bubbleId);
    if (animate) {
      typewriterEffect(bubbleEl, content);
    } else {
      bubbleEl.innerHTML = content;
    }
  }
}

// ===== TYPEWRITER EFFECT =====

function typewriterEffect(element, html) {
  // Strip HTML tags for character-by-character, then replace as plain text + cursor
  // For rich HTML, we do a fade-in animation approach for complex html
  // We use a simpler fade reveal for HTML content
  element.style.opacity = '0';
  element.innerHTML = html;

  let opacity = 0;
  const intervalId = setInterval(() => {
    opacity += 0.08;
    element.style.opacity = Math.min(opacity, 1).toString();
    if (opacity >= 1) clearInterval(intervalId);
  }, 30);

  scrollToBottom();
}

// ===== HANDLE SEND =====

async function handleSend() {
  const rawInput = userInput.value.trim();
  if (!rawInput || isTyping) return;

  const session = chats[activeChatId];
  if (!session) return;

  // Hide welcome screen
  welcomeScreen.classList.add('hidden');
  msgContainer.classList.remove('hidden');

  // Capture history before adding current message
  const historyForApi = [...session.messages];

  // Add user message
  const userMsg = { role: 'user', content: rawInput, timestamp: Date.now() };
  session.messages.push(userMsg);
  appendMessageDOM('user', rawInput, userMsg.timestamp);

  // Clear input
  userInput.value = '';
  autoResizeTextarea();

  // Scroll
  scrollToBottom();

  // Show typing indicator
  showTyping();

  // Get response (now async with Gemini API fallback)
  try {
    const { html, newContext, title } = await getBotResponse(rawInput, session.context || {}, historyForApi);

    // Update context
    session.context = newContext;

    // Update chat title from first meaningful query
    if (session.title === 'New Chat' && title) {
      session.title = title.length > 35 ? title.slice(0, 35) + '…' : title;
    }

    // Store bot message
    const botMsg = { role: 'bot', content: html, timestamp: Date.now() };
    session.messages.push(botMsg);
    session.updatedAt = Date.now();

    // Update storage
    saveChats(chats);

    // Hide typing
    hideTyping();

    // Render bot message
    appendMessageDOM('bot', html, botMsg.timestamp, true);
    scrollToBottom();

    // Update sidebar title
    renderChatList();
    topbarTitle.textContent = session.title;
  } catch (error) {
    console.error("Error getting bot response:", error);
    hideTyping();
    appendMessageDOM('bot', `<p>Sorry, an unexpected error occurred. Please try again.</p>`, Date.now(), false);
    scrollToBottom();
  }
}

// ===== TYPING INDICATOR =====

function showTyping() {
  isTyping = true;
  btnSend.disabled = true;
  typingIndicator.classList.add('visible');
  scrollToBottom();
}

function hideTyping() {
  isTyping = false;
  btnSend.disabled = false;
  typingIndicator.classList.remove('visible');
}

// ===== INPUT EVENTS =====

userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
});

userInput.addEventListener('input', autoResizeTextarea);

btnSend.addEventListener('click', handleSend);

function autoResizeTextarea() {
  userInput.style.height = 'auto';
  userInput.style.height = Math.min(userInput.scrollHeight, 180) + 'px';
}

// ===== SCROLL TO BOTTOM =====

function scrollToBottom() {
  requestAnimationFrame(() => {
    chatWindow.scrollTop = chatWindow.scrollHeight;
  });
}

// ===== HELPERS =====

function formatTime(timestamp) {
  const d = new Date(timestamp);
  const h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${m} ${ampm}`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ===== START =====
init();
