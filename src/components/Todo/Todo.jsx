import React, { useState } from 'react';
import './Todo.css';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import Modal from '../Modal/Modal';
import TaskForm from '../TaskForm/TaskForm';
import FolderForm from '../FolderForm/FolderForm';
import Filtre from '../Filtre/Filtre';
import Tri from '../Tri/Tri';
import List from '../List/List';
import { COMPLETED_STATES, SORT_OPTIONS } from '../../constants/taskEnums';
import { sortTasks, isTaskCompleted, convertImportedData } from '../../utils/dataUtils';

function Todo({ initialTasks, initialFolders }) {
  const [tasks, setTasks] = useState(initialTasks || []);
  const [folders, setFolders] = useState(initialFolders || []);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [selectedFolderId, setSelectedFolderId] = useState(null);

  const [sortType, setSortType] = useState(SORT_OPTIONS.DATE_ECHEANCE_ASC);
  const [filters, setFilters] = useState({
    statuses: [],
    folders: []
  });

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [viewMode, setViewMode] = useState('tasks');

  // Calculer les statistiques
  const totalTasks = tasks.length;
  const activeTasks = tasks.filter(t => !isTaskCompleted(t)).length;
  const tasksByStatus = {};

  Object.values(COMPLETED_STATES).forEach(state => {
    tasksByStatus[state] = tasks.filter(t => t.etat === state).length;
  });
  ['Nouveau', 'En attente', 'En cours'].forEach(state => {
    if (!COMPLETED_STATES.includes(state)) {
      tasksByStatus[state] = tasks.filter(t => t.etat === state).length;
    }
  });

  // Filtrer les tâches
  const getFilteredTasks = () => {
    let filtered = [...tasks];

    // Si un dossier est sélectionné, afficher uniquement ses tâches
    if (selectedFolderId !== null) {
      filtered = filtered.filter(t =>
        (t.folder_ids && t.folder_ids.includes(selectedFolderId)) ||
        t.folder_id === selectedFolderId
      );
    } else {
      // Par défaut, afficher les tâches actives (non terminées)
      if (filters.statuses.length === 0) {
        filtered = filtered.filter(t => !isTaskCompleted(t));
      } else {
        filtered = filtered.filter(t => filters.statuses.includes(t.etat));
      }

      // Filtrer par dossier si sélectionné
      if (filters.folders.length > 0) {
        filtered = filtered.filter(t => {
          const hasFolder = (t.folder_ids && t.folder_ids.some(id => filters.folders.includes(id))) ||
                           filters.folders.includes(t.folder_id) ||
                           (filters.folders.includes(null) && !t.folder_id && (!t.folder_ids || t.folder_ids.length === 0));
          return hasFolder;
        });
      }
    }

    // Trier
    return sortTasks(filtered, sortType);
  };

  const filteredTasks = getFilteredTasks();

  // Gestion des tâches
  const handleAddTask = (newTask) => {
    setTasks([...tasks, newTask]);
    setShowTaskModal(false);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Êtes-vous sûr(e) de vouloir supprimer cette tâche ?')) {
      setTasks(tasks.filter(t => t.id !== taskId));
      if (selectedTaskId === taskId) {
        setSelectedTaskId(null);
      }
    }
  };

  const handleStatusChange = (taskId, newStatus) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, etat: newStatus } : task
    ));
  };

  const handleEditTask = (taskId, editData) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, ...editData } : task
    ));
  };

  // Gestion des dossiers
  const handleAddFolder = (newFolder) => {
    setFolders([...folders, newFolder]);
    setShowFolderModal(false);
  };

  const handleDeleteFolder = (folderId) => {
    if (window.confirm('Êtes-vous sûr(e) de vouloir supprimer ce dossier ?')) {
      setFolders(folders.filter(f => f.id !== folderId));
      setTasks(tasks.map(task => {
        const updatedTask = { ...task };
        if (updatedTask.folder_id === folderId) {
          updatedTask.folder_id = null;
        }
        if (updatedTask.folder_ids) {
          updatedTask.folder_ids = updatedTask.folder_ids.filter(id => id !== folderId);
        }
        return updatedTask;
      }));
    }
  };

  const handleImportJSON = (jsonData) => {
    const result = convertImportedData(jsonData);

    if (!result.success) {
      alert(`Erreur lors de l'import: ${result.error}`);
      return;
    }

    // Demander confirmation avant d'importer
    const confirmImport = window.confirm(
      `Cela va importer ${result.tasks.length} tâche(s) et ${result.folders.length} dossier(s). Continuer ?`
    );

    if (confirmImport) {
      setTasks(result.tasks);
      setFolders(result.folders);
      setSelectedTaskId(null);
      setSelectedFolderId(null);
      alert('Import réussi !');
    }
  };

  return (
    <div className="todo-app">
      <Header
        totalTasks={totalTasks}
        activeTasks={activeTasks}
        tasksByStatus={tasksByStatus}
        onImport={handleImportJSON}
        tasks={tasks}
        folders={folders}
      />

      <div className="todo-body">
        <div className="todo-sidebar">
          <div className="view-switcher">
            <button
              className={`view-btn ${viewMode === 'tasks' ? 'active' : ''}`}
              onClick={() => setViewMode('tasks')}
            >
              Taches
            </button>
            <button
              className={`view-btn ${viewMode === 'folders' ? 'active' : ''}`}
              onClick={() => setViewMode('folders')}
            >
              Dossiers
            </button>
          </div>

          {viewMode === 'folders' && (
            <div className="folders-section">
              <h3>Mes Dossiers</h3>
              <div className="folders-list">
                {folders.map(folder => {
                  const tasksInFolder = tasks.filter(t =>
                    (t.folder_ids && t.folder_ids.includes(folder.id)) ||
                    t.folder_id === folder.id
                  ).length;
                  return (
                    <div
                      key={folder.id}
                      className={`folder-item ${selectedFolderId === folder.id ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedFolderId(selectedFolderId === folder.id ? null : folder.id);
                        setViewMode('tasks');
                      }}
                    >
                      <span className="folder-info">
                        <span className="folder-icon">{folder.icon}</span>
                        <span className="folder-name">{folder.title}</span>
                        <span className="folder-count">({tasksInFolder})</span>
                      </span>
                      <button
                        className="btn-delete-folder"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteFolder(folder.id);
                        }}
                        title="Supprimer"
                      >
                        X
                      </button>
                    </div>
                  );
                })}
              </div>
              {folders.length === 0 && (
                <p className="no-items">Aucun dossier créé</p>
              )}
            </div>
          )}
        </div>

        <div className="todo-main">
          {viewMode === 'tasks' && (
            <>
              {selectedFolderId && (
                <div className="folder-header">
                  <button
                    className="btn-back-folders"
                    onClick={() => setSelectedFolderId(null)}
                  >
                    ← Retour
                  </button>
                  <h2 className="folder-title">
                    {folders.find(f => f.id === selectedFolderId)?.icon} {folders.find(f => f.id === selectedFolderId)?.title}
                  </h2>
                </div>
              )}
              <Tri sortType={sortType} onSortChange={setSortType} />
              <Filtre filters={filters} onFilterChange={setFilters} />
              <List
                tasks={filteredTasks}
                folders={folders}
                onTaskClick={setSelectedTaskId}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
                onEdit={handleEditTask}
                selectedTaskId={selectedTaskId}
              />
            </>
          )}
        </div>
      </div>

      <Footer
        onAddTask={() => setShowTaskModal(true)}
        onAddFolder={() => setShowFolderModal(true)}
      />

      <Modal
        isOpen={showTaskModal}
        title="Créer une nouvelle tâche"
        onClose={() => setShowTaskModal(false)}
      >
        <TaskForm
          folders={folders}
          onSubmit={handleAddTask}
          onCancel={() => setShowTaskModal(false)}
        />
      </Modal>

      <Modal
        isOpen={showFolderModal}
        title="Créer un nouveau dossier"
        onClose={() => setShowFolderModal(false)}
      >
        <FolderForm
          onSubmit={handleAddFolder}
          onCancel={() => setShowFolderModal(false)}
        />
      </Modal>
    </div>
  );
}

export default Todo;

