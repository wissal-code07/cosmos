import React from 'react';
import './Navbar.css';

const Navbar = ({ activeView, setActiveView }) => {
  const links = [
    { id: 'solar',      label: 'Système Solaire' },
    { id: 'list',       label: 'Planètes' },
    { id: 'comparator', label: 'Comparer' },
    { id: 'quiz',       label: 'Quiz 🎯' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <div className="nav-logo-icon">
          <div className="logo-orbit" />
          <div className="logo-planet" />
        </div>
        <span className="nav-logo-text">COSMOS</span>
      </div>

      <div className="nav-links">
        {links.map(l => (
          <button
            key={l.id}
            className={`nav-btn ${activeView === l.id ? 'active' : ''}`}
            onClick={() => setActiveView(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="nav-info">
        <div className="nav-stat">
          <span className="nav-stat-value">8</span>
          <span className="nav-stat-label">Planètes</span>
        </div>
        <div className="nav-divider" />
        <div className="nav-stat">
          <span className="nav-stat-value">4.6B</span>
          <span className="nav-stat-label">Années</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
