"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SOCIAL_PROOF_TOASTS } from "@/data/catalog";
import { X } from "lucide-react";

interface Toast {
  id: number;
  message: string;
}

export function ToastProvider() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    // Show first toast after 5 seconds, then every 12 seconds
    const show = () => {
      const message =
        SOCIAL_PROOF_TOASTS[Math.floor(Math.random() * SOCIAL_PROOF_TOASTS.length)];
      const id = Date.now();
      setToasts((prev) => [...prev, { id, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 6000);
    };

    const timer1 = setTimeout(show, 5000);
    const timer2 = setInterval(show, 18000);

    return () => {
      clearTimeout(timer1);
      clearInterval(timer2);
    };
  }, []);

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div
      aria-live="polite"
      aria-label="Notificaciones de actividad"
      style={{
        position: "fixed",
        bottom: "24px",
        left: "24px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        pointerEvents: "none",
      }}
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            role="status"
            initial={{ opacity: 0, x: -20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{
              background: "var(--bg-inverse)",
              color: "var(--text-inverse)",
              padding: "12px 16px",
              borderRadius: "12px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              maxWidth: "360px",
              pointerEvents: "all",
              display: "flex",
              alignItems: "flex-start",
              gap: "12px",
              borderLeft: "3px solid var(--accent-primary)",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#10B981",
                marginTop: "6px",
                flexShrink: 0,
                animation: "pulse-glow 2s infinite",
              }}
            />
            <p style={{ fontSize: "0.85rem", lineHeight: "1.5", flex: 1 }}>{toast.message}</p>
            <button
              onClick={() => dismiss(toast.id)}
              aria-label="Cerrar notificación"
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,0.4)",
                cursor: "pointer",
                padding: "2px",
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
