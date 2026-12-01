// src/services/cashback.js
import { api } from './api';

/**
 * Service to handle cashback operations
 */
export const cashbackService = {
  /**
   * Fetches all cashback rules from the API
   * @returns {Promise<Array>} - List of cashback rules
   */
  async getCashbackRules() {
    try {
      const response = await api.get('/api/cashback/rules');
      return response.data;
    } catch (error) {
      console.error('Error fetching cashback rules:', error);
      throw error;
    }
  },

  /**
   * Creates a new cashback rule
   * @param {Object} rule - The cashback rule data
   * @returns {Promise<Object>} - The created cashback rule
   */
  async createCashbackRule(rule) {
    try {
      const response = await api.post('/api/cashback/rules', rule);
      return response.data;
    } catch (error) {
      console.error('Error creating cashback rule:', error);
      throw error;
    }
  },

  /**
   * Updates an existing cashback rule
   * @param {string} id - The ID of the rule to update
   * @param {Object} rule - The updated cashback rule data
   * @returns {Promise<Object>} - The updated cashback rule
   */
  async updateCashbackRule(id, rule) {
    try {
      const response = await api.put(`/api/cashback/rules/${id}`, rule);
      return response.data;
    } catch (error) {
      console.error('Error updating cashback rule:', error);
      throw error;
    }
  },

  /**
   * Deletes a cashback rule
   * @param {string} id - The ID of the rule to delete
   * @returns {Promise<Object>} - Response data
   */
  async deleteCashbackRule(id) {
    try {
      const response = await api.delete(`/api/cashback/rules/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting cashback rule:', error);
      throw error;
    }
  },

  /**
   * Fetches cashback analytics data
   * @returns {Promise<Object>} - Cashback analytics data
   */
  async getCashbackAnalytics() {
    try {
      const response = await api.get('/api/cashback/analytics');
      return response.data;
    } catch (error) {
      console.error('Error fetching cashback analytics:', error);
      throw error;
    }
  },

  /**
   * Calculates cashback amount based on order value and active rules
   * @param {number} orderValue - The total order value
   * @returns {Promise<Object>} - Cashback calculation result
   */
  async calculateCashback(orderValue) {
    try {
      const response = await api.post('/api/cashback/calculate', { orderValue });
      return response.data;
    } catch (error) {
      console.error('Error calculating cashback:', error);
      throw error;
    }
  },

  /**
   * Toggles a cashback rule's active status
   * @param {string} id - The ID of the rule to toggle
   * @param {boolean} isActive - Whether the rule should be active
   * @returns {Promise<Object>} - The updated cashback rule
   */
  async toggleCashbackRule(id, isActive) {
    try {
      const response = await api.patch(`/api/cashback/rules/${id}/toggle`, { isActive });
      return response.data;
    } catch (error) {
      console.error('Error toggling cashback rule:', error);
      throw error;
    }
  }
};