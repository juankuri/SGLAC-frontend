import React from 'react';
import '../../styles/auth.css';

const AuthInput = ({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  icon,
  required = false 
}) => {
  return (
    <div className="auth-input-group">
      {label && (
        <label className="auth-label">
          {label}{required && '*'}
        </label>
      )}
      <div className="auth-input-wrapper">
        {icon && (
          <div className="auth-input-icon">
            {icon}
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="auth-input"
          required={required}
        />
      </div>
    </div>
  );
};

export default AuthInput;