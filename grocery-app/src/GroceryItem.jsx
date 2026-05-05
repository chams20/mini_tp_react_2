import { useState } from "react";
import "./GroceryItem.css";

function GroceryItem(props) {
  const [isOpen, setIsOpen] = useState(false);

  // ouvrir la modal
  const handleClick = () => {
    setIsOpen(true);
  };

  // fermer la modal
  const closeModal = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button onClick={handleClick}>
        {props.name}
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Panier</h2>
            <p>{props.name} a été ajouté au panier !</p>
            <button onClick={closeModal}>Fermer</button>
          </div>
        </div>
      )}
    </>
  );
}

export default GroceryItem;