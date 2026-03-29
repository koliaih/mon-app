import React, { useState } from 'react';
import './TaskItem.css';
import { formatDate } from '../../utils/dataUtils';

function TaskItem({ task, folders, onTaskClick, onDelete, onStatusChange, onEdit, isSelected }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: task.title,
    description: task.description,
    date_echeance: task.date_echeance,
    folder_id: task.folder_id
  });

  const folder = task.folder_id ? folders.find(f => f.id === task.folder_id) : null;
  const firstFolders = folder ? [folder] : [];

  const handleEdit = () => {
    if (isEditing) {
      // Valider que la date n'est pas dans le passé
      const selectedDate = new Date(editData.date_echeance);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate < today) {
        alert('La date d\'échéance ne peut pas être dans le passé');
        return;
      }

      onEdit(task.id, editData);
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleCancel = () => {
    setEditData({
      title: task.title,
      description: task.description,
      date_echeance: task.date_echeance,
      folder_id: task.folder_id
    });
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: name === 'folder_id' ? (value === '' ? null : Number(value)) : value
    }));
  };

  return (
    <div
      className={`task-item ${isSelected ? 'selected' : ''}`}
      onClick={() => !isEditing && onTaskClick(task.id)}
    >
      <div className="task-item-header">
        <div className="task-item-left">
          <button
            className={`btn-expand ${isExpanded ? 'expanded' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            title="Developper/Reduire"
          >
            >
          </button>

          <div className="task-item-main">
            {isEditing ? (
              <input
                type="text"
                name="title"
                value={editData.title}
                onChange={handleChange}
                className="task-title-edit"
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <span className="task-title">{task.title}</span>
            )}

            {!isEditing && <span className="task-date">{formatDate(task.date_echeance)}</span>}

            {!isExpanded && firstFolders.length > 0 && (
              <span className="task-folders">
                {firstFolders.map(f => (
                  <span key={f.id} className="folder-badge">{f.icon} {f.title}</span>
                ))}
              </span>
            )}
          </div>
        </div>

        <div className="task-item-right">
          <select
            value={task.etat}
            onChange={(e) => {
              e.stopPropagation();
              onStatusChange(task.id, e.target.value);
            }}
            className="task-status-select"
            onClick={(e) => e.stopPropagation()}
          >
            <option value="Nouveau">Nouveau</option>
            <option value="En attente">En attente</option>
            <option value="En cours">En cours</option>
            <option value="Réussi">Réussi</option>
            <option value="Abandonné">Abandonné</option>
          </select>

          {!isEditing && (
            <button
              className="btn-delete-task"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task.id);
              }}
            >
              X
            </button>
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="task-item-expanded">
          {isEditing ? (
            <div className="task-edit-section">
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={editData.description}
                  onChange={handleChange}
                  rows="3"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              <div className="form-group">
                <label>Date d'échéance</label>
                <input
                  type="date"
                  name="date_echeance"
                  value={editData.date_echeance}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>

              <div className="form-group">
                <label>Dossier</label>
                <select
                  name="folder_id"
                  value={editData.folder_id || ''}
                  onChange={handleChange}
                  onClick={(e) => e.stopPropagation()}
                >
                  <option value="">Sans dossier</option>
                  {folders && folders.map(folder => (
                    <option key={folder.id} value={folder.id}>
                      {folder.icon} {folder.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="task-edit-buttons">
                <button
                  className="btn-save"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit();
                  }}
                >
                  Enregistrer
                </button>
                <button
                  className="btn-cancel-edit"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCancel();
                  }}
                >
                  Annuler
                </button>
              </div>
            </div>
          ) : (
            <>
              {task.description && (
                <p className="task-description">{task.description}</p>
              )}

              {folder && (
                <div className="folder-display">
                  <span className="folder-label">Dossier:</span>
                  <span className="folder-name">{folder.icon} {folder.title}</span>
                </div>
              )}

              {task.equipiers && task.equipiers.length > 0 && (
                <div className="equipiers-display">
                  <span className="equipiers-label">Equipiers:</span>
                  <div className="equipiers">
                    {task.equipiers.map((eq, idx) => (
                      <span key={idx} className="equipier-badge">{eq}</span>
                    ))}
                  </div>
                </div>
              )}

              <button
                className="btn-edit"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit();
                }}
              >
                Modifier
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TaskItem;

