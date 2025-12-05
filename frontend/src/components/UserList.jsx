import UserCard from './UserCard';
import './UserList.css';

function UserList({ users, onEdit, onDelete, isLoading }) {
    if (isLoading) {
        return (
            <div className="user-list-loading">
                <div className="loader"></div>
                <p>Loading users...</p>
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📋</div>
                <h3>No users yet</h3>
                <p>Click "Add User" to create your first user</p>
            </div>
        );
    }

    return (
        <div className="user-grid">
            {users.map((user, index) => (
                <UserCard
                    key={user.id}
                    user={user}
                    index={index}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default UserList;
