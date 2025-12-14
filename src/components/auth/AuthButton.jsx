import React from 'react';
import '../../styles/auth.css';

const AuthButton = ({ children, onClick, disabled = false, variant = 'primary' }) => {
  return (
    <button
      className={`auth-button auth-button-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default AuthButton;

