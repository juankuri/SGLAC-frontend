import React, { useState } from "react";
import { Plus, FileText, Calendar, User } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import SearchFilters from "../components/SearchFilters";
import OrderForm from "../components/OrderForm";
import { filterOrders } from "../services/orderService";
import orderApi from "../services/orderApi";
import "../styles/main.css";
import "../styles/orders.css";

const Orders = ({
  ordenes,
  setOrdenes,
  pacientes,
  availableStudies,
  setSelectedOrder,
  setActiveView,
  onRefresh,
  currentUser,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const filteredOrders = filterOrders(ordenes, searchTerm, filterStatus);

  const formatDate = (d) => {
    if (!d) return "";
    if (typeof d === "string" && d.includes("T")) return d.split("T")[0];
    try {
      const dt = new Date(d);
      if (!isNaN(dt.getTime())) return dt.toISOString().split("T")[0];
    } catch (e) {}
    return String(d);
  };

  const handleOrderClick = (order) => {
    (async () => {
      try {
        const full = await orderApi.getOrderById(order.id);
        setSelectedOrder(full || order);
      } catch (err) {
        console.warn(
          "Could not fetch order details, using list item:",
          err.message
        );
        setSelectedOrder(order);
      } finally {
        setActiveView("capture");
      }
    })();
  };

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setShowForm(true);
    setError(null);
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setShowForm(true);
    setError(null);
  };

  const handleSaveOrder = async (formData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      if (editingOrder) {
        const updatedOrder = await orderApi.update(editingOrder.id, {
          ...formData,
          patientId: formData.pacienteId,
          studies: formData.estudios,
          notes: formData.notas,
        });

        setOrdenes(
          ordenes.map((order) =>
            order.id === editingOrder.id ? updatedOrder : order
          )
        );
      } else {
        // Use the logged-in user as the lab technician if available
        const labTechId = currentUser?.id;

        const payload = {
          pacienteId: formData.pacienteId,
          estudios: formData.estudios,
          notas: formData.notas,
        };

        if (labTechId) payload._labTechId = labTechId;

        const newOrder = await orderApi.create(payload);

        setOrdenes([...ordenes, newOrder]);
      }

      setShowForm(false);
      setEditingOrder(null);

      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      console.error("Error saving order:", err);
      setError(err.message || "Error al guardar la orden");
      setIsSubmitting(false);
    } finally {
      if (!error) {
        setIsSubmitting(false);
      }
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingOrder(null);
    setError(null);
  };

  // Show form
  if (showForm) {
    return (
      <>
        {error && (
          <div
            style={{
              padding: "12px",
              marginBottom: "20px",
              backgroundColor: "#fee",
              color: "#c33",
              borderRadius: "4px",
            }}
          >
            {error}
          </div>
        )}
        <OrderForm
          order={editingOrder}
          patients={pacientes}
          availableStudies={availableStudies}
          onSave={handleSaveOrder}
          onCancel={handleCancelForm}
          isEdit={!!editingOrder}
          isSubmitting={isSubmitting}
          generatedOrderNumber={
            editingOrder
              ? editingOrder.numero_orden
              : `ORD-${String((ordenes.length || 0) + 1).padStart(5, "0")}`
          }
        />
      </>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="orders-header">
        <h2 className="page-title">Órdenes de Servicio</h2>
        <button onClick={handleCreateOrder} className="btn btn-primary">
          <Plus className="btn-icon-size" />
          Nueva Orden
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div
          style={{
            padding: "12px",
            marginBottom: "20px",
            backgroundColor: "#fee",
            color: "#c33",
            borderRadius: "4px",
          }}
        >
          {error}
        </div>
      )}

      {/* Filters */}
      <SearchFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Orders Grid */}
      <div className="orders-grid">
        {filteredOrders.map((order) => {
          const title =
            order.numero_orden ||
            order.recordNumber ||
            (order.id
              ? `Orden #${String(order.id).padStart(5, "0")}`
              : "Orden");
          const status =
            order.estado_orden || order.status || order.estado || "UNKNOWN";

          let patientName = "—";
          if (order.paciente) {
            patientName = `${order.paciente.nombre || ""} ${
              order.paciente.apellido || ""
            }`.trim();
          } else if (order.patient) {
            if (order.patient.fullName) patientName = order.patient.fullName;
            else if (order.patient.user) {
              const u = order.patient.user;
              patientName = `${u.names || ""} ${u.lastname || ""}`.trim();
            }
          }

          const dateStr = formatDate(
            order.fecha || order.requestDateTime || order.requestDate || ""
          );

          const studiesCount =
            (order.estudios && order.estudios.length) ||
            (order.studies && order.studies.length) ||
            0;

          return (
            <div
              key={order.id}
              onClick={() => handleOrderClick(order)}
              className="order-card"
            >
              {/* Header */}
              <div className="order-card-header">
                <div className="order-card-title-row">
                  <FileText className="order-card-icon" />
                  <h3 className="order-card-title">{title}</h3>
                </div>
                <StatusBadge status={status} />
              </div>

              {/* Patient Info */}
              <div className="order-card-section">
                <div className="order-card-info-row">
                  <User className="info-icon-small" />
                  <div>
                    <p className="order-card-label">Paciente</p>
                    <p className="order-card-value">{patientName}</p>
                  </div>
                </div>

                <div className="order-card-info-row">
                  <Calendar className="info-icon-small" />
                  <div>
                    <p className="order-card-label">Fecha</p>
                    <p className="order-card-value">{dateStr}</p>
                  </div>
                </div>
              </div>

              {/* Studies Count */}
              <div className="order-card-footer">
                <div className="studies-count">
                  <span className="studies-count-badge">{studiesCount}</span>
                  <span className="studies-count-label">
                    {studiesCount === 1 ? "Estudio" : "Estudios"}
                  </span>
                </div>
                <span className="order-card-link">Ver detalles →</span>
              </div>
            </div>
          );
        })}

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
