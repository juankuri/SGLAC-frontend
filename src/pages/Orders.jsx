import React, { useState } from 'react';
import { Plus, FileText, Calendar, User } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import SearchFilters from '../components/SearchFilters';
import { filterOrders } from '../services/orderService';
import '../styles/orders.css';

const Orders = ({ ordenes, setSelectedOrder, setActiveView }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredOrders = filterOrders(ordenes, searchTerm, filterStatus);

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setActiveView('capture');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="orders-header">
        <h2 className="page-title">Órdenes de Servicio</h2>
        <button className="btn btn-primary">
          <Plus className="btn-icon-size" />
          Nueva Orden
        </button>
      </div>

      {/* Filters */}
      <SearchFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Orders Grid */}
      <div className="orders-grid">
        {filteredOrders.map(order => (
          <div
            key={order.id}
            onClick={() => handleOrderClick(order)}
            className="order-card"
          >
            {/* Header */}
            <div className="order-card-header">
              <div className="order-card-title-row">
                <FileText className="order-card-icon" />
                <h3 className="order-card-title">
                  Orden #{order.id.toString().padStart(5, '0')}
                </h3>
              </div>
              <StatusBadge status={order.estado_orden} />
            </div>

            {/* Patient Info */}
            <div className="order-card-section">
              <div className="order-card-info-row">
                <User className="info-icon-small" />
                <div>
                  <p className="order-card-label">Paciente</p>
                  <p className="order-card-value">
                    {order.paciente.nombre} {order.paciente.apellido}
                  </p>
                </div>
              </div>

              <div className="order-card-info-row">
                <Calendar className="info-icon-small" />
                <div>
                  <p className="order-card-label">Fecha</p>
                  <p className="order-card-value">{order.fecha}</p>
                </div>
              </div>
            </div>

            {/* Studies Count */}
            <div className="order-card-footer">
              <div className="studies-count">
                <span className="studies-count-badge">
                  {order.estudios.length}
                </span>
                <span className="studies-count-label">
                  {order.estudios.length === 1 ? 'Estudio' : 'Estudios'}
                </span>
              </div>
              <span className="order-card-link">Ver detalles →</span>
            </div>
          </div>
        ))}

        {filteredOrders.length === 0 && (
          <div className="empty-state">
            <FileText className="empty-state-icon" />
            <p className="empty-state-text">No se encontraron órdenes</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;