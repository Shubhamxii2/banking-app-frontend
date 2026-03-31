// src/components/ui/Toast.jsx

import { useEffect } from "react";
// ── useToast Hook — manages toast state ────────────────────
import { useState, useCallback } from "react";

const TOAST_TYPES = {
  success: {
    bg:   "bg-green-50 border-green-300",
    text: "text-green-700",
    icon: "✅",
  },
  error: {
    bg:   "bg-red-50 border-red-300",
    text: "text-red-600",
    icon: "❌",
  },
  info: {
    bg:   "bg-blue-50 border-blue-300",
    text: "text-blue-600",
    icon: "ℹ️",
  },
  warning: {
    bg:   "bg-yellow-50 border-yellow-300",
    text: "text-yellow-700",
    icon: "⚠️",
  },
};

// ── Toast Item ─────────────────────────────────────────────
const Toast = ({ id, message, type = "success", onClose }) => {
  const config = TOAST_TYPES[type] || TOAST_TYPES.success;

  // Auto-dismiss after 4 seconds
  useEffect(() => {
    const timer = setTimeout(() => onClose(id), 4000);
    return () => clearTimeout(timer);
  }, [id, onClose]);

  return (
    <div className={`flex items-start gap-3 px-4 py-3 rounded-xl border
                     shadow-lg min-w-[280px] max-w-sm
                     animate-fade-in ${config.bg}`}>

      <span className="text-lg mt-0.5 flex-shrink-0">{config.icon}</span>

      <p className={`text-sm font-medium flex-1 leading-snug ${config.text}`}>
        {message}
      </p>

      <button
        onClick={() => onClose(id)}
        className={`text-lg leading-none opacity-50 hover:opacity-100
                    transition flex-shrink-0 ${config.text}`}
      >
        ×
      </button>
    </div>
  );
};

// ── Toast Container — fixed to bottom-right ────────────────
export const ToastContainer = ({ toasts, onClose }) => {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      {toasts.map((t) => (
        <Toast
          key={t.id}
          id={t.id}
          message={t.message}
          type={t.type}
          onClose={onClose}
        />
      ))}
    </div>
  );
};



export const useToast = () => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, showToast, removeToast };
};

export default Toast;