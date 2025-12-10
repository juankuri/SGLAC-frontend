import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p className="footer-text">
            © 2024 LabSystem Pro - Sistema de Gestión de Laboratorio Clínico
          </p>
          <div className="footer-status">
            <span className="status-indicator"></span>
            <span className="status-text">Sistema Activo</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;