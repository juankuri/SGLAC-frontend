import React from 'react';
import '../../styles/auth.css';

const AuthLink = ({ children, onClick, align = 'center' }) => {
  return (
    <div className={`auth-link auth-link-${align}`} onClick={onClick}>
      {children}
    </div>
  );
};

export default AuthLink;