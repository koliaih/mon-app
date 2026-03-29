// États possibles d'une tâche
export const TASK_STATUS = {
  NOUVEAU: "Nouveau",
  EN_ATTENTE: "En attente",
  EN_COURS: "En cours",
  REUSSI: "Réussi",
  ABANDONNE: "Abandonné"
};

// Liste d'états terminés
export const COMPLETED_STATES = [TASK_STATUS.REUSSI, TASK_STATUS.ABANDONNE];

// Couleurs disponibles pour les dossiers
export const FOLDER_COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA07A",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E2",
  "#F8B88B",
  "#52C41A"
];

// Pictogrammes disponibles
export const FOLDER_ICONS = [
  "F",
  "D",
  "L",
  "T",
  "S",
  "R",
  "I",
  "W",
  "P",
  "M"
];

// Critères de tri
export const SORT_OPTIONS = {
  DATE_CREATION_ASC: "creation-asc",
  DATE_CREATION_DESC: "creation-desc",
  DATE_ECHEANCE_ASC: "echeance-asc",
  DATE_ECHEANCE_DESC: "echeance-desc",
  NOM_ASC: "nom-asc",
  NOM_DESC: "nom-desc"
};

