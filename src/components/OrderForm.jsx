import React, { useState, useEffect } from "react";
import {
  FileText,
  User,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react";
import "../styles/patients.css";
import "../styles/form.css";

export default function OrderForm({
  order = {},
  patients = [],
  availableStudies = [],
  onSave,
  onCancel,
  isEdit = false,
  isSubmitting = false,
  generatedOrderNumber,
}) {
  const [form, setForm] = useState({
    pacienteId: "",
    estudios: [],
    notas: "",
  });

  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientSearch, setPatientSearch] = useState("");
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [openStudies, setOpenStudies] = useState(false);

  useEffect(() => {
    if (order?.pacienteId) {
      setForm({
        pacienteId: order.pacienteId,
        estudios: order.estudios?.map(e => e.id) || [],
        notas: order.notas || "",
      });
      setSelectedPatient(patients.find((p) => p.id === order.pacienteId));
    }
  }, [order, patients]);

  const filteredPatients = patients.filter((p) =>
    `${p.nombres} ${p.primerApellido} ${p.segundoApellido} ${p.numero_expediente || p.numeroExpediente}`
      .toLowerCase()
      .includes(patientSearch.toLowerCase())
  );

  const validateField = (name, value) => {
    if (name === "pacienteId" && !value) return "Debe seleccionar un paciente";
    if (name === "estudios" && value.length === 0)
      return "Debe seleccionar al menos un estudio";
    return "";
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setForm((prev) => ({ ...prev, pacienteId: patient.id }));
    setPatientSearch("");
    setShowPatientDropdown(false);
    setErrors((prev) => ({ ...prev, pacienteId: "" }));
  };

  const handleStudyToggle = (id) => {
    const updated = form.estudios.includes(id)
      ? form.estudios.filter((e) => e !== id)
      : [...form.estudios, id];

    setForm((prev) => ({ ...prev, estudios: updated }));
    setErrors((prev) => ({ ...prev, estudios: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate
    const errs = {};
    ["pacienteId", "estudios"].forEach((field) => {
      const err = validateField(field, form[field]);
      if (err) errs[field] = err;
    });

    if (Object.keys(errs).length) {
      setErrors(errs);
      setTouched({ pacienteId: true, estudios: true });
      return;
    }

    setShowSuccess(true);

    await onSave(form);

    setTimeout(() => {
      setShowSuccess(false);
    }, 800);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2 className="form-title">
          <FileText className="form-title-icon" />
          {isEdit ? "Editar Orden" : "Crear Nueva Orden"}
        </h2>
      </div>

      <form className="patient-form" onSubmit={handleSubmit} noValidate>
        {!isEdit && generatedOrderNumber && (
          <div className="record-number-display">
            <p className="record-label">Número de Orden</p>
            <p className="record-number">{generatedOrderNumber}</p>
            <p className="record-note">
              Se asignará automáticamente al guardar
            </p>
          </div>
        )}

        {/* PACIENTE */}
        <div className="form-section">
          <h3 className="section-title">
            <User className="section-icon" />
            Información del Paciente
          </h3>

          {!selectedPatient ? (
            <div className="form-field">
              <label className="label">
                Buscar paciente <span className="required-mark">*</span>
              </label>

              <input
                className={`input ${
                  errors.pacienteId && touched.pacienteId ? "input-error" : ""
                }`}
                value={patientSearch}
                onChange={(e) => {
                  setPatientSearch(e.target.value);
                  setShowPatientDropdown(true);
                }}
                placeholder="Nombre o expediente..."
                disabled={isSubmitting}
              />

              {showPatientDropdown && patientSearch && (
                <div className="estudios-dropdown">
                  {filteredPatients.length ? (
                    filteredPatients.map((p) => (
                      <div
                        key={p.id}
                        className="estudio-option"
                        onClick={() => handlePatientSelect(p)}
                      >
                        <div className="estudio-info">
                          <p className="estudio-nombre">
                            {p.nombres} {p.primerApellido}
                          </p>
                          <small>{p.numero_expediente || p.numeroExpediente}</small>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="estudio-option disabled">
                      No se encontraron pacientes
                    </div>
                  )}
                </div>
              )}

              {errors.pacienteId && touched.pacienteId && (
                <span className="error-message">
                  <AlertCircle className="error-icon" />
                  {errors.pacienteId}
                </span>
              )}
            </div>
          ) : (
            <div className="patient-info-display">
              <button
                type="button"
                className="btn-remove-estudio"
                onClick={() => setSelectedPatient(null)}
                disabled={isSubmitting}
              >
                <X />
              </button>

              <div className="patient-info-grid">
                <div className="patient-info-item">
                  <p className="patient-info-label">Nombre completo</p>
                  <p className="patient-info-value">
                    {selectedPatient.nombres} {selectedPatient.primerApellido}
                  </p>
                </div>

                <div className="patient-info-item">
                  <p className="patient-info-label">Correo electrónico</p>
                  <p className="patient-info-value">
                    {selectedPatient.email || "—"}
                  </p>
                </div>

                <div className="patient-info-item">
                  <p className="patient-info-label">Edad</p>
                  <p className="patient-info-value">
                    {selectedPatient.edad
                      ? `${selectedPatient.edad} años`
                      : "—"}
                  </p>
                </div>

                <div className="patient-info-item">
                  <p className="patient-info-label">Sexo</p>
                  <p className="patient-info-value">
                    {selectedPatient.sexo || "—"}
                  </p>
                </div>

                <div className="patient-info-item full-width">
                  <p className="patient-info-label">Número de expediente</p>
                  <p className="patient-info-value expediente">
                    {selectedPatient.numero_expediente || selectedPatient.numeroExpediente}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ESTUDIOS */}
        <div className="form-section">
          <h3 className="section-title">
            <FileText className="section-icon" />
            Estudios solicitados
          </h3>

          <div className="form-field">
            <button
              type="button"
              className="dropdown-trigger select"
              onClick={() => setOpenStudies(!openStudies)}
              disabled={isSubmitting}
            >
              {form.estudios.length} estudios seleccionados
            </button>

            {form.estudios.length > 0 && (
              <div className="selected-studies">
                {form.estudios.map((id) => {
                  const study = availableStudies.find((s) => s.id === id);
                  return (
                    <div key={id} className="selected-study-item">
                      {study?.nombre || study?.name || `Estudio ${id}`}
                    </div>
                  );
                })}
              </div>
            )}

            {openStudies && (
              <div className="dropdown-list">
                {availableStudies.map((study) => {
                  const isSelected = form.estudios.includes(study.id);

                  return (
                    <label
                      key={study.id}
                      className={`dropdown-item ${
                        isSelected ? "selected" : ""
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleStudyToggle(study.id)}
                        disabled={isSubmitting}
                      />
                      <span>{study.nombre || study.name}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {errors.estudios && touched.estudios && (
              <span className="error-message">
                <AlertCircle className="error-icon" />
                {errors.estudios}
              </span>
            )}
          </div>
        </div>

        {/* NOTAS */}
        <div className="form-section">
          <h3 className="section-title">
            <FileText className="section-icon" />
            Notas
          </h3>

          <textarea
            className="textarea"
            rows="4"
            value={form.notas}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, notas: e.target.value }))
            }
            placeholder="Observaciones adicionales…"
            disabled={isSubmitting}
          />
        </div>

        {showSuccess && (
          <div className="success-message">
            <CheckCircle />
            Guardando orden…
          </div>
        )}

        <div className="form-actions">
          <button 
            type="button" 
            className="btn btn-gray" 
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Guardando...' : (isEdit ? "Guardar Cambios" : "Crear Orden")}
          </button>
        </div>

        <p className="form-required-note">
          <span className="required-mark">*</span> Campos obligatorios
        </p>
      </form>
    </div>
  );
}