"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiInfo,
  FiLoader,
  FiX,
} from "react-icons/fi";
import styles from "./Toast.module.css";

const ToastContext = createContext(null);

const DEFAULT_DURATION = 6000;
const ERROR_DURATION = 9000;

let toastCounter = 0;

const ICONS = {
  success: FiCheckCircle,
  error: FiAlertTriangle,
  info: FiInfo,
  loading: FiLoader,
};

function ToastItem({ toast, onDismiss, reduceMotion }) {
  const Icon = ICONS[toast.type] || FiInfo;

  return (
    <motion.li
      layout
      className={`${styles.toast} ${styles[toast.type] || styles.info}`}
      role={toast.type === "error" ? "alert" : "status"}
      aria-live={toast.type === "error" ? "assertive" : "polite"}
      initial={
        reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }
      }
      transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className={styles.icon} aria-hidden="true">
        <Icon className={toast.type === "loading" ? styles.spin : undefined} />
      </span>

      <div className={styles.content}>
        <p className={styles.title}>{toast.title}</p>
        {toast.message && <p className={styles.message}>{toast.message}</p>}
      </div>

      <button
        type="button"
        className={`${styles.close} maskBtnReveal`}
        onClick={() => onDismiss(toast.id)}
        aria-label="Cerrar notificación"
      >
        <FiX aria-hidden="true" />
      </button>
    </motion.li>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());
  const reduceMotion = useReducedMotion();

  const dismiss = useCallback((id) => {
    const timer = timers.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timers.current.delete(id);
    }
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const schedule = useCallback(
    (id, duration) => {
      const existing = timers.current.get(id);
      if (existing) {
        clearTimeout(existing);
        timers.current.delete(id);
      }

      if (!duration) return;

      timers.current.set(
        id,
        setTimeout(() => dismiss(id), duration)
      );
    },
    [dismiss]
  );

  const show = useCallback(
    ({ id: providedId, type = "info", duration, ...rest }) => {
      const id = providedId || `toast-${Date.now()}-${++toastCounter}`;
      const resolvedDuration =
        duration ?? (type === "error" ? ERROR_DURATION : DEFAULT_DURATION);

      const nextToast = { id, type, duration: resolvedDuration, ...rest };

      setToasts((current) => {
        const exists = current.some((toast) => toast.id === id);
        return exists
          ? current.map((toast) => (toast.id === id ? { ...toast, ...nextToast } : toast))
          : [...current, nextToast];
      });

      schedule(id, resolvedDuration);
      return id;
    },
    [schedule]
  );

  const update = useCallback(
    (id, patch) => {
      setToasts((current) =>
        current.map((toast) => (toast.id === id ? { ...toast, ...patch } : toast))
      );

      if (patch.duration !== undefined) {
        schedule(id, patch.duration);
      } else if (patch.type && patch.type !== "loading") {
        schedule(id, patch.type === "error" ? ERROR_DURATION : DEFAULT_DURATION);
      }
    },
    [schedule]
  );

  useEffect(() => {
    const activeTimers = timers.current;
    return () => {
      activeTimers.forEach((timer) => clearTimeout(timer));
      activeTimers.clear();
    };
  }, []);

  const api = useMemo(
    () => ({
      show,
      update,
      dismiss,
      success: (title, options = {}) =>
        show({ ...options, type: "success", title }),
      error: (title, options = {}) => show({ ...options, type: "error", title }),
      info: (title, options = {}) => show({ ...options, type: "info", title }),
      loading: (title, options = {}) =>
        show({ ...options, type: "loading", title, duration: options.duration ?? 0 }),
    }),
    [show, update, dismiss]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ul className={styles.viewport}>
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onDismiss={dismiss}
              reduceMotion={reduceMotion}
            />
          ))}
        </AnimatePresence>
      </ul>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast debe usarse dentro de <ToastProvider>.");
  }

  return { toast: context };
}
