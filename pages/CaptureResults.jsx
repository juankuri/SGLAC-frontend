import React, { useState, useEffect } from 'react';
import { ArrowLeft, Edit, Save, CheckCircle, Send, Mail, AlertCircle } from 'lucide-react';
import '../styles/captureResults.css';

const CaptureResults = ({ 
  ordenes, 
  ordenesEstudio, 
  resultados, 
  selectedOrder, 
  setSelectedOrder,
  setActiveView 
}) => {
  const [results, setResults] = useState([]);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailData, setEmailData] = useState({
    to: '',
    subject: '',
    body: ''
  });

  // Get studies for selected order
  const ordenesParaCaptura = selectedOrder 
    ? ordenesEstudio.filter(oe => oe.orden_id === selectedOrder.id)
    : [];

  // Initialize results when order is selected
  useEffect(() => {
    if (selectedOrder) {
      const initialResults = ordenesParaCaptura.map(ordenEstudio => {
        const estudio = selectedOrder.estudios.find(e => e.id === ordenEstudio.estudio_id);
        const existingResult = resultados.find(r => r.orden_estudio_id === ordenEstudio.id);

        return existingResult || {
          id: null,
          orden_estudio_id: ordenEstudio.id,
          parametro: estudio?.nombre || '',
          valor: '',
          unidad: 'mg/dL',
          valor_ref_min: 0,
          valor_ref_max: 100,
          notas_tecnicas: '',
          validado: false,
          fecha: new Date().toISOString().split('T')[0]
        };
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

  // Check if value is in range
  const isInRange = (value, min, max) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return null;
    return numValue >= min && numValue <= max;
  };

  // Validate all results are filled
  const validateResults = () => {
    return results.every(result => result.valor && result.valor.trim() !== '');
  };

  // Save as draft
  const handleSaveDraft = () => {
    if (!validateResults()) {
      alert('Por favor, complete todos los valores antes de guardar.');
      return;
    }

    console.log('Guardando borrador:', {
      ordenId: selectedOrder.id,
      resultados: results.map(r => ({ ...r, validado: false })),
      estado: 'EN_PROCESO'
    });

    alert('Borrador guardado exitosamente.');
  };

  // Complete and validate
  const handleComplete = () => {
    if (!validateResults()) {
      alert('Por favor, complete todos los valores antes de validar.');
      return;
    }

    console.log('Completando orden:', {
      ordenId: selectedOrder.id,
      resultados: results.map(r => ({ ...r, validado: true })),
      estado: 'COMPLETADA',
      fechaProcesamiento: new Date().toISOString()
    });

    alert('Orden completada y validada exitosamente.');
  };

  // Prepare email
  const handleSendEmail = () => {
    setEmailData({
      to: selectedOrder.paciente.email || '',
      subject: `Resultados de Laboratorio - Orden #${selectedOrder.id.toString().padStart(5, '0')}`,
      body: ''
    });
    setShowEmailModal(true);
  };

  // Send email
  const handleEmailSend = () => {
    console.log('Enviando email:', emailData);
    alert(`Email enviado a ${emailData.to}`);
    setShowEmailModal(false);
  };

  if (!selectedOrder) {
    return (
      <div className="capture-empty-state">
        <AlertCircle className="empty-icon" />
        <p className="empty-text">Seleccione una orden para capturar resultados</p>
        <button 
          onClick={() => setActiveView('orders')}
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
              setActiveView('orders');
            }}
            className="btn-back"
          >
            <ArrowLeft className="btn-icon-size" />
            Cambiar Orden
          </button>
          <div>
            <h2 className="page-title">Captura de Resultados</h2>
            <p className="capture-subtitle">
              Orden #{selectedOrder.id.toString().padStart(5, '0')} - {selectedOrder.paciente.nombre} {selectedOrder.paciente.apellido}
            </p>
          </div>
        </div>
        <button 
          onClick={handleSendEmail}
          className="btn btn-secondary"
        >
          <Send className="btn-icon-size" />
          Enviar Resultados
        </button>
      </div>

      {/* Current Results Section */}
      <div className="card">
        <h3 className="section-title">Resultados de Estudios Actuales</h3>
        
        <div className="current-results-list">
          {results.map((result, index) => {
            const inRange = result.valor ? isInRange(result.valor, result.valor_ref_min, result.valor_ref_max) : null;
            
            return (
              <div key={index} className="result-card">
                <div className="result-card-header">
                  <div className="result-card-title-section">
                    <h4 className="result-parameter">{result.parametro}</h4>
                    {result.validado ? (
                      <span className="result-badge result-validated">Validado</span>
                    ) : (
                      <span className="result-badge result-pending">Sin validar</span>
                    )}
                  </div>
                  <button className="btn-icon-edit">
                    <Edit className="edit-icon" />
                  </button>
                </div>

                <div className="result-card-content">
                  <div className="result-info-grid">
                    <div className="result-info-item">
                      <p className="result-label">Valor</p>
                      <input
                        type="text"
                        value={result.valor}
                        onChange={(e) => handleResultChange(index, 'valor', e.target.value)}
                        placeholder="Ej: 95"
                        className="input result-input"
                      />
                      <p className="result-unit">{result.unidad}</p>
                    </div>

                    <div className="result-info-item">
                      <p className="result-label">Rango de Referencia</p>
                      <p className="result-value-static">
                        {result.valor_ref_min} - {result.valor_ref_max} {result.unidad}
                      </p>
                    </div>

                    <div className="result-info-item">
                      <p className="result-label">Estado</p>
                      {inRange === null ? (
                        <span className="result-status result-empty">-</span>
                      ) : inRange ? (
                        <span className="result-status result-normal">✓ Normal</span>
                      ) : (
                        <span className="result-status result-abnormal">⚠ Fuera de rango</span>
                      )}
                    </div>
                  </div>

                  <div className="result-notes-section">
                    <label className="result-label">Notas Técnicas</label>
                    <textarea
                      rows="2"
                      value={result.notas_tecnicas}
                      onChange={(e) => handleResultChange(index, 'notas_tecnicas', e.target.value)}
                      placeholder="Observaciones técnicas..."
                      className="textarea result-textarea"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="capture-actions">
        <button
          onClick={handleSaveDraft}
          disabled={!validateResults()}
          className="btn btn-gray"
        >
          <Save className="btn-icon-size" />
          Guardar Borrador
        </button>
        
        <button
          onClick={handleComplete}
          disabled={!validateResults()}
          className="btn btn-primary"
        >
          <CheckCircle className="btn-icon-size" />
          Completar y Validar
        </button>
      </div>

      {/* Email Modal */}
      {showEmailModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Enviar Resultados por Email</h3>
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
                  onChange={(e) => setEmailData({...emailData, to: e.target.value})}
                  className="input"
                  placeholder="correo@ejemplo.com"
                />
              </div>

              <div className="form-field">
                <label className="label">Asunto</label>
                <input
                  type="text"
                  value={emailData.subject}
                  onChange={(e) => setEmailData({...emailData, subject: e.target.value})}
                  className="input"
                />
              </div>

              <div className="form-field">
                <label className="label">Mensaje</label>
                <textarea
                  rows="6"
                  value={emailData.body}
                  onChange={(e) => setEmailData({...emailData, body: e.target.value})}
                  className="textarea"
                  placeholder="Escriba un mensaje personalizado para el paciente..."
                />
              </div>

              <div className="email-note">
                <AlertCircle className="note-icon" />
                <p className="note-text">
                  Los resultados se adjuntarán como PDF. Funcionalidad de generación de PDF pendiente de implementación.
                </p>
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
                Enviar Email
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaptureResults;