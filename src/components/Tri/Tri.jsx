import React from 'react';
import './Tri.css';
import { SORT_OPTIONS } from '../../constants/taskEnums';

function Tri({ sortType, onSortChange }) {
  return (
    <div className="tri-section">
      <label htmlFor="sort-select" className="tri-label">Trier par:</label>
      <select
        id="sort-select"
        value={sortType}
        onChange={(e) => onSortChange(e.target.value)}
        className="tri-select"
      >
        <option value={SORT_OPTIONS.DATE_ECHEANCE_ASC}>Date d'échéance (proche)</option>
        <option value={SORT_OPTIONS.DATE_ECHEANCE_DESC}>Date d'échéance (loin)</option>
        <option value={SORT_OPTIONS.DATE_CREATION_ASC}>Création (ancien)</option>
        <option value={SORT_OPTIONS.DATE_CREATION_DESC}>Création (récent)</option>
        <option value={SORT_OPTIONS.NOM_ASC}>Nom (A-Z)</option>
        <option value={SORT_OPTIONS.NOM_DESC}>Nom (Z-A)</option>
      </select>
    </div>
  );
}

export default Tri;

