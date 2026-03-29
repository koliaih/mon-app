import React from 'react';
import './Header.css';
import ImportJSON from '../ImportJSON/ImportJSON';
import ExportJSON from '../ExportJSON/ExportJSON';

function Header({ totalTasks, activeTasks, tasksByStatus, onImport, tasks, folders }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-top">
          <h1>Ma Todo-List</h1>
          <div className="header-buttons">
            {onImport && <ImportJSON onImport={onImport} />}
            <ExportJSON tasks={tasks} folders={folders} />
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-label">Total de tâches:</span>
            <span className="stat-value">{totalTasks}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Tâches actives:</span>
            <span className="stat-value">{activeTasks}</span>
          </div>
        </div>

        {tasksByStatus && Object.keys(tasksByStatus).length > 0 && (
          <div className="header-chart">
            <span className="chart-label">Répartition par état:</span>
            <div className="status-breakdown">
              {Object.entries(tasksByStatus).map(([status, count]) => (
                <div key={status} className="status-item">
                  <span className="status-name">{status}:</span>
                  <span className="status-count">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;

