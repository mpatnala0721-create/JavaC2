// Auth service
import api from "./api.js";

export async function loginAdmin(email, password) {
  try {
    // TODO: Replace with actual API endpoint when backend is ready
    // const response = await api.post('/admin/login', { email, password });
    // return response.data;
    
    // Mock response for now - remove this when connecting to real API
    return {
      user: { email, name: "Admin" },
      token: "demo-token-123",
    };
  } catch (error) {
    // Handle API errors
    throw error;
  }
}
