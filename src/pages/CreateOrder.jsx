import React, { useState } from "react";
import { FileText, Search, User, ChevronDown, CheckCircle } from "lucide-react";
import { calculateAge } from "../services/patientService";
import "../styles/createOrder.css";
import "../styles/main.css";
import "../styles/captureResults.css";

const CreateOrder = ({
  ordenes,
  setOrdenes,
  pacientes,
  setSelectedOrder,
  setActiveView,
  currentUser,
}) => {
  const [searchEmail, setSearchEmail] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedStudies, setSelectedStudies] = useState([]);

  const availableStudies = [
    { id: 1, nombre: "Glucosa", descripcion: "Glucosa en sangre" },
    { id: 2, nombre: "Hemoglobina", descripcion: "Hemoglobina completa" },
    { id: 3, nombre: "Colesterol", descripcion: "Perfil lipídico" },
    { id: 4, nombre: "Creatinina", descripcion: "Función renal" },
    { id: 5, nombre: "TSH", descripcion: "Hormona tiroidea" },
  ];

  const handleSearchPatient = () => {
    if (!searchEmail.trim()) {
      alert("Por favor ingresa un correo electrónico");
      return;
    }

    const patient = pacientes.find(
      (p) => p.email.toLowerCase() === searchEmail.toLowerCase()
    );
    if (patient) {
      setSelectedPatient(patient);
    } else {
      alert("Paciente no encontrado con ese correo electrónico");
      setSelectedPatient(null);
    }
  };

  const toggleStudy = (study) => {
    setSelectedStudies((prev) => {
      const isSelected = prev.some((s) => s.id === study.id);
      if (isSelected) return prev.filter((s) => s.id !== study.id);
      return [...prev, study];
    });
  };

  const handleSave = () => {
    if (!selectedPatient) {
      alert("Debe buscar y seleccionar un paciente");
      return;
    }
    if (selectedStudies.length === 0) {
      alert("Debe seleccionar al menos un estudio");
      return;
    }

    const newOrder = {
      id: ordenes.length + 1,
      paciente_id: selectedPatient.id,
      paciente: {
        nombre: selectedPatient.nombres,
        apellido: selectedPatient.primerApellido,
        numero_expediente: selectedPatient.numeroExpediente,
      },
      estudios: selectedStudies,
      fecha: new Date().toISOString().split("T")[0],
      estado_orden: "PENDING",
      observaciones: "",
      laboratorista_id: currentUser?.id || 1,
      laboratorista: {
        nombre_empleado:
          currentUser?.fullName || currentUser?.name || "Dr. García",
      },
    };

    setOrdenes([...ordenes, newOrder]);
    setSelectedOrder && setSelectedOrder(newOrder);
    alert("Orden creada exitosamente");
    setActiveView("orders");
  };

  return (
    <div className="create-order-page">
      <div className="card create-order-card">
        <div className="card-header">
          <h2 className="card-title">
            <FileText className="icon-inline" /> Crear Nueva Orden
          </h2>
        </div>

        <div className="card-body">
          <div className="form-section">
            <div className="section-header-row">
              <User className="section-icon" />
              <h3 className="section-title">Información del paciente</h3>
            </div>

            <label className="label">Buscar Paciente*</label>
            <div className="input">
              <input
                type="email"
                value={searchEmail}
                onChange={(e) => setSearchEmail(e.target.value)}
                placeholder="Ingresar email..."
                className="form-input"
              />
              <button onClick={handleSearchPatient} className="btn btn-search">
                <Search className="btn-icon-size" />
              </button>
            </div>

            {selectedPatient && (
              <div className="patient-details-section">
                <div className="patient-details-grid">
                  <div className="detail-item">
                    <label className="detail-label">Nombre completo</label>
                    <input
                      type="text"
                      value={`${selectedPatient.nombres} ${selectedPatient.primerApellido}`}
                      readOnly
                      className="form-input input-readonly"
                    />
                  </div>
                  <div className="detail-item">
                    <label className="detail-label">Correo Electrónico</label>
                    <input
                      type="text"
                      value={selectedPatient.email}
                      readOnly
                      className="form-input input-readonly"
                    />
                  </div>
                  <div className="detail-item">
                    <label className="detail-label">Edad</label>
                    <input
                      type="text"
                      value={`${calculateAge(
                        selectedPatient.fechaNacimiento
                      )} años`}
                      readOnly
                      className="form-input input-readonly"
                    />
                  </div>
                  <div className="detail-item detail-item-full">
                    <label className="detail-label">Número de expediente</label>
                    <input
                      type="text"
                      value={selectedPatient.numeroExpediente}
                      readOnly
                      className="form-input input-readonly"
                    />
                  </div>
                </div>

                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setSelectedPatient(null);
                    setSearchEmail("");
                    setSelectedStudies([]);
                  }}
                >
                  ↻ Buscar otro paciente
                </button>
              </div>
            )}
          </div>

          <div className="form-section">
            <div className="section-header-row">
              <FileText className="section-icon" />
              <h3 className="section-title">Estudios solicitados</h3>
            </div>

            <label className="form-label">Seleccionar estudios*</label>
            <div className="studies-list">
              {availableStudies.map((study) => (
                <label key={study.id} className="study-item">
                  <input
                    type="checkbox"
                    checked={selectedStudies.some((s) => s.id === study.id)}
                    onChange={() => toggleStudy(study)}
                  />
                  <div className="study-info">
                    <span className="study-name">{study.nombre}</span>
                    <span className="study-description">
                      {study.descripcion}
                    </span>
                  </div>
                </label>
              ))}
            </div>

            {selectedStudies.length > 0 && (
              <div className="selected-studies-list">
                <p className="selected-studies-title">
                  Estudios seleccionados:
                </p>
                {selectedStudies.map((study) => (
                  <div key={study.id} className="selected-study-item">
                    <span className="study-name">{study.nombre}</span>
                    <button
                      onClick={() => toggleStudy(study)}
                      className="remove-study-btn"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card-footer">
          <div className="order-form-footer">
            <button
              onClick={handleSave}
              disabled={!selectedPatient || selectedStudies.length === 0}
              className="btn btn-primary btn-save"
            >
              <CheckCircle className="btn-icon-size" /> Crear Nueva Orden
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
