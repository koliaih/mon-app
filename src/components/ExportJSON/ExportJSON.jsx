import React from 'react';
import './ExportJSON.css';

function ExportJSON({ tasks, folders }) {
    const handleExport = () => {
        if (tasks.length === 0 && folders.length === 0) {
            alert('Aucune tâche ou dossier à exporter');
            return;
        }

        // Créer les relations entre tâches et dossiers
        const relations = [];
        tasks.forEach(task => {
            if (task.folder_ids && Array.isArray(task.folder_ids)) {
                task.folder_ids.forEach(folderId => {
                    relations.push({
                        tache: task.id,
                        dossier: folderId
                    });
                });
            }
        });

        // Créer l'objet JSON
        const exportData = {
            taches: tasks.map(task => ({
                id: task.id,
                title: task.title,
                description: task.description || '',
                date_creation: task.date_creation,
                date_echeance: task.date_echeance,
                etat: task.etat,
                equipiers: task.equipiers && task.equipiers.length > 0
                    ? task.equipiers.map(eq => ({
                        name: eq
                    }))
                    : []
            })),
            dossiers: folders.map(folder => ({
                id: folder.id,
                title: folder.title,
                description: folder.description || '',
                color: folder.color || 'gray',
                icon: folder.icon || '',
                type: folder.type || ''
            })),
            relations: relations
        };

        // Créer le fichier et le télécharger
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `todo-export-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <button
            className="export-button"
            onClick={handleExport}
            title="Exporter les tâches et dossiers en JSON"
        >
            Exporter JSON
        </button>
    );
}

export default ExportJSON;