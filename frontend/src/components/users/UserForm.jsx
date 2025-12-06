import { useState, useEffect } from 'react';
import './UserForm.css';

function UserForm({ user, onSubmit, onCancel, isLoading }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                age: user.age || '',
            });
        }
    }, [user]);

    const validate = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        if (formData.age && (isNaN(formData.age) || formData.age < 0 || formData.age > 150)) {
            newErrors.age = 'Age must be between 0 and 150';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            const submitData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                age: formData.age ? parseInt(formData.age, 10) : null,
            };
            onSubmit(submitData);
        }
    };

    return (
        <form className="user-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label className="form-label" htmlFor="name">Name *</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    disabled={isLoading}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="email">Email *</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    disabled={isLoading}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
                <label className="form-label" htmlFor="age">Age</label>
                <input
                    type="number"
                    id="age"
                    name="age"
                    className={`form-input ${errors.age ? 'form-input-error' : ''}`}
                    value={formData.age}
                    onChange={handleChange}
                    placeholder="Enter age (optional)"
                    min="0"
                    max="150"
                    disabled={isLoading}
                />
                {errors.age && <span className="form-error">{errors.age}</span>}
            </div>

            <div className="form-actions">
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancel}
                    disabled={isLoading}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="btn-spinner"></span>
                            Saving...
                        </>
                    ) : (
                        user ? 'Update User' : 'Create User'
                    )}
                </button>
            </div>
        </form>
    );
}

export default UserForm;
