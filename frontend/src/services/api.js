import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getSessionId } from '../utils/helpers';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000
});

// Request interceptor - Add session ID to headers
api.interceptors.request.use(
  (config) => {
    const sessionId = getSessionId();
    config.headers['X-Session-Id'] = sessionId;
    
    // Enhanced logging
    console.log('🚀 [API Request]', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
      headers: config.headers,
      data: config.data
    });
    
    return config;
  },
  (error) => {
    console.error('❌ [API Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor - Handle common errors
api.interceptors.response.use(
  (response) => {
    // Store session ID if returned in headers
    const sessionId = response.headers['x-session-id'];
    if (sessionId) {
      localStorage.setItem('naksh_session_id', sessionId);
    }
    
    // Enhanced logging
    console.log('✅ [API Response]', {
      status: response.status,
      url: response.config.url,
      data: response.data
    });
    
    return response;
  },
  (error) => {
    // Enhanced error logging
    console.error('❌ [API Response Error]', {
      message: error.message,
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      fullURL: error.config ? `${error.config.baseURL}${error.config.url}` : 'N/A',
      status: error.response?.status,
      statusText: error.response?.statusText,
      responseData: error.response?.data,
      requestData: error.config?.data,
      headers: error.config?.headers
    });
    
    // Handle different error types
    if (error.response) {
      // Server responded with error
      console.error('📛 [Server Error Details]', {
        status: error.response.status,
        data: error.response.data,
        headers: error.response.headers
      });
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('🔌 [Network Error] No response received:', error.request);
      return Promise.reject({
        status: 'error',
        message: 'Network error. Please check your connection.'
      });
    } else {
      // Something else happened
      console.error('⚠️ [Unknown Error]', error.message);
      return Promise.reject({
        status: 'error',
        message: error.message
      });
    }
  }
);

export default api;