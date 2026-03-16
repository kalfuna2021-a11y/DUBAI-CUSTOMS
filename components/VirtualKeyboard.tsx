
import React from 'react';
import { Delete, Space, X, CornerDownLeft, Globe } from 'lucide-react';

interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  onBackspace: () => void;
  onClose: () => void;
  onEnter: () => void;
}

export const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ 
  onKeyPress, 
  onBackspace, 
  onClose,
  onEnter
}) => {
  const rows = [
    ['١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '٠'],
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج'],
    ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
    ['ذ', 'ء', 'ؤ', 'ر', 'ى', 'ة', 'و', 'ز', 'ظ', 'د']
  ];

  return (
    <div className="bg-[#0B2C3D] border-t-4 border-[#C9A24D] p-4 md:p-6 shadow-[0_-20px_50px_rgba(0,0,0,0.3)] animate-slide-up select-none">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-4 px-2">
          <div className="flex items-center gap-2 text-[#C9A24D]">
            <Globe size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Arabic Input Panel</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-lg text-gray-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-2 md:space-y-3">
          {rows.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-1 md:gap-2">
              {row.map((key) => (
                <button
                  key={key}
                  onClick={() => onKeyPress(key)}
                  className="flex-1 min-w-[30px] md:min-w-[45px] h-12 md:h-14 bg-white/5 hover:bg-[#1FA4A9] text-white rounded-xl font-black text-lg transition-all active:scale-90 border border-white/5 hover:border-[#1FA4A9] shadow-sm"
                >
                  {key}
                </button>
              ))}
            </div>
          ))}

          {/* Special Keys Row */}
          <div className="flex justify-center gap-2">
            <button
              onClick={onBackspace}
              className="flex-[1.5] h-12 md:h-14 bg-red-500/20 hover:bg-red-500 text-white rounded-xl flex items-center justify-center transition-all active:scale-95 border border-red-500/20"
            >
              <Delete size={20} />
            </button>
            <button
              onClick={() => onKeyPress(' ')}
              className="flex-[4] h-12 md:h-14 bg-white/10 hover:bg-white/20 text-white rounded-xl flex items-center justify-center transition-all active:scale-95 border border-white/10"
            >
              <Space size={20} />
            </button>
            <button
              onClick={onEnter}
              className="flex-[1.5] h-12 md:h-14 bg-[#C9A24D] hover:bg-white text-[#0B2C3D] rounded-xl flex items-center justify-center transition-all active:scale-95 shadow-lg border-b-4 border-[#A68339]"
            >
              <CornerDownLeft size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>
    </div>
  );
};
