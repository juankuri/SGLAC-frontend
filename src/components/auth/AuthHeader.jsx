import React from 'react';
import '../../styles/auth.css';

const AuthHeader = ({ title, subtitle, showBackButton, onBack }) => {
  return (
    <div className="auth-header">
      <div className="auth-header-content">
        <div className="auth-header-text">
          <h1 className="auth-title">{title}</h1>
          {subtitle && <p className="auth-subtitle">{subtitle}</p>}
        </div>
        {showBackButton && (
          <button className="auth-back-button" onClick={onBack}>
            ← Atrás
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthHeader;