import React from 'react';
import { AlertCircle } from 'lucide-react';
import '../../styles/auth.css';

const AuthError = ({ message }) => {
  if (!message) return null;

  return (
    <div className="auth-error">
      <AlertCircle className="auth-error-icon" />
      <span>{message}</span>
    </div>
  );
};

export default AuthError;