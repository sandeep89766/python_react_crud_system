import React from 'react';
import PropTypes from 'prop-types';
import './ChatMessage.css';

const ChatMessage = ({ message }) => {
    const { text, sender, timestamp, error } = message;
    const isUser = sender === 'user';

    return (
        <div className={`chat-message ${isUser ? 'user-message' : 'ai-message'} ${error ? 'error-message' : ''}`}>
            <div className="message-content">
                <div className="message-text">{text}</div>
                {timestamp && (
                    <div className="message-timestamp">
                        {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                )}
            </div>
        </div>
    );
};

ChatMessage.propTypes = {
    message: PropTypes.shape({
        text: PropTypes.string.isRequired,
        sender: PropTypes.oneOf(['user', 'ai']).isRequired,
        timestamp: PropTypes.instanceOf(Date),
        error: PropTypes.bool,
    }).isRequired,
};

export default ChatMessage;
