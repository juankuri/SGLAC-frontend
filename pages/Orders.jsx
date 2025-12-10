import React, { useState } from "react";
import { Plus, Users, TestTube, Edit, Eye, FileText } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import SearchFilters from "../components/SearchFilters";
import { filterOrders } from "../services/orderService";
import "../styles/orders.css";

const Orders = ({ ordenes, setSelectedOrder, setActiveView }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  const filteredOrders = filterOrders(ordenes, searchTerm, filterStatus);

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

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div key={order.id} className="order-detail-card">
            <div className="order-detail-header">
              <div className="order-detail-title-section">
                <div className="order-detail-title-row">
                  <h3 className="order-detail-title">
                    Orden #{order.id.toString().padStart(5, "0")}
                  </h3>
                  <StatusBadge status={order.estado_orden} />
                </div>

                <div className="order-detail-grid">
                  <div className="order-detail-info-item">
                    <Users className="info-icon" />
                    <div>
                      <p className="info-label">Paciente</p>
                      <p className="info-value">
                        {order.paciente.nombre} {order.paciente.apellido}
                      </p>
                      <p className="info-subtext">
                        {order.paciente.numero_expediente}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="info-label">Laboratorista</p>
                    <p className="info-value">
                      {order.laboratorista.nombre_empleado}
                    </p>
                  </div>

                  <div>
                    <p className="info-label">Fecha</p>
                    <p className="info-value">{order.fecha}</p>
                  </div>

                  {order.observaciones && (
                    <div>
                      <p className="info-label">Observaciones</p>
                      <p className="info-text">{order.observaciones}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Studies */}
            <div className="order-studies-section">
              <p className="order-studies-title">Estudios Solicitados:</p>
              <div className="order-studies-grid">
                {order.estudios.map((study) => (
                  <div key={study.id} className="study-item">
                    <TestTube className="study-icon" />
                    <div>
                      <p className="study-name">{study.nombre}</p>
                      <p className="study-description">{study.descripcion}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="order-actions">
              <button
                onClick={() => {
                  setSelectedOrder(order);
                  setActiveView("capture");
                }}
                className="btn btn-secondary"
              >
                <Edit className="btn-icon-size" />
                Capturar Resultados
              </button>

              <button className="btn btn-gray">
                <Eye className="btn-icon-size" />
                Ver Detalles
              </button>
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
