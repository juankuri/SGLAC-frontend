import React, { useState } from "react";
import { Edit, Save, CheckCircle } from "lucide-react";
import "../styles/captureResults.css";

const CaptureResults = ({
  ordenes,
  ordenesEstudio,
  resultados,
  selectedOrder,
  setSelectedOrder,
}) => {
  const [captureForm, setCaptureForm] = useState({
    orden_estudio_id: "",
    parametro: "",
    valor: "",
    notas_tecnicas: "",
  });

  const ordenesParaCaptura = selectedOrder
    ? ordenesEstudio.filter((oe) => oe.orden_id === selectedOrder.id)
    : ordenesEstudio;

  const handleCaptureSubmit = (validar = false) => {
    console.log("Guardando resultado:", { ...captureForm, validado: validar });
    alert(validar ? "Resultado validado y guardado" : "Borrador guardado");
  };

  const isInRange = (value, min, max) => {
    const numValue = parseFloat(value);
    return numValue >= min && numValue <= max;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="capture-header">
        <div>
          <h2 className="page-title">Captura de Resultados</h2>
          {selectedOrder && (
            <p className="capture-subtitle">
              Orden #{selectedOrder.id.toString().padStart(5, "0")} -{" "}
              {selectedOrder.paciente.nombre} {selectedOrder.paciente.apellido}
            </p>
          )}
        </div>
        <button
          onClick={() => setSelectedOrder(null)}
          className="btn-change-order"
        >
          Cambiar Orden
        </button>
      </div>

      {/* Existing Results */}
      {selectedOrder && (
        <div className="card">
          <h3 className="card-title">Resultados Actuales</h3>
          <div className="results-list">
            {resultados
              .filter((r) =>
                ordenesParaCaptura.some((oe) => oe.id === r.orden_estudio_id)
              )
              .map((result) => (
                <div key={result.id} className="result-item">
                  <div className="result-content">
                    <div className="result-header-row">
                      <p className="result-parameter">{result.parametro}</p>
                      {result.validado ? (
                        <span className="result-badge result-badge-validated">
                          Validado
                        </span>
                      ) : (
                        <span className="result-badge result-badge-pending">
                          Sin validar
                        </span>
                      )}
                    </div>

                    <div className="result-details-grid">
                      <div>
                        <p className="result-label">Valor</p>
                        <p className="result-value">
                          {result.valor} {result.unidad}
                        </p>
                      </div>
                      <div>
                        <p className="result-label">Rango de Referencia</p>
                        <p className="result-value">
                          {result.valor_ref_min} - {result.valor_ref_max}{" "}
                          {result.unidad}
                        </p>
                      </div>
                      <div>
                        <p className="result-label">Estado</p>
                        {isInRange(
                          result.valor,
                          result.valor_ref_min,
                          result.valor_ref_max
                        ) ? (
                          <span className="result-status result-status-normal">
                            ✓ Normal
                          </span>
                        ) : (
                          <span className="result-status result-status-abnormal">
                            ⚠ Fuera de rango
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <button className="btn-icon result-edit-btn">
                    <Edit className="result-edit-icon" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* Capture Form */}
      <div className="card">
        <h3 className="card-title">Nuevo Resultado</h3>

        <div className="capture-form">
          <div>
            <label className="label">Estudio</label>
            <select
              className="select"
              value={captureForm.orden_estudio_id}
              onChange={(e) =>
                setCaptureForm({
                  ...captureForm,
                  orden_estudio_id: e.target.value,
                })
              }
            >
              <option value="">Seleccionar estudio...</option>
              {ordenesParaCaptura.map((oe) => {
                const orden = ordenes.find((o) => o.id === oe.orden_id);
                const estudio = orden?.estudios.find(
                  (e) => e.id === oe.estudio_id
                );
                return (
                  <option key={oe.id} value={oe.id}>
                    Orden #{orden?.id} - {estudio?.nombre}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="form-row">
            <div>
              <label className="label">Parámetro</label>
              <input
                type="text"
                placeholder="Ej: Glucosa, Hemoglobina..."
                className="input"
                value={captureForm.parametro}
                onChange={(e) =>
                  setCaptureForm({ ...captureForm, parametro: e.target.value })
                }
              />
            </div>

            <div>
              <label className="label">Valor</label>
              <input
                type="text"
                placeholder="Ej: 95, 14.5..."
                className="input"
                value={captureForm.valor}
                onChange={(e) =>
                  setCaptureForm({ ...captureForm, valor: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="label">Notas Técnicas</label>
            <textarea
              rows="3"
              placeholder="Observaciones o notas sobre el resultado..."
              className="textarea"
              value={captureForm.notas_tecnicas}
              onChange={(e) =>
                setCaptureForm({
                  ...captureForm,
                  notas_tecnicas: e.target.value,
                })
              }
            />
          </div>

          <div className="form-actions">
            <button
              onClick={() => handleCaptureSubmit(false)}
              className="btn btn-gray"
            >
              <Save className="btn-icon-size" />
              Guardar Borrador
            </button>

            <button
              onClick={() => handleCaptureSubmit(true)}
              className="btn btn-primary"
            >
              <CheckCircle className="btn-icon-size" />
              Validar y Guardar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptureResults;
