import React from 'react';
import { CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        return (
          <div key={toast.id} className={`toast toast-${toast.type || 'info'}`}>
            {isSuccess ? (
              <CheckCircle2 size={18} className="toast-icon-success" />
            ) : (
              <Info size={18} className="toast-icon-info" />
            )}
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="btn-toast-close"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

