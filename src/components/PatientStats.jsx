import React from "react";
import "../styles/patientStats.css";
import { getPatientStats } from "../services/patientService";

const PatientStats = ({ stats, patients }) => {
  const computed =
    stats ||
    (patients
      ? getPatientStats(patients)
      : { total: 0, active: 0, male: 0, female: 0 });

  return (
    <div className="patient-stats">
      <div className="stat-item">
        <p className="stat-value stat-total">{computed.total}</p>
        <p className="stat-label">Total Pacientes</p>
      </div>

      <div className="stat-item">
        <p className="stat-value stat-active">{computed.active}</p>
        <p className="stat-label">Activos</p>
      </div>

      <div className="stat-item">
        <p className="stat-value stat-male">{computed.male}</p>
        <p className="stat-label">Masculinos</p>
      </div>

      <div className="stat-item">
        <p className="stat-value stat-female">{computed.female}</p>
        <p className="stat-label">Femeninos</p>
      </div>
    </div>
  );
};

export default PatientStats;
