// src/components/common/Modal.jsx

import Button from "./Button";

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  onConfirm,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmVariant = "primary",
  loading = false,
}) => {

  if (!isOpen) return null;

  return (
    // Dark backdrop
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50
                 flex items-center justify-center px-4"
      onClick={onClose}
    >
      {/* Modal Box — stop click from closing when clicking inside */}
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6
                   animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        {/* Divider */}
        <hr className="mb-4" />

        {/* Body */}
        <div className="text-gray-600 mb-6">{children}</div>

        {/* Footer Buttons */}
        {onConfirm && (
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={onClose}>
              {cancelText}
            </Button>
            <Button variant={confirmVariant} onClick={onConfirm} loading={loading}>
              {confirmText}
            </Button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Modal;