import React, { useState } from "react";
import { Plus, User } from "lucide-react";
import PatientStats from "../components/PatientStats";
import PatientSearchFilters from "../components/PatientSearchFilters";
import PatientTable from "../components/PatientTable";
import PatientForm from "../components/PatientForm";
import PatientDetails from "../components/PatientDetails";
import patientApi from "../services/patientApi";
import { filterPatients } from "../services/patientService";
import "../styles/main.css";
import "../styles/patients.css";

const Patients = ({ pacientes, setPacientes, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSex, setFilterSex] = useState("ALL");
  const [showForm, setShowForm] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const filteredPatients = filterPatients(pacientes, searchTerm, filterSex);

  const handleCreatePatient = () => {
    setSelectedPatient(null);
    setIsEditing(false);
    setShowForm(true);
    setShowDetails(false);
    setError(null);
  };

  const handleEditPatient = (patient) => {
    setSelectedPatient(patient);
    setIsEditing(true);
    setShowForm(true);
    setShowDetails(false);
    setError(null);
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setShowDetails(true);
    setShowForm(false);
  };

  const handleSavePatient = async (patientData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      if (isEditing && selectedPatient) {
        const updated = await patientApi.update(
          selectedPatient.id,
          patientData
        );

        setPacientes(
          pacientes.map((p) => (p.id === selectedPatient.id ? updated : p))
        );
      } else {
        let payload = patientData;

        if (!patientData.user) {
          const names = patientData.nombres || patientData.name || "";
          const lastname =
            patientData.primerApellido || patientData.lastname || "";
          payload = {
            user: {
              names,
              lastname,
              username: names.trim().replace(/\s+/g, ''),
              email: patientData.email,
              phoneNumber: patientData.phoneNumber,
              roleId: 1, 
              sex: patientData.sexo || patientData.gender || undefined,
              dateOfBirth:
                patientData.fechaNacimiento || patientData.dateOfBirth,
            },
            recordNumber: patientData.recordNumber || `PAT-${Date.now()}`,
          };
        } else if (payload.user && !payload.user.roleId) {
          payload.user.roleId = 1;
        }

        const newPatient = await patientApi.create(payload);

        setPacientes([...pacientes, newPatient]);
      }

      setShowForm(false);
      setSelectedPatient(null);
      setIsEditing(false);

      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      console.error("Error saving patient:", err);
      setError(err.message || "Error al guardar el paciente");
      setIsSubmitting(false);
    } finally {
      if (!error) {
        setIsSubmitting(false);
      }
    }
  };

  const handleDeletePatient = async (patientId) => {
    if (!window.confirm("¿Está seguro de eliminar este paciente?")) {
      return;
    }

    try {
      await patientApi.delete(patientId);

      setPacientes(pacientes.filter((p) => p.id !== patientId));
      setShowDetails(false);
      setSelectedPatient(null);

      if (onRefresh) {
        await onRefresh();
      }
    } catch (err) {
      console.error("Error deleting patient:", err);
      alert(err.message || "Error al eliminar el paciente");
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setSelectedPatient(null);
    setIsEditing(false);
    setError(null);
  };

  const handleBackFromDetails = () => {
    setShowDetails(false);
    setSelectedPatient(null);
  };

  if (showForm) {
    return (
      <>
        {error && (
          <div
            style={{
              padding: "12px",
              marginBottom: "20px",
              backgroundColor: "#fee",
              color: "#c33",
              borderRadius: "4px",
            }}
          >
            {error}
          </div>
        )}
        <PatientForm
          patient={selectedPatient}
          onSave={handleSavePatient}
          onCancel={handleCancelForm}
          isEdit={isEditing}
          isSubmitting={isSubmitting}
        />
      </>
    );
  }

  if (showDetails && selectedPatient) {
    return (
      <PatientDetails
        patient={selectedPatient}
        onBack={handleBackFromDetails}
        onEdit={() => handleEditPatient(selectedPatient)}
        onDelete={() => handleDeletePatient(selectedPatient.id)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="patients-header">
        <h2 className="page-title">Gestión de Pacientes</h2>
        <button onClick={handleCreatePatient} className="btn btn-primary">
          <Plus className="btn-icon-size" />
          Nuevo Paciente
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div
          style={{
            padding: "12px",
            marginBottom: "20px",
            backgroundColor: "#fee",
            color: "#c33",
            borderRadius: "4px",
          }}
        >
          {error}
        </div>
      )}

      {/* Search & Filters */}
      <PatientSearchFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filterSex={filterSex}
        setFilterSex={setFilterSex}
      />

      {/* Patient Table */}
      <PatientTable
        patients={filteredPatients}
        onViewDetails={handleViewDetails}
        onEdit={handleEditPatient}
        onDelete={handleDeletePatient}
      />
    </div>
  );
};

export default Patients;
