import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import GameToast from '../components/common/GameToast';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextIdRef = useRef(1);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(({ type = 'info', message, duration = 3200 }) => {
    if (!message) return null;
    const id = nextIdRef.current++;
    setToasts([{ id, type, message, duration }]);
    return id;
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-label="Game notifications"
        className="pointer-events-none fixed bottom-5 left-4 z-50 flex flex-col items-start gap-2"
      >
        {toasts.map((toast) => (
          <GameToast
            key={toast.id}
            type={toast.type}
            message={toast.message}
            duration={toast.duration}
            onClose={() => dismissToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside a ToastProvider');
  }
  return ctx;
}
