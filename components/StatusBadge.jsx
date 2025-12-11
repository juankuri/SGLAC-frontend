import React from 'react';
import '../styles/statusBadge.css';

const StatusBadge = ({ status }) => {
  return (
    <span className={`status-badge status-badge-${status?.toLowerCase()}`}>
      {status === 'PENDING' ? 'Pendiente' :
       status === 'IN_PROGRESS' ? 'En Proceso' :
       status === 'COMPLETED' ? 'Completada' :
       status === 'SENT' ? 'Enviada' : status}
    </span>
  );
};

export default StatusBadge;