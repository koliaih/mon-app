import React, { useState } from 'react';
import './FolderForm.css';
import { FOLDER_ICONS } from '../../constants/taskEnums';

function FolderForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = React.useState({
    title: '',
    description: '',
    color: 'gray',
    icon: FOLDER_ICONS[0]
  });

  const [errors, setErrors] = React.useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim() || formData.title.trim().length < 3) {
      newErrors.title = 'Le titre doit contenir au moins 3 caractères';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        ...formData,
        id: Date.now()
      });
    }
  };

  return (
    <form className="folder-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Titre * (min. 3 caractères)</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Saisissez le titre du dossier"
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
          rows="3"
        />
      </div>

      <div className="form-row">

        <div className="form-group">
          <label htmlFor="icon">Pictogramme</label>
          <div className="icon-picker">
            <button
              type="button"
              className={`icon-option ${formData.icon === '' ? 'selected' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, icon: '' }))}
            >
              Aucun
            </button>
            {FOLDER_ICONS.map(icon => (
              <button
                key={icon}
                type="button"
                className={`icon-option ${formData.icon === icon ? 'selected' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, icon }))}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="form-preview">
        <span className="preview-label">Aperçu:</span>
        <span className="preview-folder" style={{ color: formData.color }}>
          {formData.icon} {formData.title || 'Mon dossier'}
        </span>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-submit">Créer le dossier</button>
        <button type="button" onClick={onCancel} className="btn-cancel">Annuler</button>
      </div>
    </form>
  );
}

export default FolderForm;

