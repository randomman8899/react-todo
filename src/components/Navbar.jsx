import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <NavLink to="/" className="nav-brand">
          Task<span>Sphere</span>
        </NavLink>

        <ul className="nav-links">
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              Home
            </NavLink>
          </li>
          
          {currentUser && (
            <li>
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
              >
                Dashboard
              </NavLink>
            </li>
          )}
        </ul>

        <div className="nav-user">
          {currentUser ? (
            <>
              <span className="user-name">👤 {currentUser.fullName}</span>
              <button onClick={handleLogout} className="btn btn-danger btn-sm">
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn-secondary">
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-primary">
                Register
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
