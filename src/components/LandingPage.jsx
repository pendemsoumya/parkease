import React from 'react';

const LandingPage = ({ onRoleSelect }) => {
  return (
    <div className="landing-page">
      <div className="landing-header">
        <div className="logo">
          <h1>🚗 ParkEase</h1>
          <p>Smart Parking Solution</p>
        </div>
      </div>
      
      <div className="landing-content">
        <div className="hero-section">
          <h2>Find & Book Parking Instantly</h2>
          <p>Search nearby parking spots, book securely, and never circle again.</p>
        </div>
        
        <div className="role-selector">
          <h3>Choose Your Role</h3>
          <div className="role-cards">
            <div className="role-card user" onClick={() => onRoleSelect('User')}>
              <div className="role-icon">👤</div>
              <h4>User</h4>
              <p>Book parking spots easily</p>
            </div>
            
            <div className="role-card provider" onClick={() => onRoleSelect('Parking Provider')}>
              <div className="role-icon">🏢</div>
              <h4>Parking Provider</h4>
              <p>Manage your parking spaces</p>
            </div>
            
            <div className="role-card admin" onClick={() => onRoleSelect('Admin')}>
              <div className="role-icon">⚙️</div>
              <h4>Admin</h4>
              <p>Full system control</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
