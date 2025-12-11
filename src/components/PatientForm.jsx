import React, { useState, useEffect } from 'react'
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

	useEffect(() => {
		if (patient) setForm(prev => ({ ...prev, ...patient }))
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [patient])

	const handleChange = (e) => {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (onSave) onSave(form)
	}

	return (
		<form className="patient-form card" onSubmit={handleSubmit}>
			<h3 className="card-title">{isEdit ? 'Editar paciente' : 'Registrar paciente'}</h3>

			<label>
				Nombres
				<input name="nombres" value={form.nombres} onChange={handleChange} />
			</label>

			<label>
				Primer Apellido
				<input name="primerApellido" value={form.primerApellido} onChange={handleChange} />
			</label>

			<label>
				Segundo Apellido
				<input name="segundoApellido" value={form.segundoApellido} onChange={handleChange} />
			</label>

			<label>
				Email
				<input name="email" value={form.email} onChange={handleChange} type="email" />
			</label>

			<label>
				Teléfono
				<input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} />
			</label>

			<label>
				Fecha de Nacimiento
				<input name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} type="date" />
			</label>

			<label>
				Sexo
				<select name="sexo" value={form.sexo} onChange={handleChange}>
					<option value="">--</option>
					<option value="MASCULINO">Masculino</option>
					<option value="FEMENINO">Femenino</option>
				</select>
			</label>

			<label>
				Dirección
				<input name="direccion" value={form.direccion} onChange={handleChange} />
			</label>

			<label>
				Ciudad
				<input name="ciudad" value={form.ciudad} onChange={handleChange} />
			</label>

			<label>
				Estado
				<input name="estado" value={form.estado} onChange={handleChange} />
			</label>

			<label>
				Código Postal
				<input name="codigoPostal" value={form.codigoPostal} onChange={handleChange} />
			</label>

			{!isEdit && (
				<p>Número de expediente: {generatedRecordNumber || '—'}</p>
			)}

			<div className="form-actions">
				<button type="submit" className="btn-primary">Guardar</button>
				<button type="button" onClick={onCancel} className="btn-secondary">Cancelar</button>
			</div>
		</form>
	)
}
