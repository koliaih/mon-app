import React from 'react';
import './Filtre.css';
import { TASK_STATUS } from '../../constants/taskEnums';

function Filtre({ filters, onFilterChange }) {
  const toggleStatusFilter = (status) => {
    const newStatuses = filters.statuses.includes(status)
      ? filters.statuses.filter(s => s !== status)
      : [...filters.statuses, status];
    onFilterChange({ ...filters, statuses: newStatuses });
  };

  return (
    <div className="filtre-section">
      <div className="filtre-group">
        <label className="filtre-label">Filtrer par etat:</label>
        <div className="filtre-buttons">
          {Object.values(TASK_STATUS).map(status => (
            <button
              key={status}
              className={`filtre-btn ${filters.statuses.includes(status) ? 'active' : ''}`}
              onClick={() => toggleStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Filtre;

