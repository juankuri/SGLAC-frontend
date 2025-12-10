import React from 'react';
import '../styles/statCard.css';

const StatCard = ({ title, value, icon: Icon, variant }) => {
  return (
    <div className={`stat-card stat-card-${variant}`}>
      <div className="stat-card-content">
        <div className="stat-card-info">
          <p className="stat-card-title">{title}</p>
          <p className="stat-card-value">{value}</p>
        </div>
        <Icon className="stat-card-icon" />
      </div>
    </div>
  );
};

export default StatCard;