import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({
    isOpen,
    onClose,
    title,
    children,
    footer,
    maxWidth = 'max-w-xl'
}) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className={`bg-white dark:bg-card w-full ${maxWidth} rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 relative z-10 overflow-hidden flex flex-col`}
                    >
                        {title && (
                            <div className="p-6 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-white/[0.02]">
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                                    {title}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="text-slate-400 hover:text-primary transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        )}

                        <div className="p-8 flex-1 overflow-y-auto custom-scrollbar">
                            {children}
                        </div>

                        {footer && (
                            <div className="p-6 border-t border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] flex gap-4">
                                {footer}
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
