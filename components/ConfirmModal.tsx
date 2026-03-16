
import React from 'react';
import { X, AlertTriangle, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title, 
  message, 
  confirmText = 'تأكيد الإجراء', 
  cancelText = 'إلغاء',
  type = 'danger'
}) => {
  const themes = {
    danger: {
      bg: 'bg-red-50',
      iconBg: 'bg-red-500',
      icon: <ShieldAlert size={28} />,
      border: 'border-red-100',
      button: 'bg-red-600 hover:bg-red-700',
      titleColor: 'text-red-900'
    },
    warning: {
      bg: 'bg-amber-50',
      iconBg: 'bg-amber-500',
      icon: <AlertTriangle size={28} />,
      border: 'border-amber-100',
      button: 'bg-[#0B2C3D] hover:bg-[#1a3d50]',
      titleColor: 'text-amber-900'
    },
    info: {
      bg: 'bg-blue-50',
      iconBg: 'bg-[#1FA4A9]',
      icon: <CheckCircle2 size={28} />,
      border: 'border-blue-100',
      button: 'bg-[#1FA4A9] hover:bg-[#188b8f]',
      titleColor: 'text-blue-900'
    }
  };

  const theme = themes[type];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[300] flex items-center justify-center p-6 bg-[#0B2C3D]/80 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col relative"
          >
            
            {/* Header Section */}
            <div className={`p-8 ${theme.bg} border-b ${theme.border} flex items-center gap-5`}>
              <div className={`w-14 h-14 ${theme.iconBg} rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0`}>
                {theme.icon}
              </div>
              <div>
                <h3 className={`text-xl font-black ${theme.titleColor}`}>{title}</h3>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">System Verification Required</p>
              </div>
              <button onClick={onClose} className="mr-auto p-2 hover:bg-black/5 rounded-xl transition-all text-gray-400">
                <X size={20} />
              </button>
            </div>

            {/* Message Body */}
            <div className="p-10">
              <p className="text-gray-600 font-bold leading-relaxed text-md">
                {message}
              </p>
              
              <div className="mt-10 flex gap-4">
                <button 
                  onClick={() => { onConfirm(); onClose(); }}
                  className={`flex-1 ${theme.button} text-white py-4 rounded-2xl font-black text-sm shadow-xl transition-all active:scale-95`}
                >
                  {confirmText}
                </button>
                <button 
                  onClick={onClose}
                  className="px-8 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black text-sm hover:bg-gray-200 transition-all"
                >
                  {cancelText}
                </button>
              </div>
            </div>
            
            {/* Footer Decoration */}
            <div className="h-2 bg-gray-50 flex">
               <div className="w-1/3 bg-[#1FA4A9]"></div>
               <div className="w-1/3 bg-[#C9A24D]"></div>
               <div className="w-1/3 bg-[#0B2C3D]"></div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
