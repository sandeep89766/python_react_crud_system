import api from './api';

export const userService = {
    /**
     * Get all users
     */
    getAllUsers: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    /**
     * Get user by ID
     */
    getUserById: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    /**
     * Create a new user
     */
    createUser: async (userData) => {
        const response = await api.post('/users', userData);
        return response.data;
    },

    /**
     * Update user
     */
    updateUser: async (id, userData) => {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    },

    /**
     * Delete user
     */
    deleteUser: async (id) => {
        await api.delete(`/users/${id}`);
    },
};

export default userService;
