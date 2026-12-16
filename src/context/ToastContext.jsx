import { createContext, useContext, useState } from "react";
import { FiCheck, FiAlertCircle, FiInfo, FiX } from "react-icons/fi";

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);

  const showToast = ({
    message,
    type = "success",
    duration = 3000,
  }) => {
    setToast({ message, type });

    setTimeout(() => {
      setToast(null);
    }, duration);
  };

  const hideToast = () => {
    setToast(null);
  };

  const icons = {
    success: <FiCheck />,
    error: <FiAlertCircle />,
    info: <FiInfo />,
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {toast && (
        <div className="fixed top-24 right-5 z-[100] animate-[slideIn_0.3s_ease-out]">
          <div className="flex items-center gap-4 min-w-[300px] max-w-[380px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 shadow-2xl rounded-2xl px-5 py-4">
            
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0 ${
                toast.type === "success"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : toast.type === "error"
                  ? "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400"
                  : "bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white"
              }`}
            >
              {icons[toast.type]}
            </div>

            <p className="flex-1 text-sm font-medium text-gray-900 dark:text-white">
              {toast.message}
            </p>

            <button
              onClick={hideToast}
              className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
            >
              <FiX size={18} />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export default ToastContext;