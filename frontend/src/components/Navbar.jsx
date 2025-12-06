import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                CrudApp
            </div>
            <ul className="navbar-links">
                <li>
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
                        Users
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/chat" className={({ isActive }) => isActive ? 'active' : ''}>
                        Chat
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
