// src/utils/formatters.js

/**
 * Formats currency amount based on locale and currency code
 * @param {number} amount - Amount to format
 * @param {string} currencyCode - Currency code (default: USD)
 * @param {string} locale - Locale for formatting (default: en-US)
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount, currencyCode = 'USD', locale = 'en-US') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

/**
 * Formats a percentage value
 * @param {number} value - Percentage value (e.g., 0.1 for 10%)
 * @param {boolean} includeSymbol - Whether to include % symbol
 * @returns {string} - Formatted percentage
 */
export const formatPercentage = (value, includeSymbol = true) => {
  const percentage = value * 100;
  return `${percentage.toFixed(2)}${includeSymbol ? '%' : ''}`;
};

/**
 * Formats a date according to the specified format
 * @param {Date|string} date - Date to format
 * @param {Object} options - Intl.DateTimeFormat options
 * @param {string} locale - Locale for formatting (default: en-US)
 * @returns {string} - Formatted date string
 */
export const formatDate = (date, options = {}, locale = 'en-US') => {
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    ...options,
  };
  
  return new Intl.DateTimeFormat(locale, defaultOptions).format(
    typeof date === 'string' ? new Date(date) : date
  );
};

/**
 * Truncates text to specified length and adds ellipsis if needed
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength - 3)}...`;
};

/**
 * Normalizes cashback rule threshold values
 * @param {number|string} value - Value to normalize
 * @returns {number} - Normalized value
 */
export const normalizeCashbackThreshold = (value) => {
  // Convert to number and ensure positive value
  const numberValue = typeof value === 'string' ? parseFloat(value.replace(/[^\d.-]/g, '')) : value;
  return Math.max(0, numberValue);
};

/**
 * Normalizes cashback percentage values
 * @param {number|string} value - Value to normalize
 * @returns {number} - Normalized value between 0 and 1
 */
export const normalizeCashbackPercentage = (value) => {
  // Convert to number and ensure value is between 0 and 1
  let numberValue = typeof value === 'string' ? parseFloat(value.replace(/[^\d.-]/g, '')) : value;
  
  // If value appears to be in percentage format (e.g., 10 for 10%), convert to decimal
  if (numberValue > 1) {
    numberValue = numberValue / 100;
  }
  
  return Math.max(0, Math.min(1, numberValue));
};