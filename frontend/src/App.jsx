import { useState, useEffect } from 'react';
import Header from './components/Header';
import UserList from './components/UserList';
import Modal from './components/Modal';
import UserForm from './components/UserForm';
import { getUsers, createUser, updateUser, deleteUser } from './services/api';
import './App.css';

function App() {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [toast, setToast] = useState(null);

    // Fetch users on mount
    useEffect(() => {
        fetchUsers();
    }, []);

    // Auto-hide toast
    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 3000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    const fetchUsers = async () => {
        try {
            setIsLoading(true);
            const response = await getUsers();
            setUsers(response.data || []);
        } catch (error) {
            showToast('Failed to load users', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const handleAddUser = () => {
        setEditingUser(null);
        setIsModalOpen(true);
    };

    const handleEditUser = (user) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (user) => {
        setDeleteConfirm(user);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSubmit = async (formData) => {
        try {
            setIsSubmitting(true);

            if (editingUser) {
                await updateUser(editingUser.id, formData);
                showToast('User updated successfully');
            } else {
                await createUser(formData);
                showToast('User created successfully');
            }

            handleCloseModal();
            fetchUsers();
        } catch (error) {
            const message = error.response?.data?.message || 'An error occurred';
            showToast(message, 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleConfirmDelete = async () => {
        if (!deleteConfirm) return;

        try {
            await deleteUser(deleteConfirm.id);
            showToast('User deleted successfully');
            setDeleteConfirm(null);
            fetchUsers();
        } catch (error) {
            showToast('Failed to delete user', 'error');
        }
    };

    return (
        <div className="app">
            <Header onAddUser={handleAddUser} userCount={users.length} />

            <main className="main-content">
                <div className="container">
                    <UserList
                        users={users}
                        isLoading={isLoading}
                        onEdit={handleEditUser}
                        onDelete={handleDeleteClick}
                    />
                </div>
            </main>

            {/* Create/Edit Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingUser ? 'Edit User' : 'Add New User'}
            >
                <UserForm
                    user={editingUser}
                    onSubmit={handleSubmit}
                    onCancel={handleCloseModal}
                    isLoading={isSubmitting}
                />
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal
                isOpen={!!deleteConfirm}
                onClose={() => setDeleteConfirm(null)}
                title="Delete User"
            >
                <div className="delete-confirm">
                    <p>Are you sure you want to delete <strong>{deleteConfirm?.name}</strong>?</p>
                    <p className="delete-warning">This action cannot be undone.</p>
                    <div className="delete-actions">
                        <button className="btn btn-secondary" onClick={() => setDeleteConfirm(null)}>
                            Cancel
                        </button>
                        <button className="btn btn-danger" onClick={handleConfirmDelete}>
                            Delete
                        </button>
                    </div>
                </div>
            </Modal>

            {/* Toast Notification */}
            {toast && (
                <div className={`toast toast-${toast.type}`}>
                    {toast.message}
                </div>
            )}
        </div>
    );
}

export default App;
