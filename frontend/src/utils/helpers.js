import { CURRENCY, STORAGE_KEYS } from './constants';

/**
 * Format price with Indian Rupee symbol
 * @param {number} price - Price in rupees
 * @returns {string} Formatted price string
 */
export const formatPrice = (price) => {
  if (typeof price !== 'number') return `${CURRENCY.SYMBOL}0`;
  
  // Format with Indian number system (commas)
  return `${CURRENCY.SYMBOL}${price.toLocaleString('en-IN')}`;
};

/**
 * Get session ID from localStorage or generate new one
 * @returns {string} Session ID
 */
export const getSessionId = () => {
  let sessionId = localStorage.getItem(STORAGE_KEYS.SESSION_ID);
  
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem(STORAGE_KEYS.SESSION_ID, sessionId);
  }
  
  return sessionId;
};

/**
 * Calculate total cart amount
 * @param {Array} items - Cart items
 * @returns {number} Total amount
 */
export const calculateCartTotal = (items) => {
  if (!Array.isArray(items)) return 0;
  
  return items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
};

/**
 * Calculate total items in cart
 * @param {Array} items - Cart items
 * @returns {number} Total item count
 */
export const calculateCartCount = (items) => {
  if (!Array.isArray(items)) return 0;
  
  return items.reduce((count, item) => {
    return count + item.quantity;
  }, 0);
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, delay = 300) => {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
};

/**
 * Check if object is empty
 * @param {Object} obj - Object to check
 * @returns {boolean} True if empty
 */
export const isEmptyObject = (obj) => {
  return Object.keys(obj).length === 0;
};

/**
 * Generate random Valentine's message
 * @param {Array} messages - Array of messages
 * @returns {string} Random message
 */
export const getRandomMessage = (messages) => {
  return messages[Math.floor(Math.random() * messages.length)];
};

export default {
  formatPrice,
  getSessionId,
  calculateCartTotal,
  calculateCartCount,
  truncateText,
  debounce,
  isEmptyObject,
  getRandomMessage
};