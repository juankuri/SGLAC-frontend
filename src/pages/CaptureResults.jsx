import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Save,
  CheckCircle,
  Send,
  Mail,
  AlertCircle,
  FileText,
} from "lucide-react";
import "../styles/captureResults.css";

const CaptureResults = ({
  ordenesEstudio,
  resultados,
  selectedOrder,
  setSelectedOrder,
  setActiveView,
}) => {
  const [studiesResults, setStudiesResults] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState({ to: "", subject: "", body: "" });

  useEffect(() => {
    if (!selectedOrder) return;

    const initialStudies = ordenesEstudio
      .filter((oe) => oe.orden_id === selectedOrder.id)
      .map((ordenEstudio) => {
        const estudio =
          selectedOrder.studies?.find(
            (s) => s.id === ordenEstudio.estudio_id || s.study?.id === ordenEstudio.estudio_id
          ) || null;

        if (!estudio) return null;

        const parametros = estudio.parameters?.map((p) => ({
          id: p.id,
          name: p.name,
          unidad: p.unit,
          valor: "",
          minValue: p.minValue,
          maxValue: p.maxValue,
          notas_tecnicas: "",
          validado: false,
        })) || [];

        return {
          id: ordenEstudio.id,
          estudio: { id: estudio.id, name: estudio.name },
          parametros,
        };
      })
      .filter(Boolean);

    setStudiesResults(initialStudies);
  }, [selectedOrder, ordenesEstudio]);

  const getPatientInfo = (order) => {
    if (!order) return { name: "—", email: "" };
    const p = order.patient || order.paciente;
    const name = p.fullName || `${p.nombre || ""} ${p.apellido || ""}`.trim() || "—";
    const email = p.user?.email || p.email || "";
    return { name, email };
  };

  // Cambiar valor de un parámetro
  const handleParamChange = (studyIndex, paramIndex, field, value) => {
    const updated = [...studiesResults];
    updated[studyIndex].parametros[paramIndex][field] = value;
    setStudiesResults(updated);
  };

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const isInRange = (value, min, max) => {
    const num = parseFloat(value);
    if (isNaN(num)) return null;
    return num >= min && num <= max;
  };

  const handleValidateStudy = (studyIndex) => {
    const study = studiesResults[studyIndex];
    if (study.parametros.some((p) => !p.valor || p.valor.trim() === "")) {
      alert("Todos los parámetros deben tener un valor antes de validar el estudio.");
      return;
    }

    const updated = [...studiesResults];
    updated[studyIndex].parametros = updated[studyIndex].parametros.map((p) => ({
      ...p,
      validado: true,
    }));
    setStudiesResults(updated);
    setExpandedIndex(null);
    console.log("Estudio validado:", updated[studyIndex]);
  };

  const allStudiesValidated = () =>
    studiesResults.length > 0 &&
    studiesResults.every((s) => s.parametros.every((p) => p.validado));

  const handleSaveDraft = () => {
    console.log("Guardando borrador:", {
      ordenId: selectedOrder.id,
      resultados: studiesResults,
      estado: "EN_PROCESO",
    });
    alert("Borrador guardado exitosamente.");
  };

  const handleCompleteOrder = () => {
    if (!allStudiesValidated()) {
      alert("Debe validar todos los estudios antes de completar la orden.");
      return;
    }

    console.log("Completando orden:", {
      ordenId: selectedOrder.id,
      resultados: studiesResults,
      estado: "COMPLETADA",
      fechaProcesamiento: new Date().toISOString(),
    });

    alert(
      "Orden completada exitosamente. Puede generar el PDF y enviar al paciente."
    );
  };

  const handleSendEmail = () => {
    if (!allStudiesValidated()) {
      alert("Debe completar la orden antes de enviar los resultados.");
      return;
    }
    setEmailData({
      to: getPatientInfo(selectedOrder).email || "",
      subject: `Resultados de Laboratorio - Orden #${selectedOrder.id
        .toString()
        .padStart(5, "0")}`,
      body: "",
    });
    setShowEmailModal(true);
  };

  const handleEmailSend = () => {
    console.log("Generando PDF y enviando email:", {
      ...emailData,
      orden: selectedOrder,
      resultados: studiesResults,
    });
    alert(`PDF generado y enviado a ${emailData.to}`);
    setShowEmailModal(false);
  };

  if (!selectedOrder) {
    return (
      <div className="capture-empty-state">
        <AlertCircle className="empty-icon" />
        <p className="empty-text">Seleccione una orden para capturar resultados</p>
        <button onClick={() => setActiveView("orders")} className="btn btn-primary">
          Ver Órdenes
        </button>
      </div>
    );
  }

  return (
    <div className="capture-results-page">
      {/* Header */}
      <div className="capture-header">
        <div className="capture-header-content">
          <button
            onClick={() => {
              setSelectedOrder(null);
              setActiveView("orders");
            }}
            className="btn-back"
          >
            <ArrowLeft className="btn-icon-size" /> Cambiar Orden
          </button>
          <div>
            <h2 className="page-title">Captura de Resultados</h2>
            <p className="capture-subtitle">
              Orden #{selectedOrder.id.toString().padStart(5, "0")} -{" "}
              {getPatientInfo(selectedOrder).name}
            </p>
          </div>
        </div>
        <button onClick={handleSendEmail} disabled={!allStudiesValidated()} className="btn btn-secondary">
          <Send className="btn-icon-size" /> Generar PDF y Enviar
        </button>
      </div>

      {/* Estudios */}
      <div className="card">
        <div className="section-header">
          <h3 className="section-title">Resultados de Estudios Actuales</h3>
          <div className="validation-status">
            <span className="validation-count">
              {studiesResults.filter((s) =>
                s.parametros.every((p) => p.validado)
              ).length}/{studiesResults.length} validados
            </span>
          </div>
        </div>

        <div className="results-accordion">
          {studiesResults.map((study, studyIndex) => {
            const isExpanded = expandedIndex === studyIndex;

            return (
              <div key={study.id} className={`accordion-item ${isExpanded ? "expanded" : ""}`}>
                {/* Header */}
                <div
                  className="accordion-header"
                  onClick={() => !study.parametros.every((p) => p.validado) && toggleExpand(studyIndex)}
                  style={{ cursor: study.parametros.every((p) => p.validado) ? "default" : "pointer" }}
                >
                  <div className="accordion-header-content">
                    <div className="accordion-title-section">
                      <h4 className="result-parameter">{study.estudio.name}</h4>
                      {study.parametros.every((p) => p.validado) ? (
                        <span className="result-badge result-validated">
                          <CheckCircle className="badge-icon" /> Validado
                        </span>
                      ) : (
                        <span className="result-badge result-pending">
                          <AlertCircle className="badge-icon" /> Pendiente
                        </span>
                      )}
                    </div>
                  </div>

                  {!study.parametros.every((p) => p.validado) && (
                    <button className="accordion-toggle" onClick={(e) => { e.stopPropagation(); toggleExpand(studyIndex); }}>
                      {isExpanded ? <ChevronUp className="toggle-icon" /> : <ChevronDown className="toggle-icon" />}
                    </button>
                  )}
                </div>

                {/* Expanded View */}
                {isExpanded && !study.parametros.every((p) => p.validado) && (
                  <div className="accordion-body">
                    {study.parametros.map((param, paramIndex) => {
                      const inRange = param.valor ? isInRange(param.valor, param.minValue, param.maxValue) : null;
                      return (
                        <div key={param.id} className="accordion-form">
                          <h5 className="param-name">{param.name}</h5>
                          <div className="form-row">
                            <div className="form-field">
                              <label className="label">Valor Obtenido *</label>
                              <div className="input-with-unit">
                                <input
                                  type="text"
                                  value={param.valor}
                                  onChange={(e) => handleParamChange(studyIndex, paramIndex, "valor", e.target.value)}
                                  placeholder="Ej: 95"
                                  className="input"
                                />
                                <span className="unit-display">{param.unidad}</span>
                              </div>
                            </div>

                            <div className="form-field">
                              <label className="label">Rango de Referencia</label>
                              <div className="range-display">
                                <input type="text" value={param.minValue} disabled className="input input-small input-readonly" />
                                <span className="range-separator">-</span>
                                <input type="text" value={param.maxValue} disabled className="input input-small input-readonly" />
                                <span className="unit-display">{param.unidad}</span>
                              </div>
                            </div>

                            <div className="form-field">
                              <label className="label">Notas Técnicas</label>
                              <textarea
                                rows="2"
                                value={param.notas_tecnicas}
                                onChange={(e) => handleParamChange(studyIndex, paramIndex, "notas_tecnicas", e.target.value)}
                                placeholder="Observaciones técnicas del parámetro..."
                                className="textarea"
                              />
                            </div>

                            <div className="form-field">
                              <span className={`status-display ${inRange === null ? "status-empty" : inRange ? "status-normal" : "status-abnormal"}`}>
                                {inRange === null ? "-" : inRange ? "✓ Normal" : "⚠ Fuera de rango"}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    <div className="accordion-actions">
                      <button onClick={() => toggleExpand(studyIndex)} className="btn btn-gray btn-small">Cancelar</button>
                      <button onClick={() => handleValidateStudy(studyIndex)} className="btn btn-primary btn-small">
                        <CheckCircle className="btn-icon-size" /> Validar Estudio
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="capture-actions">
        <button onClick={handleSaveDraft} className="btn btn-gray">
          <Save className="btn-icon-size" /> Guardar Borrador
        </button>

        <button onClick={handleCompleteOrder} disabled={!allStudiesValidated()} className="btn btn-primary">
          <FileText className="btn-icon-size" /> Completar Orden
        </button>
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Generar PDF y Enviar Resultados</h3>
              <button onClick={() => setShowEmailModal(false)} className="modal-close">×</button>
            </div>
            <div className="modal-body">
              <div className="form-field">
                <label className="label"><Mail className="label-icon" /> Destinatario</label>
                <input type="email" value={emailData.to} onChange={(e) => setEmailData({ ...emailData, to: e.target.value })} className="input" placeholder="correo@ejemplo.com" />
              </div>
              <div className="form-field">
                <label className="label">Asunto</label>
                <input type="text" value={emailData.subject} onChange={(e) => setEmailData({ ...emailData, subject: e.target.value })} className="input" />
              </div>
              <div className="form-field">
                <label className="label">Mensaje</label>
                <textarea rows="6" value={emailData.body} onChange={(e) => setEmailData({ ...emailData, body: e.target.value })} className="textarea" placeholder="Escriba un mensaje personalizado..." />
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowEmailModal(false)} className="btn btn-gray">Cancelar</button>
              <button onClick={handleEmailSend} disabled={!emailData.to || !emailData.subject} className="btn btn-primary">
                <Send className="btn-icon-size" /> Generar PDF y Enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaptureResults;
