// Header.tsx - Navigation header component that allows switching between views
// Displays the application logo and navigation buttons for user/admin views

import React from 'react';
import './Header.css';

// Props interface for Header component
interface HeaderProps {
  onViewChange: (view: 'user' | 'admin') => void;  // Callback to change current view
  currentView: 'user' | 'admin';                     // Current active view
}

const Header: React.FC<HeaderProps> = ({ onViewChange, currentView }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🛒 CityKart</h1>
          {/* Application tagline */}
          <span className="tagline">Your Online Shopping Destination</span>
        </div>
        
        {/* Navigation buttons to switch between Shop (user) and Admin views */}
        <nav className="nav-buttons">
          <button
            className={`nav-btn ${currentView === 'user' ? 'active' : ''}`}
            onClick={() => onViewChange('user')}
          >
            🏪 Shop
          </button>
          <button
            className={`nav-btn ${currentView === 'admin' ? 'active' : ''}`}
            onClick={() => onViewChange('admin')}
          >
            ⚙️ Admin
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
