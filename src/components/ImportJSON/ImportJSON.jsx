import React, { useRef } from 'react';
import './ImportJSON.css';

function ImportJSON({ onImport }) {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target.result);

        // Valider la structure du JSON
        if (!jsonData.taches || !Array.isArray(jsonData.taches)) {
          throw new Error('Le JSON doit contenir un tableau "taches"');
        }

        onImport(jsonData);

        // Réinitialiser l'input
        fileInputRef.current.value = '';
      } catch (error) {
        alert(`Erreur lors de l'import: ${error.message}`);
        fileInputRef.current.value = '';
      }
    };

    reader.onerror = () => {
      alert('Erreur lors de la lecture du fichier');
      fileInputRef.current.value = '';
    };

    reader.readAsText(file);
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <button
        className="import-button"
        onClick={handleClick}
        title="Importer un fichier JSON avec les tâches et dossiers"
      >
        Importer JSON
      </button>
    </>
  );
}

export default ImportJSON;

