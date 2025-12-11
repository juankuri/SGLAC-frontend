import React from 'react';
import '../styles/navigation.css';

const Navigation = ({ activeView, setActiveView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'patients', label: 'Pacientes' },
    { id: 'orders', label: 'Órdenes' }
  ];

  return (
    <nav className="navigation">
      <div className="navigation-container">
        <div className="navigation-items">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`nav-item ${activeView === item.id ? 'nav-item-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;