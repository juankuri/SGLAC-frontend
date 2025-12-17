import React, { useState, useEffect } from "react";
import { FileText, User, AlertCircle, CheckCircle, X, Search } from "lucide-react";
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
    const pid = order?.pacienteId || order?.patient?.id || order?.patientId;
    if (pid) {
      setForm({
        pacienteId: pid,
        estudios:
          order.estudios?.map((e) => e.id) ||
          order.studies?.map((s) => (s.study && s.study.id) || s.id) ||
          [],
        notas: order.notas || order.notes || "",
      });
      setSelectedPatient(patients.find((p) => p.id === pid) || null);
    }
  }, [order, patients]);

  const getPatientDisplay = (p) => {
    if (!p) return { name: "", record: "", email: "", sex: "", age: "" };
    
    if (p.user) {
      const name = `${p.user.names || ""} ${p.user.lastname || ""}`.trim();
      const record = p.recordNumber || p.record_number || "";
      const email = p.user.email || "";
      const sex = p.user.sex || p.user.gender || "";
      const dob = p.user.dateOfBirth || p.user.fechaNacimiento;
      let age = "";
      if (dob) {
        const d = new Date(dob);
        if (!isNaN(d.getTime())) age = new Date().getFullYear() - d.getFullYear();
      }
      return { name, record, email, sex, age };
    }

    const name = `${p.nombres || p.name || ""} ${p.primerApellido || p.lastname || ""}`.trim();
    const record = p.numero_expediente || p.numeroExpediente || p.recordNumber || "";
    const email = p.email || p.correo || "";
    const sex = p.sexo || p.gender || "";
    const age = p.edad;
    return { name, record, email, sex, age };
  };

  const filteredPatients = patients.filter((p) => {
    const { name, record, email } = getPatientDisplay(p);
    const searchText = `${name} ${record} ${email}`.toLowerCase();
    return searchText.includes((patientSearch || "").toLowerCase());
  });

  const validateField = (name, value) => {
    if (name === "pacienteId" && !value) return "Seleccione un paciente";
    if (name === "estudios" && value.length === 0) return "Seleccione al menos un estudio";
    return "";
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
    setForm((prev) => ({ ...prev, pacienteId: patient.id }));
    setPatientSearch("");
    setShowPatientDropdown(false);
    setErrors((prev) => ({ ...prev, pacienteId: "" }));
    setTouched((prev) => ({ ...prev, pacienteId: true }));
  };

  const handleStudyToggle = (id) => {
    const updated = form.estudios.includes(id)
      ? form.estudios.filter((e) => e !== id)
      : [...form.estudios, id];
    setForm((prev) => ({ ...prev, estudios: updated }));
    setErrors((prev) => ({ ...prev, estudios: "" }));
    setTouched((prev) => ({ ...prev, estudios: true }));
  };

  const getStudyId = (s) => s?.id ?? s?.study?.id ?? null;
  const getStudyName = (s) =>
    s?.nombre || s?.name || s?.study?.name || s?.studyName || `Estudio ${getStudyId(s) || "?"}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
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
    setTimeout(() => setShowSuccess(false), 800);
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
            <p className="record-note">Se asignará automáticamente al guardar</p>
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
              <div style={{ position: "relative" }}>
                <input
                  className={`input ${errors.pacienteId && touched.pacienteId ? "input-error" : ""}`}
                  value={patientSearch}
                  onChange={(e) => { setPatientSearch(e.target.value); setShowPatientDropdown(true); }}
                  onFocus={() => setShowPatientDropdown(true)}
                  placeholder="Nombre, correo o expediente..."
                  disabled={isSubmitting}
                  aria-label="Buscar paciente"
                  aria-describedby={errors.pacienteId ? "patient-error" : undefined}
                />
                <Search style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "#9ca3af", width: "20px", height: "20px", pointerEvents: "none" }} />
              </div>

              {showPatientDropdown && patientSearch && (
                <div className="estudios-dropdown">
                  {filteredPatients.length ? (
                    filteredPatients.slice(0, 5).map((p) => (
                      <div
                        key={p.id}
                        className="estudio-option"
                        onClick={() => handlePatientSelect(p)}
                        role="button"
                        tabIndex={0}
                      >
                        <div className="estudio-info">
                          <p className="estudio-nombre">{getPatientDisplay(p).name || "—"}</p>
                          <small className="estudio-sub">
                            {getPatientDisplay(p).email ? (
                              <a href={`mailto:${getPatientDisplay(p).email}`} onClick={(e) => e.stopPropagation()}>
                                {getPatientDisplay(p).email}
                              </a>
                            ) : getPatientDisplay(p).record || "—"}
                          </small>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="estudio-option disabled">No se encontraron pacientes</div>
                  )}
                </div>
              )}

              {errors.pacienteId && touched.pacienteId && (
                <span className="error-message" id="patient-error" role="alert">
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
                onClick={() => { setSelectedPatient(null); setPatientSearch(""); setForm((prev) => ({ ...prev, pacienteId: "" })); }}
                disabled={isSubmitting}
                aria-label="Cambiar paciente seleccionado"
              >
                <X />
              </button>
              <div className="patient-info-grid">
                <div className="patient-info-item">
                  <p className="patient-info-label">Nombre completo</p>
                  <p className="patient-info-value">{getPatientDisplay(selectedPatient).name || "—"}</p>
                </div>
                <div className="patient-info-item">
                  <p className="patient-info-label">Correo electrónico</p>
                  <p className="patient-info-value">{getPatientDisplay(selectedPatient).email || "—"}</p>
                </div>
                <div className="patient-info-item">
                  <p className="patient-info-label">Edad</p>
                  <p className="patient-info-value">
                    {getPatientDisplay(selectedPatient).age ? `${getPatientDisplay(selectedPatient).age} años` : "—"}
                  </p>
                </div>
                <div className="patient-info-item">
                  <p className="patient-info-label">Sexo</p>
                  <p className="patient-info-value">{getPatientDisplay(selectedPatient).sex || "—"}</p>
                </div>
                <div className="patient-info-item full-width">
                  <p className="patient-info-label">Número de expediente</p>
                  <p className="patient-info-value expediente">{getPatientDisplay(selectedPatient).record || "—"}</p>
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
            <label className="label">
              Seleccionar estudios <span className="required-mark">*</span>
            </label>

            <button
              type="button"
              className="dropdown-trigger select"
              onClick={() => setOpenStudies(!openStudies)}
              disabled={isSubmitting}
              aria-expanded={openStudies}
              aria-label="Abrir lista de estudios"
            >
              {form.estudios.length === 0 
                ? "Seleccione estudios..." 
                : `${form.estudios.length} ${form.estudios.length === 1 ? "estudio" : "estudios"} seleccionado${form.estudios.length === 1 ? "" : "s"}`}
            </button>

            {form.estudios.length > 0 && (
              <div className="selected-studies">
                {form.estudios.map((id) => {
                  const study = availableStudies.find((s) => String(getStudyId(s)) === String(id));
                  return <div key={id} className="selected-study-item">{study ? getStudyName(study) : `Estudio ${id}`}</div>;
                })}
              </div>
            )}

            {openStudies && (
              <div className="dropdown-list">
                {availableStudies.length > 0 ? (
                  availableStudies.map((study) => {
                    const studyId = getStudyId(study);
                    const isSelected = form.estudios.includes(studyId);
                    return (
                      <label
                        key={studyId}
                        className={`dropdown-item ${isSelected ? "selected" : ""}`}
                        onClick={(e) => { if(e.target.tagName.toLowerCase() !== "input") handleStudyToggle(studyId); }}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleStudyToggle(studyId)}
                          disabled={isSubmitting}
                          aria-label={`Seleccionar ${getStudyName(study)}`}
                        />
                        <span>{getStudyName(study)}</span>
                      </label>
                    );
                  })
                ) : (
                  <div className="dropdown-item disabled">No hay estudios disponibles</div>
                )}
              </div>
            )}

            {errors.estudios && touched.estudios && (
              <span className="error-message" role="alert">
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
            Notas (opcional)
          </h3>
          <textarea
            className="textarea"
            rows="4"
            value={form.notas}
            onChange={(e) => setForm((prev) => ({ ...prev, notas: e.target.value }))}
            placeholder="Observaciones adicionales, instrucciones especiales..."
            disabled={isSubmitting}
            aria-label="Notas adicionales"
          />
        </div>

        {showSuccess && (
          <div className="success-message" role="status" aria-live="polite">
            <CheckCircle />
            {isEdit ? "Actualizando orden..." : "Creando orden..."}
          </div>
        )}

        <div className="form-actions">
          <button type="button" className="btn btn-gray" onClick={onCancel} disabled={isSubmitting}>Cancelar</button>
          <button type="submit" className="btn btn-primary" disabled={isSubmitting || (!selectedPatient || form.estudios.length === 0)}>
            {isSubmitting ? "Guardando..." : isEdit ? "Guardar Cambios" : "Crear Orden"}
          </button>
        </div>

        <p className="form-required-note">
          <span className="required-mark">*</span> Campos obligatorios
        </p>
      </form>
    </div>
  );
}
