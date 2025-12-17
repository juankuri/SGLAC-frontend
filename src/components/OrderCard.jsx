import React from "react";
import { FileText, Eye } from "lucide-react";
import StatusBadge from "./StatusBadge";
import "../styles/orderCard.css";

const OrderCard = ({ order, onClick }) => {
  // Normalize patient name from possible backend shapes
  const patientName = (() => {
    if (!order) return "—";
    if (order.paciente && (order.paciente.nombre || order.paciente.apellido)) {
      return `${order.paciente.nombre || ""} ${
        order.paciente.apellido || ""
      }`.trim();
    }
    if (order.patient) {
      if (order.patient.fullName) return order.patient.fullName;
      if (order.patient.user) {
        const u = order.patient.user;
        return `${u.names || ""} ${u.lastname || ""}`.trim();
      }
    }
    return "—";
  })();

  const recordNumber =
    order?.numero_orden ||
    order?.recordNumber ||
    (order?.id ? `#${String(order.id).padStart(5, "0")}` : "—");
  const formatDate = (d) => {
    if (!d) return "";
    if (typeof d === "string" && d.includes("T")) return d.split("T")[0];
    try {
      const dt = new Date(d);
      if (!isNaN(dt.getTime())) return dt.toISOString().split("T")[0];
    } catch (e) {}
    return String(d);
  };

  const dateStr = formatDate(
    order?.fecha || order?.requestDateTime || order?.requestDate || ""
  );

  const status =
    order?.estado_orden || order?.status || order?.estado || "UNKNOWN";

  return (
    <div className="order-card">
      <div className="order-card-content">
        <div className="order-card-left">
          <FileText className="order-card-file-icon" />
          <div>
            <p className="order-card-patient-name">{patientName}</p>
            <p className="order-card-record-number mt-2">
              Orden {recordNumber}
            </p>
          </div>
        </div>
        <div className="order-card-right">
          <span className="order-card-date">{dateStr}</span>
          <StatusBadge status={status} />
          <button onClick={onClick} className="btn-icon order-card-view-btn">
            <Eye className="order-card-eye-icon" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
