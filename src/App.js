import './App.css';
import './App.css';
import { useState, useEffect } from "react";
import Todo from './components/Todo/Todo';
import backupData from './backup.JSON';

function App() {
  const [tasks, setTasks] = useState([]);
  const [folders, setFolders] = useState([]);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Charger les données au démarrage
  useEffect(() => {
    if (!dataLoaded) {
      const savedTasks = localStorage.getItem('tasks');
      const savedFolders = localStorage.getItem('folders');

      // Si localStorage contient des données valides, les utiliser
      if (savedTasks && savedFolders && savedTasks !== '[]' && savedFolders !== '[]') {
        try {
          const parsedTasks = JSON.parse(savedTasks);
          const parsedFolders = JSON.parse(savedFolders);

          if (parsedTasks.length > 0 && parsedFolders.length > 0) {
            setTasks(parsedTasks);
            setFolders(parsedFolders);
            setDataLoaded(true);
            return;
          }
        } catch (error) {
          console.error('Erreur parsing localStorage:', error);
        }
      }

      // Sinon charger depuis le backup
      loadBackupData();
    }
  }, [dataLoaded]);

  // Sauvegarder les tâches et dossiers dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('folders', JSON.stringify(folders));
  }, [folders]);

  const loadBackupData = () => {
    try {
      console.log('Backup data chargé:', backupData);

      if (backupData && backupData.taches && backupData.taches.length > 0) {
        // Créer une map des relations tâche-dossier
        const taskFolderMap = {};
        if (backupData.relations) {
          backupData.relations.forEach(relation => {
            if (!taskFolderMap[relation.tache]) {
              taskFolderMap[relation.tache] = [];
            }
            taskFolderMap[relation.tache].push(relation.dossier);
          });
        }

        // Convertir les données du backup au format attendu
        const convertedTasks = backupData.taches.map(task => ({
          id: task.id,
          title: task.title,
          description: task.description || '',
          date_creation: task.date_creation,
          date_echeance: task.date_echeance,
          etat: task.etat,
          folder_ids: taskFolderMap[task.id] || [],
          equipiers: task.equipiers ? task.equipiers.map(eq => typeof eq === 'string' ? eq : eq.name) : []
        }));

        // Convertir les dossiers
        const convertedFolders = backupData.dossiers ? backupData.dossiers.map(folder => ({
          id: folder.id,
          title: folder.title,
          description: folder.description || '',
          color: folder.color || 'gray',
          icon: folder.icon || '',
          type: folder.type || ''
        })) : [];

        console.log('Tâches converties:', convertedTasks.length);
        console.log('Dossiers convertis:', convertedFolders.length);

        setTasks(convertedTasks);
        setFolders(convertedFolders);
        setDataLoaded(true);
      } else {
        console.warn('Pas de tâches trouvées dans le backup');
        setTasks([]);
        setFolders([]);
        setDataLoaded(true);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du backup:', error);
      setTasks([]);
      setFolders([]);
      setDataLoaded(true);
    }
  };

  const handleReset = () => {
    if (window.confirm('Êtes-vous sûr(e) ? Toutes les données seront réinitialisées.')) {
      localStorage.removeItem('tasks');
      localStorage.removeItem('folders');
      loadBackupData();
      setShowResetConfirm(false);
    }
  };

  return (
    <div className="app">
      {showResetConfirm && (
        <div className="reset-modal-overlay">
          <div className="reset-modal">
            <h2>Reinitialiser l'application ?</h2>
            <p>Cette action supprimera toutes les taches et dossiers actuels.</p>
            <div className="reset-modal-buttons">
              <button onClick={handleReset} className="btn-confirm-reset">Oui, reinitialiser</button>
              <button onClick={() => setShowResetConfirm(false)} className="btn-cancel-reset">Annuler</button>
            </div>
          </div>
        </div>
      )}

      <div className="app-controls">
        <button
          onClick={() => setShowResetConfirm(true)}
          className="btn-control"
          title="Reinitialiser les données"
        >
          Reinitialiser
        </button>
      </div>

      <Todo initialTasks={tasks} initialFolders={folders} />
    </div>
  );
}

export default App;

