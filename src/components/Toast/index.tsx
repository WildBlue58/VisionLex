import { useEffect } from "react";
import { Icon } from "../Icons";
import type { IconName } from "../Icons";
import type { ToastMessage, ToastType } from "../../types";
import "./style.css";

const toastIcons: Record<ToastType, IconName> = {
  success: "check",
  error: "alert",
  warning: "alert",
  info: "book",
};

interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
}

const Toast = ({ message, type = "info", duration = 3000, onClose }: ToastProps) => {
  useEffect(() => {
    if (duration <= 0) return undefined;
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  if (!message) return null;

  return (
    <div
      className={`toast toast--${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span className="toast__icon">
        <Icon name={toastIcons[type] || "book"} size={20} />
      </span>
      <p className="toast__message">{message}</p>
      <button
        type="button"
        className="toast__close"
        onClick={onClose}
        aria-label="关闭提示"
      >
        <Icon name="close" size={18} />
      </button>
    </div>
  );
};

export default Toast;

interface ToastContainerProps {
  toasts?: ToastMessage[];
  onClose: (id: string) => void;
}

export const ToastContainer = ({ toasts = [], onClose }: ToastContainerProps) =>
  toasts.length > 0 ? (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => onClose?.(toast.id)}
        />
      ))}
    </div>
  ) : null;
