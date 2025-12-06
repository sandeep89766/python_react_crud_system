export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5002/api';

export const ROUTES = {
    HOME: '/',
    USERS: '/users',
};

export const MESSAGES = {
    SUCCESS: {
        USER_CREATED: 'User created successfully!',
        USER_UPDATED: 'User updated successfully!',
        USER_DELETED: 'User deleted successfully!',
    },
    ERROR: {
        GENERIC: 'Something went wrong. Please try again.',
        NETWORK: 'Network error. Please check your connection.',
    },
};
