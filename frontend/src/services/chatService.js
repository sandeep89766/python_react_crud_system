import api from './api';

export const chatService = {
    /**
     * Send a message to the AI chatbot
     */
    sendMessage: async (message, context = null) => {
        const response = await api.post('/chat', {
            message,
            context
        });
        return response.data;
    },

    /**
     * Check AI service health
     */
    checkHealth: async () => {
        const response = await api.get('/health');
        return response.data;
    },
};

export default chatService;
