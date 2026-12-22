import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success") => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 3600);
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const styles = {
            success:
              "border-amber-500/40 bg-zinc-900/95 text-amber-50 shadow-amber-500/10",
            error:
              "border-rose-500/40 bg-zinc-900/95 text-rose-50 shadow-rose-500/10",
            info: "border-sky-500/40 bg-zinc-900/95 text-sky-50 shadow-sky-500/10",
          }[toast.type || "success"];

          const Icon =
            toast.type === "error"
              ? AlertTriangle
              : toast.type === "info"
              ? Info
              : CheckCircle2;

          const iconColor =
            toast.type === "error"
              ? "text-rose-400"
              : toast.type === "info"
              ? "text-sky-400"
              : "text-amber-400";

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto animate-toast-slide flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl shadow-2xl ${styles}`}
            >
              <Icon className={`w-5 h-5 shrink-0 ${iconColor}`} />
              <p className="text-sm font-medium flex-1 leading-snug">
                {toast.message}
              </p>
              <button
                onClick={() => removeToast(toast.id)}
                className="p-1 rounded-lg hover:bg-white/10 transition-colors text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
