import React from 'react';
import '../styles/patientStats.css';

const PatientStats = ({ stats }) => {
  return (
    <div className="patient-stats">
      <div className="stat-item">
        <p className="stat-value stat-total">{stats.total}</p>
        <p className="stat-label">Total Pacientes</p>
      </div>
      
      <div className="stat-item">
        <p className="stat-value stat-active">{stats.active}</p>
        <p className="stat-label">Activos</p>
      </div>
      
      <div className="stat-item">
        <p className="stat-value stat-male">{stats.male}</p>
        <p className="stat-label">Masculinos</p>
      </div>
      
      <div className="stat-item">
        <p className="stat-value stat-female">{stats.female}</p>
        <p className="stat-label">Femeninos</p>
      </div>
    </div>
  );
};

export default PatientStats;