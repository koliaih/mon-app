// Utilitaires pour la gestion des données
import { COMPLETED_STATES } from '../constants/taskEnums';

// Charger les données du backup
export const loadBackupData = () => {
  try {
    const backupData = require('../backup.JSON');
    return backupData;
  } catch (error) {
    console.error('Erreur lors du chargement du backup:', error);
    return null;
  }
};

// Vérifier si une tâche est terminée
export const isTaskCompleted = (task) => {
  return COMPLETED_STATES.includes(task.etat);
};

// Filtrer les tâches actives (non terminées)
export const getActiveTasks = (tasks) => {
  return tasks.filter(task => !isTaskCompleted(task));
};

// Formater une date
export const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

// Formater une date avec heure
export const formatDateTime = (dateString) => {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${minutes}`;
};

// Vérifier si une date d'échéance est dépassée depuis une semaine
export const isOverdueByWeek = (dateEcheance) => {
  const deadline = new Date(dateEcheance);
  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  return deadline < oneWeekAgo;
};

// Trier les tâches selon le critère
export const sortTasks = (tasks, sortType) => {
  const sorted = [...tasks];

  switch (sortType) {
    case "nom-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "nom-desc":
      sorted.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "creation-asc":
      sorted.sort((a, b) => new Date(a.date_creation) - new Date(b.date_creation));
      break;
    case "creation-desc":
      sorted.sort((a, b) => new Date(b.date_creation) - new Date(a.date_creation));
      break;
    case "echeance-asc":
      sorted.sort((a, b) => new Date(a.date_echeance) - new Date(b.date_echeance));
      break;
    case "echeance-desc":
      sorted.sort((a, b) => new Date(b.date_echeance) - new Date(a.date_echeance));
      break;
    default:
      break;
  }

  return sorted;
};

// Importer et convertir les données du JSON
export const convertImportedData = (jsonData) => {
  try {
    if (!jsonData.taches || !Array.isArray(jsonData.taches)) {
      throw new Error('Le JSON doit contenir un tableau "taches"');
    }

    // Créer une map des relations tâche-dossier
    const taskFolderMap = {};
    if (jsonData.relations) {
      jsonData.relations.forEach(relation => {
        if (!taskFolderMap[relation.tache]) {
          taskFolderMap[relation.tache] = [];
        }
        taskFolderMap[relation.tache].push(relation.dossier);
      });
    }

    // Convertir les tâches
    const convertedTasks = jsonData.taches.map(task => ({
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
    const convertedFolders = jsonData.dossiers ? jsonData.dossiers.map(folder => ({
      id: folder.id,
      title: folder.title,
      description: folder.description || '',
      color: folder.color || 'gray',
      icon: folder.icon || '',
      type: folder.type || ''
    })) : [];

    return {
      tasks: convertedTasks,
      folders: convertedFolders,
      success: true
    };
  } catch (error) {
    console.error('Erreur lors de la conversion des données:', error);
    return {
      success: false,
      error: error.message
    };
  }
};
