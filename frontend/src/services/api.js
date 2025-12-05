import axios from 'axios';

// Use relative URL - nginx will proxy to backend
const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Health check
export const checkHealth = async () => {
    const response = await api.get('/health');
    return response.data;
};

// Get all users
export const getUsers = async () => {
    const response = await api.get('/users');
    return response.data;
};

// Get single user
export const getUser = async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
};

// Create new user
export const createUser = async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
};

// Update user
export const updateUser = async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
};

// Delete user
export const deleteUser = async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
};

export default api;
