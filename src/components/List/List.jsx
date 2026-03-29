import React from 'react';
import './List.css';
import TaskItem from '../TaskItem/TaskItem';

function List({ tasks, folders, onTaskClick, onDelete, onStatusChange, onEdit, selectedTaskId }) {
  if (tasks.length === 0) {
    return (
      <div className="list-empty">
        <p className="empty-message">Aucune tache a afficher</p>
      </div>
    );
  }

  return (
    <div className="list-container">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          folders={folders}
          onTaskClick={onTaskClick}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onEdit={onEdit}
          isSelected={selectedTaskId === task.id}
        />
      ))}
    </div>
  );
}

export default List;

