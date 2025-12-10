import React from 'react';
import { TestTube } from 'lucide-react';
import '../styles/header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="header-logo-icon">
            <TestTube className="header-icon" />
          </div>
          <div className="header-branding">
            <h1 className="header-title">LabSystem</h1>
            <p className="header-subtitle">Sistema de Gestión de Laboratorio</p>
          </div>
        </div>
        <div className="header-right">
          <div className="header-user-info">
            <p className="header-user-name">Dr. García</p>
            <p className="header-user-role">Laboratorista</p>
          </div>
          <div className="header-user-avatar">
            DG
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
