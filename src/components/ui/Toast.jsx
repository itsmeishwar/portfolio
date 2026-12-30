import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimes } from "react-icons/fa";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const addToast = useCallback((message, type = "success", duration = 4000) => {
        const id = Date.now() + Math.random();
        setToasts((prev) => [...prev, { id, message, type }]);

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, duration);
        }
    }, [removeToast]);

    const success = (msg, duration) => addToast(msg, "success", duration);
    const error = (msg, duration) => addToast(msg, "error", duration);
    const info = (msg, duration) => addToast(msg, "info", duration);

    return (
        <ToastContext.Provider value={{ addToast, success, error, info }}>
            {children}
            {/* Toast Container */}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <motion.div
                            key={toast.id}
                            initial={{ opacity: 0, y: 30, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.9 }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                            className={`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl shadow-2xl border backdrop-blur-md ${
                                toast.type === "success"
                                    ? "bg-gray-900/95 dark:bg-[#151030]/95 border-emerald-500/50 text-white"
                                    : toast.type === "error"
                                    ? "bg-gray-900/95 dark:bg-[#151030]/95 border-rose-500/50 text-white"
                                    : "bg-gray-900/95 dark:bg-[#151030]/95 border-violet-500/50 text-white"
                            }`}
                        >
                            <div className="flex items-center gap-3">
                                {toast.type === "success" && (
                                    <FaCheckCircle className="text-emerald-400 text-lg flex-shrink-0" />
                                )}
                                {toast.type === "error" && (
                                    <FaExclamationCircle className="text-rose-400 text-lg flex-shrink-0" />
                                )}
                                {toast.type === "info" && (
                                    <FaInfoCircle className="text-violet-400 text-lg flex-shrink-0" />
                                )}
                                <p className="text-sm font-medium leading-snug">{toast.message}</p>
                            </div>
                            <button
                                onClick={() => removeToast(toast.id)}
                                className="text-gray-400 hover:text-white transition-colors p-1"
                                aria-label="Close notification"
                            >
                                <FaTimes size={13} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
};
