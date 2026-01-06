/* modal.tsx */
import React from "react";
import "./modal.css";

interface ModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onClose: () => void;
  type?: "error" | "success" | "info";
}

/**
 * A modal dialog component that displays a message to the user.
 * 
 * @param props - The modal properties
 * @param props.isOpen - Whether the modal is currently open and visible
 * @param props.title - The title text displayed in the modal header
 * @param props.message - The message text displayed in the modal body
 * @param props.onClose - Callback function triggered when the OK button is clicked
 * @param props.type - The type/style of modal (default: "info"). Affects the CSS class applied
 * @returns A React JSX element representing the modal, or null if not open
 */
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
