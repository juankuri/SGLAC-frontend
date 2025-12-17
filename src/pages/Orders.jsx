import React, { useState } from "react";
import { Plus, FileText, Calendar, User } from "lucide-react";
import StatusBadge from "../components/StatusBadge";
import SearchFilters from "../components/SearchFilters";
import OrderForm from "../components/OrderForm";
import { filterOrders } from "../services/orderService";
import "../styles/main.css";
import "../styles/orders.css";

const Orders = ({
  ordenes,
  pacientes,
  setOrdenes,
  setSelectedOrder,
  setActiveView,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  const filteredOrders = filterOrders(ordenes, searchTerm, filterStatus);

  // Datos de estudios disponibles (deberías moverlos a mockData.js o services)
  const availableStudies = [
    {
      id: 1,
      nombre: "Biometría Hemática Completa",
      descripcion: "Conteo completo de células sanguíneas",
    },
    {
      id: 2,
      nombre: "Química Sanguínea 6 Elementos",
      descripcion: "Glucosa, Urea, Creatinina, etc.",
    },
    {
      id: 3,
      nombre: "Perfil de Lípidos",
      descripcion: "Colesterol Total, HDL, LDL, Triglicéridos",
    },
    {
      id: 4,
      nombre: "Examen General de Orina",
      descripcion: "Análisis físico, químico y microscópico",
    },
    {
      id: 5,
      nombre: "Pruebas de Función Hepática",
      descripcion: "TGO, TGP, Bilirrubinas, etc.",
    },
    {
      id: 6,
      nombre: "Hormona Tiroidea (TSH)",
      descripcion: "Evaluación de función tiroidea",
    },
    {
      id: 7,
      nombre: "Antígeno Prostático Específico (PSA)",
      descripcion: "Marcador tumoral prostático",
    },
    {
      id: 8,
      nombre: "Hemoglobina Glicosilada (HbA1c)",
      descripcion: "Control de diabetes",
    },
  ];

  // Generar número de orden automático
  const generateOrderNumber = () => {
    const maxNumber = ordenes.reduce((max, order) => {
      const num = parseInt(
        order.numero_orden?.split("-")[1] || order.id || "0"
      );
      return num > max ? num : max;
    }, 0);
    return `ORD-${String(maxNumber + 1).padStart(3, "0")}`;
  };

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setActiveView("capture");
  };

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setShowForm(true);
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    setShowForm(true);
  };

  const handleSaveOrder = (formData) => {
    if (editingOrder) {
      // Editar orden existente
      const updatedOrders = ordenes.map((order) =>
        order.id === editingOrder.id
          ? {
              ...order,
              pacienteId: formData.pacienteId,
              estudios: formData.estudios,
              notas: formData.notas,
              fecha_modificacion: new Date().toISOString(),
            }
          : order
      );
      setOrdenes(updatedOrders);
    } else {
      // Crear nueva orden
      const paciente = pacientes.find((p) => p.id === formData.pacienteId);

      const newOrder = {
        id: ordenes.length + 1,
        numero_orden: generateOrderNumber(),
        pacienteId: formData.pacienteId,
        paciente: {
          nombre: paciente?.nombres || "",
          apellido: `${paciente?.primerApellido || ""} ${
            paciente?.segundoApellido || ""
          }`.trim(),
        },
        estudios: formData.estudios.map((studyId) => {
          const study = availableStudies.find((s) => s.id === studyId);
          return {
            id: studyId,
            nombre: study?.nombre || "",
          };
        }),
        notas: formData.notas || "",
        estado_orden: "PENDIENTE",
        fecha: new Date().toLocaleDateString("es-MX"),
        fecha_creacion: new Date().toISOString(),
        fecha_modificacion: new Date().toISOString(),
      };

      setOrdenes([...ordenes, newOrder]);
    }

    setShowForm(false);
    setEditingOrder(null);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingOrder(null);
  };

  // Si está mostrando el formulario, renderizar solo el formulario
  if (showForm) {
    return (
      <OrderForm
        order={editingOrder}
        patients={pacientes}
        availableStudies={availableStudies}
        onSave={handleSaveOrder}
        onCancel={handleCancelForm}
        isEdit={!!editingOrder}
        generatedOrderNumber={
          editingOrder ? editingOrder.numero_orden : generateOrderNumber()
        }
      />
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

      {/* Filters */}
      <SearchFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      {/* Orders Grid */}
      <div className="orders-grid">
        {filteredOrders.map((order) => (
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
                  Orden #{order.id.toString().padStart(5, "0")}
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
                  {order.estudios.length === 1 ? "Estudio" : "Estudios"}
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