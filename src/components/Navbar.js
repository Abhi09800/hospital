import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return null;
    
    switch (user.role) {
      case 'patient':
        return <Link to="/patient">Dashboard</Link>;
      case 'doctor':
        return <Link to="/doctor">Dashboard</Link>;
      case 'admin':
        return <Link to="/admin">Dashboard</Link>;
      default:
        return null;
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>Hospital Booking System</h2>
      </div>
      <div className="nav-links">
        {user ? (
          <>
            {getDashboardLink()}
            <span>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;