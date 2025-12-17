import React, { useState, useEffect } from 'react'
import { User, Mail, Phone, Calendar, MapPin, Hash, AlertCircle, Info, } from 'lucide-react'
import { Contact } from 'lucide-react';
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
		sexo: '',
		direccion: '',
		codigoPostal: '',
		ciudad: '',
		estado: ''
	})

	const [errors, setErrors] = useState({})
	const [touched, setTouched] = useState({})

	useEffect(() => {
		if (patient) setForm(prev => ({ ...prev, ...patient }))
	}, [patient])

	const handleChange = (e) => {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
		
		// Limpiar error cuando el usuario empieza a escribir
		if (errors[name]) {
			setErrors(prev => ({ ...prev, [name]: '' }))
		}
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
				if (!value.trim()) {
					error = 'Campo obligatorio'
				}
				break
			case 'email':
				if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
					error = 'Formato de email inválido'
				}
				break
			case 'phoneNumber':
				if (value && !/^\d{10}$/.test(value.replace(/\D/g, ''))) {
					error = 'Debe contener 10 dígitos'
				}
				break
			case 'fechaNacimiento':
				if (value) {
					const birthDate = new Date(value)
					const today = new Date()
					const age = today.getFullYear() - birthDate.getFullYear()
					if (age < 0 || age > 120) {
						error = 'Fecha inválida'
					}
				}
				break
			case 'codigoPostal':
				if (value && !/^\d{5}$/.test(value)) {
					error = 'Debe contener 5 dígitos'
				}
				break
			default:
				break
		}

		setErrors(prev => ({ ...prev, [name]: error }))
		return error === ''
	}

	const validateForm = () => {
		const newErrors = {}
		
		if (!form.nombres.trim()) newErrors.nombres = 'Campo obligatorio'
		if (!form.primerApellido.trim()) newErrors.primerApellido = 'Campo obligatorio'
		
		setErrors(newErrors)
		return Object.keys(newErrors).length === 0
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		
		// Marcar todos los campos como tocados
		const allTouched = Object.keys(form).reduce((acc, key) => {
			acc[key] = true
			return acc
		}, {})
		setTouched(allTouched)

		if (validateForm() && onSave) {
			onSave(form)
		}
	}

	return (
		<form className="patient-form card" onSubmit={handleSubmit} noValidate>
			<div className="form-header">
				<h3 className="form-title">
					<User className="form-title-icon" />
					{isEdit ? 'Editar Paciente' : 'Registrar Nuevo Paciente'}
				</h3>
			</div>

			{/* Número de Expediente */}
			{!isEdit && generatedRecordNumber && (
				<div className="record-number-display">
					<p className="record-label">Número de Expediente</p>
					<p className="record-number">{generatedRecordNumber}</p>
					<p className="record-note">
						{/* <Info className="info-icon" /> */}
						Este número se asignará automáticamente al guardar
					</p>
				</div>
			)}

			{isEdit && patient.numeroExpediente && (
				<div className="record-number-readonly">
					<p className="record-label">Número de Expediente</p>
					<p className="record-number">{patient.numeroExpediente}</p>
				</div>
			)}

			{/* Información Personal */}
			<div className="form-section">
				<h4 className="section-title">
					<User className="section-icon" />
					Información Personal
				</h4>
				
				<div className="form-grid form-grid-3">
					<div className="form-field">
						<label className="label">
							Nombres <span className="required-mark">*</span>
						</label>
						<input
							name="nombres"
							value={form.nombres}
							onChange={handleChange}
							onBlur={handleBlur}
							className={`input ${errors.nombres && touched.nombres ? 'input-error' : ''}`}
							placeholder="Ej: Juan Carlos"
							required
							aria-required="true"
							aria-invalid={errors.nombres && touched.nombres ? 'true' : 'false'}
							aria-describedby={errors.nombres && touched.nombres ? 'nombres-error' : undefined}
						/>
						{errors.nombres && touched.nombres && (
							<span className="error-message" id="nombres-error" role="alert">
								<AlertCircle className="error-icon" />
								{errors.nombres}
							</span>
						)}
					</div>

					<div className="form-field">
						<label className="label">
							Primer Apellido <span className="required-mark">*</span>
						</label>
						<input
							name="primerApellido"
							value={form.primerApellido}
							onChange={handleChange}
							onBlur={handleBlur}
							className={`input ${errors.primerApellido && touched.primerApellido ? 'input-error' : ''}`}
							placeholder="Ej: García"
							required
							aria-required="true"
							aria-invalid={errors.primerApellido && touched.primerApellido ? 'true' : 'false'}
							aria-describedby={errors.primerApellido && touched.primerApellido ? 'primerApellido-error' : undefined}
						/>
						{errors.primerApellido && touched.primerApellido && (
							<span className="error-message" id="primerApellido-error" role="alert">
								<AlertCircle className="error-icon" />
								{errors.primerApellido}
							</span>
						)}
					</div>

					<div className="form-field">
						<label className="label">Segundo Apellido</label>
						<input
							name="segundoApellido"
							value={form.segundoApellido}
							onChange={handleChange}
							className="input"
							placeholder="Ej: López"
						/>
					</div>
				</div>

				<div className="form-grid form-grid-2">
					<div className="form-field">
						<label className="label">Sexo</label>
						<select
							name="sexo"
							value={form.sexo}
							onChange={handleChange}
							className="select"
						>
							<option value="">Seleccionar...</option>
							<option value="MASCULINO">Masculino</option>
							<option value="FEMENINO">Femenino</option>
						</select>
					</div>

					<div className="form-field">
						<label className="label">
							Fecha de Nacimiento
						</label>
						<input
							name="fechaNacimiento"
							value={form.fechaNacimiento}
							onChange={handleChange}
							onBlur={handleBlur}
							type="date"
							className={`input ${errors.fechaNacimiento && touched.fechaNacimiento ? 'input-error' : ''}`}
							max={new Date().toISOString().split('T')[0]}
							aria-invalid={errors.fechaNacimiento && touched.fechaNacimiento ? 'true' : 'false'}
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

			{/* Información de Contacto */}
			<div className="form-section">
				<h4 className="section-title">
					<Mail className="section-icon" />
					Información de Contacto
				</h4>
				
				<div className="form-grid form-grid-2">
					<div className="form-field">
						<label className="label">
							Correo Electrónico
						</label>
						<input
							name="email"
							value={form.email}
							onChange={handleChange}
							onBlur={handleBlur}
							type="email"
							className={`input ${errors.email && touched.email ? 'input-error' : ''}`}
							placeholder="ejemplo@correo.com"
							aria-invalid={errors.email && touched.email ? 'true' : 'false'}
						/>
						{errors.email && touched.email && (
							<span className="error-message" role="alert">
								<AlertCircle className="error-icon" />
								{errors.email}
							</span>
						)}
					</div>

					<div className="form-field">
						<label className="label">
							Teléfono
						</label>
						<input
							name="phoneNumber"
							value={form.phoneNumber}
							onChange={handleChange}
							onBlur={handleBlur}
							type="tel"
							className={`input ${errors.phoneNumber && touched.phoneNumber ? 'input-error' : ''}`}
							placeholder="(272) 123-4567"
							maxLength="10"
							aria-invalid={errors.phoneNumber && touched.phoneNumber ? 'true' : 'false'}
						/>
						{errors.phoneNumber && touched.phoneNumber && (
							<span className="error-message" role="alert">
								<AlertCircle className="error-icon" />
								{errors.phoneNumber}
							</span>
						)}
					</div>
				</div>
			</div>

			{/* Dirección */}
			{/* <div className="form-section">
				<h4 className="section-title">
					<MapPin className="section-icon" />
					Dirección
				</h4>
				
				<div className="form-field">
					<label className="label">Calle y Número</label>
					<input
						name="direccion"
						value={form.direccion}
						onChange={handleChange}
						className="input"
						placeholder="Ej: Av. Principal #123"
					/>
				</div>

				<div className="form-grid form-grid-3">
					<div className="form-field">
						<label className="label">Ciudad</label>
						<input
							name="ciudad"
							value={form.ciudad}
							onChange={handleChange}
							className="input"
							placeholder="Ej: Orizaba"
						/>
					</div>

					<div className="form-field">
						<label className="label">Estado</label>
						<input
							name="estado"
							value={form.estado}
							onChange={handleChange}
							className="input"
							placeholder="Ej: Veracruz"
						/>
					</div>

					<div className="form-field">
						<label className="label">
							<Hash className="label-icon" />
							Código Postal
						</label>
						<input
							name="codigoPostal"
							value={form.codigoPostal}
							onChange={handleChange}
							onBlur={handleBlur}
							className={`input ${errors.codigoPostal && touched.codigoPostal ? 'input-error' : ''}`}
							placeholder="94300"
							maxLength="5"
							aria-invalid={errors.codigoPostal && touched.codigoPostal ? 'true' : 'false'}
						/>
						{errors.codigoPostal && touched.codigoPostal && (
							<span className="error-message" role="alert">
								<AlertCircle className="error-icon" />
								{errors.codigoPostal}
							</span>
						)}
					</div>
				</div>
			</div> */}

			{/* Acciones */}
			<div className="form-actions">
				<button type="button" onClick={onCancel} className="btn btn-gray">
					Cancelar
				</button>
				<button type="submit" className="btn btn-primary">
					{isEdit ? 'Guardar Cambios' : 'Registrar Paciente'}
				</button>
			</div>

			<p className="form-required-note">
				<span className="required-mark">*</span> Campos obligatorios
			</p>
		</form>
	)
}