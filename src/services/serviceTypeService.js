// Service Type service - API integration for service types and categories
import api from './api';

/**
 * Get all service types with nested categories
 * @returns {Promise<Array>} Array of service type objects with categories
 */
export const getAllServiceTypes = async () => {
  try {
    const response = await api.get('/api/service-types');
    return response.data;
  } catch (error) {
    console.error('Error fetching service types:', error);
    throw error;
  }
};

/**
 * Get a single service type by ID
 * @param {number} serviceTypeId - Service Type ID
 * @returns {Promise<Object>} Service type object with categories
 */
export const getServiceTypeById = async (serviceTypeId) => {
  try {
    const response = await api.get(`/api/service-types/${serviceTypeId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching service type:', error);
    throw error;
  }
};

/**
 * Create a new service type
 * @param {Object} data - Service type data { name: string }
 * @returns {Promise<Object>} Created service type object
 */
export const createServiceType = async (data) => {
  try {
    const response = await api.post('/api/service-types', data);
    return response.data;
  } catch (error) {
    console.error('Error creating service type:', error);
    throw error;
  }
};

/**
 * Update an existing service type
 * @param {number} serviceTypeId - Service Type ID
 * @param {Object} data - Service type data { name: string }
 * @returns {Promise<Object>} Updated service type object
 */
export const updateServiceType = async (serviceTypeId, data) => {
  try {
    const response = await api.put(`/api/service-types/${serviceTypeId}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating service type:', error);
    throw error;
  }
};

/**
 * Delete a service type
 * @param {number} serviceTypeId - Service Type ID
 * @returns {Promise<Object>} Success response
 */
export const deleteServiceType = async (serviceTypeId) => {
  try {
    const response = await api.delete(`/api/service-types/${serviceTypeId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting service type:', error);
    throw error;
  }
};

// ========== Category Methods ==========

/**
 * Get all categories for a service type
 * @param {number} serviceTypeId - Service Type ID
 * @returns {Promise<Array>} Array of category objects
 */
export const getCategoriesByServiceType = async (serviceTypeId) => {
  try {
    const response = await api.get(`/api/service-types/${serviceTypeId}/categories`);
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

/**
 * Create a new category for a service type
 * @param {number} serviceTypeId - Service Type ID
 * @param {Object} data - Category data { name: string }
 * @returns {Promise<Object>} Created category object
 */
export const createCategory = async (serviceTypeId, data) => {
  try {
    const response = await api.post(`/api/service-types/${serviceTypeId}/categories`, data);
    return response.data;
  } catch (error) {
    console.error('Error creating category:', error);
    throw error;
  }
};

/**
 * Update an existing category
 * @param {number} serviceTypeId - Service Type ID
 * @param {number} categoryId - Category ID
 * @param {Object} data - Category data { name: string }
 * @returns {Promise<Object>} Updated category object
 */
export const updateCategory = async (serviceTypeId, categoryId, data) => {
  try {
    const response = await api.put(`/api/service-types/${serviceTypeId}/categories/${categoryId}`, data);
    return response.data;
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
};

/**
 * Delete a category
 * @param {number} serviceTypeId - Service Type ID
 * @param {number} categoryId - Category ID
 * @returns {Promise<Object>} Success response
 */
export const deleteCategory = async (serviceTypeId, categoryId) => {
  try {
    const response = await api.delete(`/api/service-types/${serviceTypeId}/categories/${categoryId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
};

