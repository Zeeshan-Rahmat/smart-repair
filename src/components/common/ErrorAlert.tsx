import { FaExclamationCircle } from "react-icons/fa";

interface ErrorAlertProps {
  message: string;
  onDismiss?: () => void;
  className?: string;
}

const ErrorAlert = ({
  message,
  onDismiss,
  className = "",
}: ErrorAlertProps) => {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`flex items-start justify-between gap-3 rounded-md bg-danger-soft border border-danger/35 text-danger px-4 py-2.5 text-sm ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <FaExclamationCircle className="shrink-0" />
        <span>{message}</span>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="text-danger hover:opacity-75 text-lg leading-none cursor-pointer"
          aria-label="Dismiss error"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default ErrorAlert;
