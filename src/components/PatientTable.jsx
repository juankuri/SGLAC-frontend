import React from "react";
import { FileText, Mail, Phone, Eye, Edit, User } from "lucide-react";
import { calculateAge } from "../services/patientService";
import "../styles/patientTable.css";

const PatientTable = ({
  patients,
  onViewPatient,
  onEditPatient,
  onViewDetails,
  onEdit,
  onDelete,
}) => {
  const handleView = onViewPatient || onViewDetails;
  const handleEdit = onEditPatient || onEdit;
  const handleDelete = onDelete;

  if (!patients || patients.length === 0) {
    return (
      <div className="patient-table-empty">
        <User className="empty-icon" />
        <p className="empty-title">No se encontraron pacientes</p>
        <p className="empty-subtitle">
          Intenta con otros términos de búsqueda o registra un nuevo paciente
        </p>
      </div>
    );
  }

  return (
    <div className="patient-table-container">
      <table className="patient-table">
        <thead>
          <tr>
            <th>Expediente</th>
            <th>Paciente</th>
            <th>Edad / Sexo</th>
            <th>Contacto</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>
                <div className="expediente-cell">
                  <FileText className="expediente-icon" />
                  <span className="expediente-number">
                    {p.recordNumber ||
                      p.numeroExpediente ||
                      p.numero_expediente ||
                      p.numeroExpediente}
                  </span>
                </div>
              </td>
              <td>
                <div className="patient-info">
                  <p className="patient-name">
                    {(p.user && (p.user.names || p.user.names)) ||
                      p.nombres ||
                      `${p.primerApellido || ""} ${p.segundoApellido || ""}`}
                  </p>
                  <p className="patient-location">
                    {(p.user && (p.user.address?.city || "-")) ||
                      p.ciudad ||
                      "-"}
                    ,{" "}
                    {(p.user && (p.user.address?.state || "-")) ||
                      p.estado ||
                      "-"}
                  </p>
                </div>
              </td>
              <td>
                <div className="age-sex-cell">
                  <p className="patient-age">
                    {calculateAge(p.user?.dateOfBirth || p.fechaNacimiento)}{" "}
                    años
                  </p>
                  <span
                    className={`sex-badge ${(
                      p.user?.sex ||
                      p.sexo ||
                      ""
                    ).toLowerCase()}`}
                  >
                    {(p.user?.sex || p.sexo) === "MASCULINO"
                      ? "♂ Masculino"
                      : "♀ Femenino"}
                  </span>
                </div>
              </td>
              <td>
                <div className="contact-cell">
                  <div className="contact-item">
                    <Mail className="contact-icon" />
                    <span>{p.user?.email || p.email}</span>
                  </div>
                  <div className="contact-item">
                    <Phone className="contact-icon" />
                    <span>{p.user?.phoneNumber || p.phoneNumber}</span>
                  </div>
                </div>
              </td>
              <td>
                <div className="action-buttons">
                  <button
                    onClick={() => handleView && handleView(p)}
                    className="action-btn action-btn-view"
                    title="Ver detalles"
                  >
                    <Eye className="action-icon" />
                  </button>
                  <button
                    onClick={() => handleEdit && handleEdit(p)}
                    className="action-btn action-btn-edit"
                    title="Editar"
                  >
                    <Edit className="action-icon" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientTable;
