import React from 'react';
import { Search, Filter, ChevronDown, Plus } from 'lucide-react';
import '../styles/searchFilters.css';

const PatientSearchFilters = ({ 
  searchTerm, 
  setSearchTerm, 
  filterSex, 
  setFilterSex,
  onNewPatient 
}) => {
  return (
    <div className="search-filters-container">
      <div className="search-filters-grid">
        {/* Search Input */}
        <div className="search-input-wrapper">
          <div className="input-icon">
            <Search className="input-icon-svg" />
            <input
              type="text"
              placeholder="Buscar por nombre, apellido, expediente o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input"
            />
          </div>
        </div>

        {/* Sex Filter */}
        <div className="filter-select-wrapper">
          <div className="select-icon-wrapper">
            <Filter className="select-icon-left" />
            <select
              value={filterSex}
              onChange={(e) => setFilterSex(e.target.value)}
              className="select"
            >
              <option value="ALL">Todos los sexos</option>
              <option value="MASCULINO">Masculino</option>
              <option value="FEMENINO">Femenino</option>
            </select>
            <ChevronDown className="select-icon-right" />
          </div>
        </div>

        {/* New Patient Button */}
        <div className="new-patient-btn-wrapper">
          <button onClick={onNewPatient} className="btn btn-primary btn-new-patient">
            <Plus className="btn-icon-svg" />
            Nuevo Paciente
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientSearchFilters;