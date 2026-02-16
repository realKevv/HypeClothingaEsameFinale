import React, { useEffect } from 'react';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';

const Toast = ({ message, onClose, duration = 3000 }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    return (
        <div className="fixed top-24 right-6 z-50 animate-slide-in-right">
            <div className="bg-white shadow-2xl rounded-lg p-4 pr-12 min-w-[300px] max-w-md border-l-4 border-green-500">
                <div className="flex items-start gap-3">
                    <FaCheckCircle className="text-green-500 text-xl mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="text-sm font-bold text-gray-800 mb-1">Prodotto aggiunto!</p>
                        <p className="text-xs text-gray-600">{message}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        <FaTimes className="text-sm" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Toast;
