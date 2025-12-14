import React from "react";
import "../styles/statusBadge.css";

const StatusBadge = ({ status }) => {
  const map = {
    PENDING: "pending",
    IN_PROGRESS: "progress",
    COMPLETED: "completed",
    SENT: "sent",
  };

  const key = map[status] || (status ? status.toLowerCase() : "");

  const label =
    status === "PENDING"
      ? "Pendiente"
      : status === "IN_PROGRESS"
      ? "En Proceso"
      : status === "COMPLETED"
      ? "Completada"
      : status === "SENT"
      ? "Enviada"
      : status;

  return <span className={`status-badge status-badge-${key}`}>{label}</span>;
};

export default StatusBadge;
