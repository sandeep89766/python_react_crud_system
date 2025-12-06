import { useState } from 'react';
import { chatService } from '../services/chatService';

export const useChat = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const sendMessage = async (userMessage) => {
        if (!userMessage.trim()) return;

        // Add user message to chat
        const newUserMessage = {
            id: Date.now(),
            text: userMessage,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newUserMessage]);
        setLoading(true);
        setError(null);

        try {
            // Get AI response
            const response = await chatService.sendMessage(userMessage);

            // Add AI response to chat
            const aiMessage = {
                id: Date.now() + 1,
                text: response.response,
                sender: 'ai',
                model: response.model,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, aiMessage]);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to get AI response');
            console.error('Chat error:', err);

            // Add error message
            const errorMessage = {
                id: Date.now() + 1,
                text: 'Sorry, I encountered an error. Please try again.',
                sender: 'ai',
                error: true,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    const clearMessages = () => {
        setMessages([]);
        setError(null);
    };

    return {
        messages,
        loading,
        error,
        sendMessage,
        clearMessages
    };
};

export default useChat;
