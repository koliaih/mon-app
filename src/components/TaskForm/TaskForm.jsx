import React, { useState } from 'react';
import './TaskForm.css';
import { TASK_STATUS } from '../../constants/taskEnums';

function TaskForm({ folders, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date_echeance: '',
    etat: TASK_STATUS.NOUVEAU,
    folder_id: null,
    equipiers: []
  });

  const [equipeInput, setEquipeInput] = useState('');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim() || formData.title.trim().length < 5) {
      newErrors.title = 'Le titre doit contenir au moins 5 caractères';
    }

    if (!formData.date_echeance) {
      newErrors.date_echeance = 'La date d\'échéance est obligatoire';
    } else {
      const selectedDate = new Date(formData.date_echeance);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        newErrors.date_echeance = 'La date d\'échéance ne peut pas être dans le passé';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'folder_id' ? (value === '' ? null : Number(value)) : value
    }));
  };

  const handleAddEquipier = () => {
    if (equipeInput.trim()) {
      setFormData(prev => ({
        ...prev,
        equipiers: [...prev.equipiers, equipeInput.trim()]
      }));
      setEquipeInput('');
    }
  };

  const handleRemoveEquipier = (index) => {
    setFormData(prev => ({
      ...prev,
      equipiers: prev.equipiers.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        ...formData,
        date_creation: new Date().toISOString().split('T')[0],
        id: Date.now()
      });
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Titre * (min. 5 caractères)</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Saisissez le titre de la tâche"
          className={errors.title ? 'input-error' : ''}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Saisissez une description (optionnel)"
          rows="4"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="date_echeance">Date d'échéance *</label>
          <input
            type="date"
            id="date_echeance"
            name="date_echeance"
            value={formData.date_echeance}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            className={errors.date_echeance ? 'input-error' : ''}
          />
          {errors.date_echeance && <span className="error-message">{errors.date_echeance}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="etat">Statut</label>
          <select
            id="etat"
            name="etat"
            value={formData.etat}
            onChange={handleChange}
          >
            {Object.values(TASK_STATUS).map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="folder_id">Dossier (optionnel)</label>
        <select
          id="folder_id"
          name="folder_id"
          value={formData.folder_id || ''}
          onChange={handleChange}
        >
          <option value="">Sans dossier</option>
          {folders && folders.map(folder => (
            <option key={folder.id} value={folder.id}>
              {folder.icon} {folder.title}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Équipiers</label>
        <div className="equipier-input">
          <input
            type="text"
            value={equipeInput}
            onChange={(e) => setEquipeInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddEquipier())}
            placeholder="Ajoutez un nom et appuyez sur Entrée"
          />
          <button type="button" onClick={handleAddEquipier} className="btn-add-equipier">
            Ajouter
          </button>
        </div>

        {formData.equipiers.length > 0 && (
          <div className="equipiers-list">
            {formData.equipiers.map((equipier, index) => (
              <div key={index} className="equipier-tag">
                <span>{equipier}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveEquipier(index)}
                  className="btn-remove-equipier"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">Créer la tâche</button>
        <button type="button" onClick={onCancel} className="btn-cancel">Annuler</button>
      </div>
    </form>
  );
}

export default TaskForm;

