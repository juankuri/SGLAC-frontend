import React from 'react';
import { FileText, Eye } from 'lucide-react';
import StatusBadge from './StatusBadge';
import '../styles/orderCard.css';

const OrderCard = ({ order, onClick }) => {
  return (
    <div className="order-card">
      <div className="order-card-content">
        <div className="order-card-left">
          <FileText className="order-card-file-icon" />
          <div>
            <p className="order-card-patient-name">
              {order.paciente.nombre} {order.paciente.apellido}
            </p>
            <p className="order-card-record-number mt-2">Orden #{order.id.toString().padStart(5, '0')}</p>
          </div>
        </div>
        <div className="order-card-right">
          <span className="order-card-date">{order.fecha}</span>
          <StatusBadge status={order.estado_orden} />
          <button onClick={onClick} className="btn-icon order-card-view-btn">
            <Eye className="order-card-eye-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;