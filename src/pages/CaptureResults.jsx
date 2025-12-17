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
  ordenes,
  ordenesEstudio,
  resultados,
  selectedOrder,
  setSelectedOrder,
  setActiveView,
}) => {
  const [results, setResults] = useState([]);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState({
    to: "",
    subject: "",
    body: "",
  });

  // Get studies for selected order
  const ordenesParaCaptura = selectedOrder
    ? ordenesEstudio.filter((oe) => oe.orden_id === selectedOrder.id)
    : [];

  const getPatientInfo = (order) => {
    if (!order) return { name: "—", email: "" };
    if (order.paciente) {
      const p = order.paciente;
      const name = `${p.nombre || ""} ${p.apellido || ""}`.trim();
      return { name: name || "—", email: p.email || "" };
    }
    if (order.patient) {
      const p = order.patient;
      let name = "";
      if (p.fullName) name = p.fullName;
      else if (p.user)
        name = `${p.user.names || ""} ${p.user.lastname || ""}`.trim();
      const email = p.user?.email || p.email || "";
      return { name: name || "—", email };
    }
    return { name: "—", email: "" };
  };

  // Initialize results when order is selected
  useEffect(() => {
    if (selectedOrder) {
      const initialResults = ordenesParaCaptura.map((ordenEstudio) => {
        // Support legacy 'estudios' array or backend 'studies' array
        const estudio =
          (selectedOrder.estudios &&
            selectedOrder.estudios.find(
              (e) => e.id === ordenEstudio.estudio_id
            )) ||
          (selectedOrder.studies &&
            selectedOrder.studies.find(
              (s) =>
                s.id === ordenEstudio.estudio_id ||
                (s.study && s.study.id === ordenEstudio.estudio_id)
            )) ||
          null;

        const existingResult = resultados.find(
          (r) => r.orden_estudio_id === ordenEstudio.id
        );

        const parametroName =
          estudio?.nombre || estudio?.study?.name || estudio?.name || "";

        return (
          existingResult || {
            id: null,
            orden_estudio_id: ordenEstudio.id,
            parametro: parametroName,
            valor: "",
            unidad: "mg/dL",
            valor_ref_min: 70,
            valor_ref_max: 100,
            notas_tecnicas: "",
            validado: false,
            fecha: new Date().toISOString().split("T")[0],
          }
        );
      });
      setResults(initialResults);
    }
  }, [selectedOrder, ordenesEstudio, resultados]);

  // Handle result change
  const handleResultChange = (index, field, value) => {
    const newResults = [...results];
    newResults[index][field] = value;
    setResults(newResults);
  };

  // Toggle expand/collapse
  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Check if value is in range
  const isInRange = (value, min, max) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return null;
    return numValue >= min && numValue <= max;
  };

  // Validate individual study
  const handleValidateStudy = (index) => {
    const result = results[index];

    if (!result.valor || result.valor.trim() === "") {
      alert("Por favor, ingrese un valor antes de validar.");
      return;
    }

    const newResults = [...results];
    newResults[index].validado = true;
    setResults(newResults);
    setExpandedIndex(null);

    console.log("Estudio validado:", newResults[index]);
  };

  // Check if all studies are validated
  const allStudiesValidated = () => {
    return results.length > 0 && results.every((r) => r.validado);
  };

  // Save as draft
  const handleSaveDraft = () => {
    console.log("Guardando borrador:", {
      ordenId: selectedOrder.id,
      resultados: results,
      estado: "EN_PROCESO",
    });

    alert("Borrador guardado exitosamente.");
  };

  // Complete order
  const handleCompleteOrder = () => {
    if (!allStudiesValidated()) {
      alert("Debe validar todos los estudios antes de completar la orden.");
      return;
    }

    console.log("Completando orden:", {
      ordenId: selectedOrder.id,
      resultados: results,
      estado: "COMPLETADA",
      fechaProcesamiento: new Date().toISOString(),
    });

    alert(
      "Orden completada exitosamente. Puede proceder a generar el PDF y enviar al paciente."
    );
  };

  // Prepare email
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

  // Send email
  const handleEmailSend = () => {
    console.log("Generando PDF y enviando email:", {
      ...emailData,
      orden: selectedOrder,
      resultados: results,
    });

    alert(`PDF generado y enviado a ${emailData.to}`);
    setShowEmailModal(false);
  };

  if (!selectedOrder) {
    return (
      <div className="capture-empty-state">
        <AlertCircle className="empty-icon" />
        <p className="empty-text">
          Seleccione una orden para capturar resultados
        </p>
        <button
          onClick={() => setActiveView("orders")}
          className="btn btn-primary"
        >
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
            <ArrowLeft className="btn-icon-size" />
            Cambiar Orden
          </button>
          <div>
            <h2 className="page-title">Captura de Resultados</h2>
            <p className="capture-subtitle">
              Orden #{selectedOrder.id.toString().padStart(5, "0")} -{" "}
              {getPatientInfo(selectedOrder).name}
            </p>
          </div>
        </div>
        <button
          onClick={handleSendEmail}
          disabled={!allStudiesValidated()}
          className="btn btn-secondary"
        >
          <Send className="btn-icon-size" />
          Generar PDF y Enviar
        </button>
      </div>

      {/* Current Results Section */}
      <div className="card">
        <div className="section-header">
          <h3 className="section-title">Resultados de Estudios Actuales</h3>
          <div className="validation-status">
            <span className="validation-count">
              {results.filter((r) => r.validado).length}/{results.length}{" "}
              validados
            </span>
          </div>
        </div>

        <div className="results-accordion">
          {results.map((result, index) => {
            const inRange = result.valor
              ? isInRange(
                  result.valor,
                  result.valor_ref_min,
                  result.valor_ref_max
                )
              : null;
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                className={`accordion-item ${isExpanded ? "expanded" : ""}`}
              >
                {/* Compact View */}
                <div
                  className="accordion-header"
                  onClick={() => !result.validado && toggleExpand(index)}
                  style={{ cursor: result.validado ? "default" : "pointer" }}
                >
                  <div className="accordion-header-content">
                    <div className="accordion-title-section">
                      <h4 className="result-parameter">{result.parametro}</h4>
                      {result.validado ? (
                        <span className="result-badge result-validated">
                          <CheckCircle className="badge-icon" />
                          Validado
                        </span>
                      ) : (
                        <span className="result-badge result-pending">
                          <AlertCircle className="badge-icon" />
                          Pendiente
                        </span>
                      )}
                    </div>

                    <div className="accordion-info-row">
                      <div className="info-compact">
                        <span className="info-compact-label">Valor:</span>
                        <span className="info-compact-value">
                          {result.valor || "-"}{" "}
                          {result.valor ? result.unidad : ""}
                        </span>
                      </div>

                      <div className="info-compact">
                        <span className="info-compact-label">Rango:</span>
                        <span className="info-compact-value">
                          {result.valor_ref_min} - {result.valor_ref_max}{" "}
                          {result.unidad}
                        </span>
                      </div>

                      <div className="info-compact">
                        <span className="info-compact-label">Estado:</span>
                        {inRange === null ? (
                          <span className="status-compact status-empty">-</span>
                        ) : inRange ? (
                          <span className="status-compact status-normal">
                            ✓ Normal
                          </span>
                        ) : (
                          <span className="status-compact status-abnormal">
                            ⚠ Fuera de rango
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {!result.validado && (
                    <button
                      className="accordion-toggle"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(index);
                      }}
                    >
                      {isExpanded ? (
                        <ChevronUp className="toggle-icon" />
                      ) : (
                        <ChevronDown className="toggle-icon" />
                      )}
                    </button>
                  )}
                </div>

                {/* Expanded View */}
                {isExpanded && !result.validado && (
                  <div className="accordion-body">
                    <div className="accordion-form">
                      <div className="form-row">
                        <div className="form-field">
                          <label className="label">Valor Obtenido *</label>
                          <div className="input-with-unit">
                            <input
                              type="text"
                              value={result.valor}
                              onChange={(e) =>
                                handleResultChange(
                                  index,
                                  "valor",
                                  e.target.value
                                )
                              }
                              placeholder="Ej: 95"
                              className="input"
                            />
                            <span className="unit-display">
                              {result.unidad}
                            </span>
                          </div>
                        </div>

                        <div className="form-field">
                          <label className="label">Rango de Referencia</label>
                          <div className="range-display">
                            <input
                              type="text"
                              value={result.valor_ref_min}
                              disabled
                              className="input input-small input-readonly"
                            />
                            <span className="range-separator">-</span>
                            <input
                              type="text"
                              value={result.valor_ref_max}
                              disabled
                              className="input input-small input-readonly"
                            />
                            <span className="unit-display">
                              {result.unidad}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="form-field">
                        <label className="label">Notas Técnicas</label>
                        <textarea
                          rows="3"
                          value={result.notas_tecnicas}
                          onChange={(e) =>
                            handleResultChange(
                              index,
                              "notas_tecnicas",
                              e.target.value
                            )
                          }
                          placeholder="Observaciones técnicas del estudio..."
                          className="textarea"
                        />
                      </div>

                      <div className="accordion-actions">
                        <button
                          onClick={() => toggleExpand(index)}
                          className="btn btn-gray btn-small"
                        >
                          Cancelar
                        </button>
                        <button
                          onClick={() => handleValidateStudy(index)}
                          disabled={!result.valor || result.valor.trim() === ""}
                          className="btn btn-primary btn-small"
                        >
                          <CheckCircle className="btn-icon-size" />
                          Validar Estudio
                        </button>
                      </div>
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
          <Save className="btn-icon-size" />
          Guardar Borrador
        </button>

        <button
          onClick={handleCompleteOrder}
          disabled={!allStudiesValidated()}
          className="btn btn-primary"
        >
          <FileText className="btn-icon-size" />
          Completar Orden
        </button>
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Generar PDF y Enviar Resultados</h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="modal-close"
              >
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="form-field">
                <label className="label">
                  <Mail className="label-icon" />
                  Destinatario
                </label>
                <input
                  type="email"
                  value={emailData.to}
                  onChange={(e) =>
                    setEmailData({ ...emailData, to: e.target.value })
                  }
                  className="input"
                  placeholder="correo@ejemplo.com"
                />
              </div>

              <div className="form-field">
                <label className="label">Asunto</label>
                <input
                  type="text"
                  value={emailData.subject}
                  onChange={(e) =>
                    setEmailData({ ...emailData, subject: e.target.value })
                  }
                  className="input"
                />
              </div>

              <div className="form-field">
                <label className="label">Mensaje</label>
                <textarea
                  rows="6"
                  value={emailData.body}
                  onChange={(e) =>
                    setEmailData({ ...emailData, body: e.target.value })
                  }
                  className="textarea"
                  placeholder="Escriba un mensaje personalizado para el paciente..."
                />
              </div>

              <div className="email-note">
                <AlertCircle className="note-icon" />
                <div>
                  <p className="note-text">
                    <strong>
                      Se generará un PDF con los siguientes datos:
                    </strong>
                  </p>
                  <ul className="note-list">
                    <li>Información del paciente</li>
                    <li>Resultados de todos los estudios validados</li>
                    <li>Rangos de referencia</li>
                    <li>Fecha de procesamiento</li>
                  </ul>
                  <p className="note-text-small">
                    El PDF se adjuntará automáticamente al correo electrónico.
                  </p>
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button
                onClick={() => setShowEmailModal(false)}
                className="btn btn-gray"
              >
                Cancelar
              </button>
              <button
                onClick={handleEmailSend}
                disabled={!emailData.to || !emailData.subject}
                className="btn btn-primary"
              >
                <Send className="btn-icon-size" />
                Generar PDF y Enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaptureResults;
