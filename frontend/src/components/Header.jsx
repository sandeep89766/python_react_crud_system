import './Header.css';

function Header({ onAddUser, userCount }) {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-left">
                    <div className="logo">
                        <span className="logo-icon">👤</span>
                        <h1 className="logo-text">User Management</h1>
                    </div>
                    <span className="badge">{userCount} users</span>
                </div>
                <button className="btn btn-primary" onClick={onAddUser}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Add User
                </button>
            </div>
        </header>
    );
}

export default Header;
