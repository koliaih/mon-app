import React, { useState } from 'react';
import './Footer.css';

function Footer({ onAddTask, onAddFolder }) {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <footer className="footer">
      <div className="footer-menu">
        {showMenu && (
          <div className="footer-menu-items">
            <button
              className="btn-menu-item"
              onClick={() => {
                onAddTask();
                setShowMenu(false);
              }}
              title="Ajouter une tâche"
            >
              Créer une tâche
            </button>
            <button
              className="btn-menu-item"
              onClick={() => {
                onAddFolder();
                setShowMenu(false);
              }}
              title="Ajouter un dossier"
            >
              Créer un dossier
            </button>
          </div>
        )}
        <button
          className="btn-add-main"
          onClick={() => setShowMenu(!showMenu)}
          title="Ajouter"
        >
          +
        </button>
      </div>
    </footer>
  );
}

export default Footer;

