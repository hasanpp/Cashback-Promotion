// src/services/api.js
import axios from 'axios';

// Create an axios instance with default configurations
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for API calls
api.interceptors.request.use(
  async (config) => {
    // You can add authentication headers here if needed
    // For example, if using Shopify session tokens
    const sessionToken = localStorage.getItem('shopify_session_token');
    if (sessionToken) {
      config.headers['X-Shopify-Session-Token'] = sessionToken;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for API calls
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    
    // Handle token refresh or specific error codes here
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Implement token refresh logic if needed
      // const refreshedToken = await refreshToken();
      // localStorage.setItem('shopify_session_token', refreshedToken);
      // originalRequest.headers['X-Shopify-Session-Token'] = refreshedToken;
      
      // return api(originalRequest);
    }
    
    return Promise.reject(error);
  }
);

// Utility functions for API operations
export const apiUtils = {
  /**
   * Handles API errors in a consistent way
   * @param {Error} error - The error object
   * @param {string} fallbackMessage - Fallback message if error details aren't available
   * @returns {string} - Formatted error message
   */
  handleError(error, fallbackMessage = 'An error occurred') {
    if (error.response?.data?.message) {
      return error.response.data.message;
    } else if (error.message) {
      return error.message;
    }
    return fallbackMessage;
  },
  
  /**
   * Extracts Shopify GraphQL errors from response
   * @param {Object} response - GraphQL response object
   * @returns {Array|null} - Array of errors or null
   */
  extractGraphQLErrors(response) {
    if (response?.data?.errors || response?.errors) {
      return response.data?.errors || response.errors;
    }
    return null;
  }
};