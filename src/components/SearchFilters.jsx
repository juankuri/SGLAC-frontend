import React from 'react';
import { Search, Filter } from 'lucide-react';
import '../styles/searchFilters.css';

const SearchFilters = ({ searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  return (
    <div className="card search-filters">
      <div className="search-filters-grid">
        <div className="input-icon">
          <Search />
          <input
            type="text"
            placeholder="Buscar por nombre, apellido o expediente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input"
          />
        </div>
        
        <div className="input-icon">
          <Filter />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="select"
          >
            <option value="ALL">Todos los estados</option>
            <option value="PENDING">Pendiente</option>
            <option value="IN_PROGRESS">En Proceso</option>
            <option value="COMPLETED">Completada</option>
            <option value="SENT">Enviada</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default SearchFilters;