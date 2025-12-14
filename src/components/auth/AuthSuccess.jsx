import React from 'react';
import { CheckCircle } from 'lucide-react';
import '../../styles/auth.css';

const AuthSuccess = ({ message }) => {
  if (!message) return null;

  return (
    <div className="auth-success">
      <CheckCircle className="auth-success-icon" />
      <span>{message}</span>
    </div>
  );
};

export default AuthSuccess;