import React from 'react';
import { User, Phone, Mail, Home, Edit, X, Activity, FileText } from 'lucide-react';
import { calculateAge, formatDate } from '../services/patientService';
import '../styles/patientDetails.css';

const PatientDetails = ({ patient, onEdit, onClose }) => {
  return (
    <div className="patient-details-container">
      {/* Header */}
      <div className="details-header">
        <h2 className="details-title">Detalles del Paciente</h2>
        <div className="header-actions">
          <button onClick={onEdit} className="btn btn-secondary">
            <Edit className="btn-icon-svg" />
            Editar
          </button>
          <button onClick={onClose} className="btn btn-gray">
            <X className="btn-icon-svg" />
            Cerrar
          </button>
        </div>
      </div>

      {/* Content Grid */}
      <div className="details-grid">
        {/* Main Column */}
        <div className="details-main">
          {/* Personal Information */}
          <div className="details-section">
            <h3 className="section-title">
              <User className="section-icon" />
              Datos Personales
            </h3>
            
            <div className="info-grid">
              <div className="info-item">
                <p className="info-label">Nombre Completo</p>
                <p className="info-value">
                  {patient.nombres} {patient.primerApellido} {patient.segundoApellido}
                </p>
              </div>
              
              <div className="info-item">
                <p className="info-label">Número de Expediente</p>
                <p className="info-value info-expediente">{patient.numeroExpediente}</p>
              </div>

              <div className="info-item">
                <p className="info-label">Fecha de Nacimiento</p>
                <p className="info-value">{formatDate(patient.fechaNacimiento)}</p>
                <p className="info-sublabel">({calculateAge(patient.fechaNacimiento)} años)</p>
              </div>

              <div className="info-item">
                <p className="info-label">Sexo</p>
                <span className={`sex-badge ${patient.sexo.toLowerCase()}`}>
                  {patient.sexo === 'MASCULINO' ? '♂ Masculino' : '♀ Femenino'}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="details-section">
            <h3 className="section-title">
              <Phone className="section-icon" />
              Información de Contacto
            </h3>
            
            <div className="contact-list">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <div>
                  <p className="info-label">Email</p>
                  <p className="info-value">{patient.email}</p>
                </div>
              </div>

              <div className="contact-item">
                <Phone className="contact-icon" />
                <div>
                  <p className="info-label">Teléfono</p>
                  <p className="info-value">{patient.phoneNumber}</p>
                </div>
              </div>

              <div className="contact-item">
                <Home className="contact-icon" />
                <div>
                  <p className="info-label">Dirección</p>
                  <p className="info-value">{patient.direccion}</p>
                  <p className="info-sublabel">
                    {patient.ciudad}, {patient.estado} - CP {patient.codigoPostal}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="details-section">
            <h3 className="section-title">
              <Activity className="section-icon" />
              Historial de Órdenes
            </h3>
            
            {patient.ordenesTotal > 0 ? (
              <div className="orders-info">
                <div className="orders-summary">
                  <FileText className="orders-icon" />
                  <p className="orders-text">
                    Este paciente tiene <strong>{patient.ordenesTotal}</strong> órdenes registradas.
                  </p>
                </div>
                <button className="btn btn-secondary btn-full">
                  Ver Historial Completo
                </button>
              </div>
            ) : (
              <div className="no-orders">
                <p>Sin órdenes registradas</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="details-sidebar">
          {/* Summary Card */}
          <div className="summary-card">
            <div className="summary-avatar">
              <User className="avatar-icon" />
            </div>
            <h3 className="summary-name">
              {patient.nombres} {patient.primerApellido}
            </h3>
            <p className="summary-expediente">{patient.numeroExpediente}</p>

            <div className="summary-stats">
              <div className="summary-stat">
                <p className="stat-label">Fecha de Registro</p>
                <p className="stat-value">
                  {new Date(patient.fechaRegistro).toLocaleDateString('es-MX', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>

              {patient.ultimaVisita && (
                <div className="summary-stat">
                  <p className="stat-label">Última Visita</p>
                  <p className="stat-value">
                    {new Date(patient.ultimaVisita).toLocaleDateString('es-MX', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              )}

              <div className="summary-stat">
                <p className="stat-label">Total de Órdenes</p>
                <p className="stat-value stat-number">{patient.ordenesTotal}</p>
              </div>
            </div>
          </div>

          {/* Status Card */}
          <div className="status-card">
            <h3 className="status-title">Estado</h3>
            <div className="status-indicator">
              <div className={`status-dot ${patient.activo ? 'active' : 'inactive'}`}></div>
              <span className={`status-text ${patient.activo ? 'active' : 'inactive'}`}>
                {patient.activo ? 'Activo' : 'Inactivo'}
              </span>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="quick-actions-card">
            <h3 className="actions-title">Acciones Rápidas</h3>
            <div className="actions-list">
              <button className="action-btn action-new-order">+ Nueva Orden</button>
              <button className="action-btn action-results">Ver Resultados</button>
              <button className="action-btn action-email">Enviar Email</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;