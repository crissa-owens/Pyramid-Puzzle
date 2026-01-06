import React from "react";
import "./modal.css";

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
  type?: "error" | "success" | "info";
}

function Modal({ isOpen, title, message, onClose, type = "info" }: ModalProps): React.JSX.Element | null {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className={`modal-content modal-${type}`}>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-message">{message}</p>
        <button className="modal-button" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

export default Modal;
