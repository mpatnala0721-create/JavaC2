// Service service - API integration for services
import api from './api';

/**
 * Get all services
 * @returns {Promise<Array>} Array of service objects
 */
export const getAllServices = async () => {
  try {
    const response = await api.get('/api/services');
    return response.data;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

/**
 * Get a single service by ID
 * @param {number} serviceId - Service ID
 * @returns {Promise<Object>} Service object
 */
export const getServiceById = async (serviceId) => {
  try {
    const response = await api.get(`/api/services/${serviceId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching service:', error);
    throw error;
  }
};

/**
 * Create a new service
 * @param {FormData} formData - FormData object containing service fields
 * @returns {Promise<Object>} Created service object
 */
export const createService = async (formData) => {
  try {
    const response = await api.post('/api/services', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating service:', error);
    throw error;
  }
};

/**
 * Update an existing service
 * @param {number} serviceId - Service ID
 * @param {FormData|Object} data - Service data (FormData if image included, otherwise Object)
 * @returns {Promise<Object>} Updated service object
 */
export const updateService = async (serviceId, data) => {
  try {
    const headers = data instanceof FormData 
      ? { 'Content-Type': 'multipart/form-data' }
      : { 'Content-Type': 'application/json' };
    
    const response = await api.put(`/api/services/${serviceId}`, data, { headers });
    return response.data;
  } catch (error) {
    console.error('Error updating service:', error);
    throw error;
  }
};

/**
 * Delete a service
 * @param {number} serviceId - Service ID
 * @returns {Promise<Object>} Success response
 */
export const deleteService = async (serviceId) => {
  try {
    const response = await api.delete(`/api/services/${serviceId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting service:', error);
    throw error;
  }
};
