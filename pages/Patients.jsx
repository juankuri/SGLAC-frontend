import React, { useState } from 'react';
import PatientSearchFilters from '../components/PatientSearchFilters';
import PatientStats from '../components/PatientStats';
import PatientTable from '../components/PatientTable';
import PatientForm from '../components/PatientForm';
import PatientDetails from '../components/PatientDetails';
import { 
  filterPatients, 
  getPatientStats, 
  generateRecordNumber,
  getEmptyPatientForm 
} from '../services/patientService';
import '../styles/patients.css';

const Patients = ({ pacientes, setPacientes }) => {
  const [view, setView] = useState('list'); // list, register, edit, view
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSex, setFilterSex] = useState('ALL');
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Filter patients
  const filteredPatients = filterPatients(pacientes, searchTerm, filterSex);
  
  // Calculate stats
  const stats = getPatientStats(pacientes);

  // Handle new patient
  const handleNewPatient = () => {
    setView('register');
  };

  // Handle save new patient
  const handleSaveNewPatient = (patientData) => {
    const newPatient = {
      id: pacientes.length + 1,
      usuarioId: 100 + pacientes.length + 1,
      numeroExpediente: generateRecordNumber(pacientes),
      ...patientData,
      fechaRegistro: new Date().toISOString(),
      ultimaVisita: null,
      ordenesTotal: 0,
      activo: true
    };

    setPacientes([...pacientes, newPatient]);
    setView('list');
  };

  // Handle edit patient
  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setView('edit');
  };

  // Handle update patient
  const handleUpdatePatient = (updatedData) => {
    const updatedPatients = pacientes.map(p =>
      p.id === selectedPatient.id ? { ...p, ...updatedData } : p
    );
    setPacientes(updatedPatients);
    setSelectedPatient({ ...selectedPatient, ...updatedData });
    setView('view');
  };

  // Handle view patient
  const handleViewPatient = (patient) => {
    setSelectedPatient(patient);
    setView('view');
  };

  // Handle cancel
  const handleCancel = () => {
    setSelectedPatient(null);
    setView('list');
  };

  return (
    <div className="patients-page">
      {view === 'list' && (
        <div className="space-y-6">
          {/* Search and Filters */}
          <PatientSearchFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterSex={filterSex}
            setFilterSex={setFilterSex}
            onNewPatient={handleNewPatient}
          />

          {/* Stats Section */}
          {/* <div className="stats-card">
            <PatientStats stats={stats} />
          </div> */}

          {/* Patient Table */}
          <PatientTable
            patients={filteredPatients}
            onViewPatient={handleViewPatient}
            onEditPatient={handleEditPatient}
          />
        </div>
      )}

      {view === 'register' && (
        <PatientForm
          patient={getEmptyPatientForm()}
          onSave={handleSaveNewPatient}
          onCancel={handleCancel}
          isEdit={false}
          generatedRecordNumber={generateRecordNumber(pacientes)}
        />
      )}

      {view === 'edit' && selectedPatient && (
        <PatientForm
          patient={selectedPatient}
          onSave={handleUpdatePatient}
          onCancel={handleCancel}
          isEdit={true}
        />
      )}

      {view === 'view' && selectedPatient && (
        <PatientDetails
          patient={selectedPatient}
          onEdit={() => setView('edit')}
          onClose={handleCancel}
        />
      )}
    </div>
  );
};

export default Patients;