
import React, { useState, useRef } from 'react';
import { X, Bug, Send, Camera, Upload, CheckCircle2, ShieldAlert, AlertCircle } from 'lucide-react';

interface BugReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];

export const BugReportModal: React.FC<BugReportModalProps> = ({ isOpen, onClose }) => {
  const [description, setDescription] = useState('');
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsSubmitting(true);
    // محاكاة عملية الإرسال التقنية
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // تنظيف النموذج بعد 3 ثوانٍ وإغلاقه
      setTimeout(() => {
        setIsSuccess(false);
        setDescription('');
        setAttachedFile(null);
        setError(null);
        onClose();
      }, 3000);
    }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (file) {
      if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
        setError("يرجى إرفاق لقطة شاشة بتنسيق صورة (JPG, PNG) فقط.");
        return;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        setError("حجم الصورة كبير جداً. الحد الأقصى 5 ميجابايت.");
        return;
      }
      setAttachedFile(file);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0B2C3D]/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col relative animate-fade-in">
        
        {/* Modal Header */}
        <div className="p-8 bg-[#0B2C3D] text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-500 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <Bug size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-black">إبلاغ عن خلل فني</h3>
              <p className="text-blue-100/60 text-xs font-bold uppercase tracking-widest">Report Technical Issue / Bug</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-all">
            <X size={24} />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-16 flex flex-col items-center text-center animate-fade-in">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8">
              <CheckCircle2 size={64} className="text-green-500" />
            </div>
            <h3 className="text-3xl font-black text-[#0B2C3D] mb-4">تم استلام بلاغك بنجاح</h3>
            <p className="text-gray-500 font-bold leading-relaxed max-w-sm">
              شكراً لمساهمتك في تحسين "المستشار الذكي". سيقوم الفريق التقني بمراجعة الخلل ومعالجته في أقرب وقت.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto custom-scroll">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2">وصف المشكلة بالتفصيل *</label>
              <textarea 
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="يرجى وصف الخطوات التي أدت لظهور الخطأ أو ما هي المشكلة التي تواجهها..."
                rows={5}
                className="w-full bg-[#F2F4F6] border-2 border-transparent focus:border-[#1FA4A9] rounded-3xl p-6 outline-none font-bold text-[#0B2C3D] resize-none transition-all"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2">إرفاق لقطة شاشة (اختياري)</label>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className={`w-full flex items-center justify-between px-6 py-5 rounded-2xl border-2 border-dashed transition-all ${attachedFile ? 'border-green-500 bg-green-50' : error ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-[#F2F4F6] hover:border-[#1FA4A9]'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${attachedFile ? 'bg-green-500 text-white' : error ? 'bg-red-200 text-red-700' : 'bg-white text-gray-400'}`}>
                    <Camera size={20} />
                  </div>
                  <span className={`text-sm font-bold truncate max-w-[200px] ${attachedFile ? 'text-green-700' : error ? 'text-red-700' : 'text-gray-400'}`}>
                    {attachedFile ? attachedFile.name : error || 'التقط أو اختر صورة للخطأ...'}
                  </span>
                </div>
                <Upload size={20} className={attachedFile ? 'text-green-600' : error ? 'text-red-500' : 'text-gray-400'} />
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
            </div>

            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex items-start gap-4">
              <AlertCircle className="text-amber-600 shrink-0 mt-0.5" size={20} />
              <p className="text-[11px] text-amber-800 font-bold leading-relaxed">
                يتم جمع بيانات تقنية عن جهازك ونوع المتصفح تلقائياً مع البلاغ لمساعدة الفريق البرمجي في تحديد وحل المشكلة بدقة.
              </p>
            </div>

            <div className="pt-4 flex gap-4">
              <button 
                type="submit"
                disabled={isSubmitting || !description.trim()}
                className="flex-1 bg-[#0B2C3D] text-white py-4 rounded-2xl font-black text-lg shadow-xl hover:bg-[#1a3d50] transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="animate-pulse flex items-center gap-2">جاري الإرسال...</span>
                ) : (
                  <>
                    <Send size={20} className="rotate-180" />
                    إرسال البلاغ الفني
                  </>
                )}
              </button>
              <button 
                type="button"
                onClick={onClose}
                className="px-8 py-4 bg-gray-50 border border-gray-200 text-gray-500 rounded-2xl font-bold hover:bg-gray-100 transition-all"
              >
                إلغاء
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
