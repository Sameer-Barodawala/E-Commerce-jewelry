export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  CART: '/cart'
};

// Currency
export const CURRENCY = {
  SYMBOL: '₹',
  CODE: 'INR',
  NAME: 'Indian Rupee'
};

// Storage Keys
export const STORAGE_KEYS = {
  SESSION_ID: 'naksh_session_id',
  CART: 'naksh_cart'
};

// Product Categories
export const CATEGORIES = {
  ALL: 'All',
  RINGS: 'Rings',
  NECKLACES: 'Necklaces',
  EARRINGS: 'Earrings',
  BRACELETS: 'Bracelets'
};

// Valentine's Messages
export const VALENTINE_MESSAGES = [
  "Express your love with timeless elegance",
  "Sparkle together this Valentine's",
  "Jewelry that captures hearts",
  "Make this Valentine's unforgettable"
];

// Toast/Alert Types
export const ALERT_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning'
};

export default {
  API_BASE_URL,
  API_ENDPOINTS,
  CURRENCY,
  STORAGE_KEYS,
  CATEGORIES,
  VALENTINE_MESSAGES,
  ALERT_TYPES
};
