import React, { createContext, useContext, useState, useCallback } from 'react';
import { Check, Info, Copy } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2 rounded-lg bg-theme-card blueprint-border text-theme-text-primary text-xs font-mono shadow-2xl backdrop-blur-md transition-all animate-fade-in"
        >
          {toast.type === 'copy' ? (
            <Copy className="w-3.5 h-3.5 text-theme-accent shrink-0" />
          ) : toast.type === 'info' ? (
            <Info className="w-3.5 h-3.5 text-theme-accent shrink-0" />
          ) : (
            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return { showToast: (msg) => console.log(msg) };
  }
  return context;
}
