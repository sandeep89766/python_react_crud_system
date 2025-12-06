import React, { useState } from 'react';
import Modal from './components/common/Modal';
import Header from './components/common/Header';
import UserForm from './components/users/UserForm';
import UserList from './components/users/UserList';
import ChatBox from './components/chat/ChatBox';
import { useUsers } from './hooks/useUsers';
import './App.css';

function App() {
    const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const handleAddUser = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const handleEditUser = (user) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (userData) => {
        try {
            if (editingUser) {
                await updateUser(editingUser.id, userData);
            } else {
                await createUser(userData);
            }
            setIsModalOpen(false);
            setEditingUser(null);
        } catch (error) {
            console.error('Error saving user:', error);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (confirm('Are you sure you want to delete this user?')) {
            try {
                await deleteUser(userId);
            } catch (error) {
                console.error('Error deleting user:', error);
            }
        }
    };

    return (
        <div className="app">
            <Header onAddUser={handleAddUser} userCount={users.length} />

            <main className="main-content">
                {error && (
                    <div className="error-banner">
                        <span>⚠️ {error}</span>
                    </div>
                )}

                {loading && users.length === 0 ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Loading users...</p>
                    </div>
                ) : (
                    <UserList
                        users={users}
                        onEdit={handleEditUser}
                        onDelete={handleDeleteUser}
                    />
                )}
            </main>

            {isModalOpen && (
                <Modal
                    title={editingUser ? 'Edit User' : 'Add New User'}
                    onClose={() => {
                        setIsModalOpen(false);
                        setEditingUser(null);
                    }}
                >
                    <UserForm
                        user={editingUser}
                        onSubmit={handleFormSubmit}
                        onCancel={() => {
                            setIsModalOpen(false);
                            setEditingUser(null);
                        }}
                        isLoading={loading}
                    />
                </Modal>
            )}

            {/* AI Chatbox */}
            <ChatBox />
        </div>
    );
}

export default App;
