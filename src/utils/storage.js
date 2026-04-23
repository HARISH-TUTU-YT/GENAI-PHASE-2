/**
 * utils/storage.js
 * LocalStorage helpers for chat sessions.
 */

const CHATS_KEY = 'studybot_chats';
const ACTIVE_CHAT_KEY = 'studybot_active_chat';
const THEME_KEY = 'studybot_theme';

// ===== CHAT SESSIONS =====

/** @returns {Object.<string, ChatSession>} */
export function loadChats() {
  try {
    const raw = localStorage.getItem(CHATS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** @param {Object.<string, ChatSession>} chats */
export function saveChats(chats) {
  try {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  } catch (e) {
    console.warn('localStorage save failed:', e);
  }
}

/** @returns {string|null} */
export function loadActiveChatId() {
  return localStorage.getItem(ACTIVE_CHAT_KEY);
}

/** @param {string} id */
export function saveActiveChatId(id) {
  localStorage.setItem(ACTIVE_CHAT_KEY, id);
}

/** @param {string} id */
export function removeActiveChatId() {
  localStorage.removeItem(ACTIVE_CHAT_KEY);
}

// ===== THEME =====

/** @returns {'dark'|'light'} */
export function loadTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

/** @param {'dark'|'light'} theme */
export function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

// ===== CHAT HELPERS =====

/**
 * Create a new empty chat session object.
 * @param {string} id
 * @param {string} title
 * @returns {ChatSession}
 */
export function createChatSession(id, title = 'New Chat') {
  return {
    id,
    title,
    messages: [],
    context: { lastIntent: null, lastTopic: null, awaitingExample: false },
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

/**
 * Generate a unique chat ID.
 * @returns {string}
 */
export function generateId() {
  return `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
