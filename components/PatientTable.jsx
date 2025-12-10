import React from 'react';
import { FileText, Mail, Phone, Eye, Edit, User } from 'lucide-react';
import { calculateAge, formatDate, formatTime } from '../services/patientService';
import '../styles/patientTable.css';

const PatientTable = ({ patients, onViewPatient, onEditPatient }) => {
  if (patients.length === 0) {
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
            <th>Última Visita</th>
            <th>Órdenes</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>
                <div className="expediente-cell">
                  <FileText className="expediente-icon" />
                  <span className="expediente-number">
                    {patient.numeroExpediente}
                  </span>
                </div>
              </td>
              
              <td>
                <div className="patient-info">
                  <p className="patient-name">
                    {patient.nombres} {patient.primerApellido} {patient.segundoApellido}
                  </p>
                  <p className="patient-location">
                    {patient.ciudad}, {patient.estado}
                  </p>
                </div>
              </td>
              
              <td>
                <div className="age-sex-cell">
                  <p className="patient-age">
                    {calculateAge(patient.fechaNacimiento)} años
                  </p>
                  <span className={`sex-badge ${patient.sexo.toLowerCase()}`}>
                    {patient.sexo === 'MASCULINO' ? '♂ Masculino' : '♀ Femenino'}
                  </span>
                </div>
              </td>
              
              <td>
                <div className="contact-cell">
                  <div className="contact-item">
                    <Mail className="contact-icon" />
                    <span>{patient.email}</span>
                  </div>
                  <div className="contact-item">
                    <Phone className="contact-icon" />
                    <span>{patient.phoneNumber}</span>
                  </div>
                </div>
              </td>
              
              <td>
                {patient.ultimaVisita ? (
                  <div className="visit-cell">
                    <p className="visit-date">{formatDate(patient.ultimaVisita)}</p>
                    <p className="visit-time">{formatTime(patient.ultimaVisita)}</p>
                  </div>
                ) : (
                  <span className="no-visits">Sin visitas</span>
                )}
              </td>
              
              <td>
                <div className="orders-badge">
                  {patient.ordenesTotal}
                </div>
              </td>
              
              <td>
                <div className="action-buttons">
                  <button
                    onClick={() => onViewPatient(patient)}
                    className="action-btn action-btn-view"
                    title="Ver detalles"
                  >
                    <Eye className="action-icon" />
                  </button>
                  <button
                    onClick={() => onEditPatient(patient)}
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