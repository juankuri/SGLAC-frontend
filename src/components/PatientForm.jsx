import React, { useState, useEffect } from 'react'
import { User, Mail, Phone, Calendar, AlertCircle } from 'lucide-react'
import "../styles/form.css";
import '../styles/patients.css'

export default function PatientForm({ patient = {}, onSave, onCancel, isEdit = false, generatedRecordNumber }) {
  const [form, setForm] = useState({
    nombres: '',
    primerApellido: '',
    segundoApellido: '',
    email: '',
    phoneNumber: '',
    fechaNacimiento: '',
    sexo: ''
  })

  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  useEffect(() => {
    if (patient) setForm(prev => ({ ...prev, ...patient }))
  }, [patient])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    validateField(name, form[name])
  }

  const validateField = (name, value) => {
    let error = ''
    switch (name) {
      case 'nombres':
      case 'primerApellido':
        if (!value.trim()) error = 'Campo obligatorio'
        break
      case 'email':
        if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Formato de email inválido'
        break
      case 'phoneNumber':
        if (value && !/^\d{10}$/.test(value.replace(/\D/g, ''))) error = 'Debe contener 10 dígitos'
        break
      case 'fechaNacimiento':
        if (value) {
          const birthDate = new Date(value)
          const age = new Date().getFullYear() - birthDate.getFullYear()
          if (age < 0 || age > 120) error = 'Fecha inválida'
        }
        break
      default: break
    }
    setErrors(prev => ({ ...prev, [name]: error }))
    return error === ''
  }

  const validateForm = () => {
    const requiredFields = ['nombres', 'primerApellido']
    let valid = true
    requiredFields.forEach(f => {
      if (!validateField(f, form[f])) valid = false
    })
    return valid
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setTouched(Object.keys(form).reduce((acc, key) => ({ ...acc, [key]: true }), {}))
    if (validateForm() && onSave) onSave(form)
  }

  return (
    <form className="patient-form card" onSubmit={handleSubmit} noValidate>
      <div className="form-header">
        <h3 className="form-title">
          <User className="form-title-icon" />
          {isEdit ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
        </h3>
      </div>

      {!isEdit && generatedRecordNumber && (
        <div className="record-number-display">
          <p className="record-label">Número de Expediente</p>
          <p className="record-number">{generatedRecordNumber}</p>
          <p className="record-note">Se asignará automáticamente al guardar</p>
        </div>
      )}

      {isEdit && patient.recordNumber && (
        <div className="record-number-readonly">
          <p className="record-label">Número de Expediente</p>
          <p className="record-number">{patient.recordNumber}</p>
        </div>
      )}

      {/* Información Personal */}
      <div className="form-section">
        <h4 className="section-title">
          <User className="section-icon" />
          Información Personal
        </h4>

        <div className="form-grid form-grid-3">
          {['nombres','primerApellido','segundoApellido'].map(field => (
            <div className="form-field" key={field}>
              <label className="label">
                {field === 'nombres' ? 'Nombres' : field === 'primerApellido' ? 'Primer Apellido' : 'Segundo Apellido'}
                {field !== 'segundoApellido' && <span className="required-mark">*</span>}
              </label>
              <input
                name={field}
                value={form[field]}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`input ${errors[field] && touched[field] ? 'input-error' : ''}`}
                placeholder={`Ej: ${field === 'nombres' ? 'Juan Carlos' : field === 'primerApellido' ? 'García' : 'López'}`}
              />
              {errors[field] && touched[field] && (
                <span className="error-message" role="alert">
                  <AlertCircle className="error-icon" />
                  {errors[field]}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="form-grid form-grid-2">
          <div className="form-field">
            <label className="label">Sexo</label>
            <select name="sexo" value={form.sexo} onChange={handleChange} className="select">
              <option value="">Seleccionar...</option>
              <option value="MASCULINO">Masculino</option>
              <option value="FEMENINO">Femenino</option>
            </select>
          </div>

          <div className="form-field">
            <label className="label">Fecha de Nacimiento</label>
            <input
              name="fechaNacimiento"
              type="date"
              value={form.fechaNacimiento}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`input ${errors.fechaNacimiento && touched.fechaNacimiento ? 'input-error' : ''}`}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.fechaNacimiento && touched.fechaNacimiento && (
              <span className="error-message" role="alert">
                <AlertCircle className="error-icon" />
                {errors.fechaNacimiento}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Contacto */}
      <div className="form-section">
        <h4 className="section-title">
          <Mail className="section-icon" />
          Información de Contacto
        </h4>
        <div className="form-grid form-grid-2">
          {['email','phoneNumber'].map(field => (
            <div className="form-field" key={field}>
              <label className="label">{field === 'email' ? 'Correo Electrónico' : 'Teléfono'}</label>
              <input
                name={field}
                type={field==='email'?'email':'tel'}
                value={form[field]}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`input ${errors[field] && touched[field] ? 'input-error' : ''}`}
                placeholder={field==='email'?'ejemplo@correo.com':'(272) 123-4567'}
                maxLength={field==='phoneNumber'?10:undefined}
              />
              {errors[field] && touched[field] && (
                <span className="error-message" role="alert">
                  <AlertCircle className="error-icon" />
                  {errors[field]}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Acciones */}
      <div className="form-actions">
        <button type="button" onClick={onCancel} className="btn btn-gray">Cancelar</button>
        <button type="submit" className="btn btn-primary">{isEdit?'Guardar Cambios':'Registrar Paciente'}</button>
      </div>

      <p className="form-required-note">
        <span className="required-mark">*</span> Campos obligatorios
      </p>
    </form>
  )
}
