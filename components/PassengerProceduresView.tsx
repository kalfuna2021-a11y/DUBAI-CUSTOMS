
import React, { useState, useMemo, useRef } from 'react';
import { 
  ClipboardList, Search, ChevronLeft, ShieldCheck, Info, 
  FileText, CheckCircle2, Plane, UserCheck, AlertTriangle, 
  RefreshCw, Scale, Gavel, ArrowRight, PlaneLanding, PlaneTakeoff, 
  Zap, HardHat, Fingerprint, UploadCloud, FileDown, Trash2, X, File,
  Activity, CalendarCheck, ShieldAlert, Scan, Eye, CheckCircle, Clock, Archive
} from 'lucide-react';
import { PASSENGER_PROCEDURES_DATA, COLORS } from '../constants';
import { ProcedureStatusChange } from '../types';

const ICON_MAP: Record<string, any> = {
  PlaneLanding,
  PlaneTakeoff,
  RefreshCw,
  Search,
  Banknote: FileText,
  Pill: ShieldAlert
};

// شعار يوضح تسلسل تفتيش الركاب
const PassengerSecurityLogo: React.FC = () => (
  <div className="bg-[#F8FAFC] border-2 border-[#1FA4A9]/20 p-8 rounded-[3rem] mb-10 shadow-inner flex flex-col md:flex-row items-center justify-around gap-6 relative overflow-hidden">
     <div className="absolute top-0 right-0 w-32 h-32 bg-[#1FA4A9] opacity-[0.03] rounded-full -mr-16 -mt-16"></div>
     
     <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#0B2C3D] text-[#C9A24D] flex items-center justify-center shadow-lg"><UserCheck size={32} /></div>
        <div>
           <p className="text-[10px] font-black text-[#0B2C3D] uppercase tracking-widest">1. الاستقبال</p>
           <p className="text-[8px] text-gray-400 font-bold">لباقة مهنية</p>
        </div>
     </div>
     <ArrowRight className="hidden md:block text-gray-200" />
     <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#1FA4A9] text-white flex items-center justify-center shadow-lg"><Scan size={32} /></div>
        <div>
           <p className="text-[10px] font-black text-[#0B2C3D] uppercase tracking-widest">2. الفحص</p>
           <p className="text-[8px] text-gray-400 font-bold">جهاز الأشعة</p>
        </div>
     </div>
     <ArrowRight className="hidden md:block text-gray-200" />
     <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-16 h-16 rounded-3xl bg-[#C9A24D] text-[#0B2C3D] flex items-center justify-center shadow-lg"><Eye size={32} /></div>
        <div>
           <p className="text-[10px] font-black text-[#0B2C3D] uppercase tracking-widest">3. المعاينة</p>
           <p className="text-[8px] text-gray-400 font-bold">تدقيق يدوي</p>
        </div>
     </div>
     <ArrowRight className="hidden md:block text-gray-200" />
     <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-16 h-16 rounded-3xl bg-green-600 text-white flex items-center justify-center shadow-lg"><CheckCircle size={32} /></div>
        <div>
           <p className="text-[10px] font-black text-[#0B2C3D] uppercase tracking-widest">4. الفسح</p>
           <p className="text-[8px] text-gray-400 font-bold">ختم البيانات</p>
        </div>
     </div>
  </div>
);

interface UploadedFile {
  name: string;
  size: string;
  date: string;
  type: string;
}

export const PassengerProceduresView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [procedureFiles, setProcedureFiles] = useState<Record<string, UploadedFile[]>>({});
  const [uploadingForId, setUploadingForId] = useState<string | null>(null);
  const [procedureStatuses, setProcedureStatuses] = useState<Record<string, { status: 'Active' | 'Under Review' | 'Archived', history: ProcedureStatusChange[] }>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(PASSENGER_PROCEDURES_DATA.map(p => p.category)));
    return ['الكل', ...unique];
  }, []);

  const filteredProcedures = useMemo(() => {
    return PASSENGER_PROCEDURES_DATA.filter(p => {
      const matchesSearch = p.title.includes(searchTerm) || p.description.includes(searchTerm);
      const matchesCategory = selectedCategory === 'الكل' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && uploadingForId) {
      if (file.type !== 'application/pdf') {
        alert('يرجى اختيار ملف PDF فقط.');
        return;
      }
      const newFile: UploadedFile = {
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2) + ' MB',
        date: new Date().toLocaleDateString('ar-EG'),
        type: file.type
      };
      setProcedureFiles(prev => ({ ...prev, [uploadingForId]: [...(prev[uploadingForId] || []), newFile] }));
      setUploadingForId(null);
    }
  };

  const removeFile = (procedureId: string, fileName: string) => {
    setProcedureFiles(prev => ({ ...prev, [procedureId]: prev[procedureId].filter(f => f.name !== fileName) }));
  };

  const triggerUpload = (id: string) => {
    setUploadingForId(id);
    fileInputRef.current?.click();
  };

  const handleStatusChange = (procId: string, newStatus: 'Active' | 'Under Review' | 'Archived') => {
    setProcedureStatuses(prev => {
      const current = prev[procId] || { status: 'Active', history: [] };
      if (current.status === newStatus) return prev;
      
      const newHistory = [
        ...current.history,
        { status: newStatus, timestamp: new Date().toISOString() }
      ];
      
      return {
        ...prev,
        [procId]: {
          status: newStatus,
          history: newHistory
        }
      };
    });
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden animate-fade-in font-tajawal">
      <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="application/pdf" />

      {/* Sidebar Navigation */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-sm z-20">
        <div className="p-8 border-b border-gray-100 bg-[#0B2C3D] text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1FA4A9] rounded-xl flex items-center justify-center text-white shadow-lg"><Fingerprint size={22} /></div>
            <h2 className="text-xl font-black">إجراءات الركاب</h2>
          </div>
          <div className="relative">
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input type="text" placeholder="بحث في الإجراءات..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-white/10 border-none rounded-xl pr-12 pl-4 py-3 text-xs focus:ring-2 focus:ring-[#1FA4A9] outline-none font-bold text-white placeholder:text-white/30" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-2">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)} className={`w-full text-right p-4 rounded-2xl transition-all flex items-center justify-between group ${selectedCategory === cat ? 'bg-[#1FA4A9] text-white shadow-xl scale-[1.02]' : 'hover:bg-gray-50 text-gray-500 font-bold'}`}>
              <div className="flex items-center gap-3"><div className={`w-2 h-2 rounded-full ${selectedCategory === cat ? 'bg-[#C9A24D]' : 'bg-gray-200'}`}></div><span className="text-sm">{cat}</span></div>
              <ChevronLeft size={16} className={selectedCategory === cat ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto custom-scroll p-10 bg-[#F8FAFB]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-5xl font-black text-[#0B2C3D] mb-4">دليل تفتيش الركاب</h1>
              <p className="text-gray-400 font-bold text-xl max-w-2xl leading-relaxed">البروتوكولات الرسمية المعتمدة للتعامل مع المسافرين في مطارات دبي.</p>
            </div>
            <div className="bg-[#0B2C3D] p-5 rounded-[2rem] shadow-xl border-b-4 border-[#C9A24D] text-white flex items-center gap-4 shrink-0">
               <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-[#C9A24D]"><HardHat size={24} /></div>
               <div className="text-right"><p className="text-[9px] font-black text-blue-100/60 uppercase tracking-widest">إصدار الميدان</p><p className="text-sm font-black tracking-tighter">خاص بموظفي الجمارك</p></div>
            </div>
          </div>

          {/* إضافة شعار بروتوكول تفتيش الركاب الموضح */}
          <PassengerSecurityLogo />

          <div className="grid grid-cols-1 gap-10">
            {filteredProcedures.map((proc) => {
              const IconComp = ICON_MAP[proc.icon] || Plane;
              const files = procedureFiles[proc.id] || [];
              const procStatusData = procedureStatuses[proc.id] || { status: 'Active', history: [] };
              const currentStatus = procStatusData.status;
              
              const statusColors = {
                'Active': 'bg-green-100 text-green-700 border-green-200',
                'Under Review': 'bg-amber-100 text-amber-700 border-amber-200',
                'Archived': 'bg-gray-100 text-gray-700 border-gray-200'
              };
              
              const StatusIcon = currentStatus === 'Active' ? CalendarCheck : currentStatus === 'Under Review' ? Clock : Archive;

              return (
                <div key={proc.id} className={`bg-white rounded-[3.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all hover:border-[#1FA4A9]/20 relative ${currentStatus === 'Archived' ? 'opacity-75 grayscale-[0.5]' : ''}`}>
                  <div className="absolute top-6 left-6 z-10 flex items-center gap-2">
                    <div className="relative group/status">
                      <button className={`text-[9px] font-black px-3 py-1 rounded-full border shadow-sm flex items-center gap-1 transition-colors ${statusColors[currentStatus]}`}>
                        <StatusIcon size={10} />
                        {currentStatus === 'Active' ? 'بروتوكول نشط' : currentStatus === 'Under Review' ? 'قيد المراجعة' : 'مؤرشف'}
                      </button>
                      
                      {/* Status Dropdown */}
                      <div className="absolute top-full mt-2 left-0 w-40 bg-white rounded-xl shadow-xl border border-gray-100 opacity-0 invisible group-hover/status:opacity-100 group-hover/status:visible transition-all z-50 overflow-hidden">
                        <button onClick={() => handleStatusChange(proc.id, 'Active')} className="w-full text-right px-4 py-2 text-xs font-bold hover:bg-gray-50 text-green-700 flex items-center gap-2"><CalendarCheck size={14} /> تنشيط</button>
                        <button onClick={() => handleStatusChange(proc.id, 'Under Review')} className="w-full text-right px-4 py-2 text-xs font-bold hover:bg-gray-50 text-amber-700 flex items-center gap-2"><Clock size={14} /> مراجعة</button>
                        <button onClick={() => handleStatusChange(proc.id, 'Archived')} className="w-full text-right px-4 py-2 text-xs font-bold hover:bg-gray-50 text-gray-700 flex items-center gap-2"><Archive size={14} /> أرشفة</button>
                      </div>
                    </div>
                  </div>
                  <div className="p-10 border-b border-gray-50 bg-gradient-to-l from-gray-50/30 to-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="flex items-center gap-8">
                      <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2rem] flex items-center justify-center text-[#C9A24D] shadow-xl group-hover:scale-110 transition-transform"><IconComp size={40} /></div>
                      <div>
                        <div className="flex items-center gap-3 mb-2"><span className="text-[11px] font-black text-[#1FA4A9] uppercase tracking-[0.2em] bg-[#1FA4A9]/10 px-3 py-1 rounded-lg">{proc.id}</span><div className="w-1.5 h-1.5 rounded-full bg-gray-200"></div><span className="text-[11px] font-black text-gray-400 uppercase tracking-widest">{proc.category}</span></div>
                        <h3 className="text-3xl font-black text-[#0B2C3D] leading-tight">{proc.title}</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <button onClick={() => triggerUpload(proc.id)} className="bg-[#1FA4A9] text-white px-5 py-2 rounded-xl text-xs font-black shadow-lg flex items-center gap-2 hover:bg-[#188b8f] transition-all active:scale-95"><UploadCloud size={16} />إرفاق مرجع (PDF)</button>
                      <div className="flex items-center gap-3 text-[#0B2C3D] bg-[#F2F4F6] px-6 py-3 rounded-2xl text-xs font-black border border-gray-200 shadow-sm"><Gavel size={18} className="text-[#C9A24D]" />{proc.lawReference}</div>
                    </div>
                  </div>
                  <div className="p-12 grid lg:grid-cols-2 gap-16">
                    <div>
                      <h4 className="text-[12px] font-black text-[#1FA4A9] uppercase tracking-[0.3em] mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-xl bg-[#1FA4A9]/10 flex items-center justify-center"><Activity size={18} /></div>مسار الإجراء التنفيذي (خطوة بخطوة)</h4>
                      <div className="space-y-6">
                        {proc.steps.map((step, idx) => (
                          <div key={idx} className="flex items-start gap-5 p-6 bg-gray-50 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-lg transition-all relative overflow-hidden group/step"><div className="absolute top-0 right-0 w-1.5 h-full bg-[#1FA4A9] opacity-0 group-hover/step:opacity-100 transition-opacity"></div><div className="w-10 h-10 rounded-2xl bg-[#0B2C3D] text-white flex items-center justify-center text-sm font-black shrink-0 shadow-lg group-hover:bg-[#1FA4A9] transition-colors">{idx + 1}</div><p className="text-md text-gray-700 font-bold leading-relaxed">{step}</p></div>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-12">
                      <div><h4 className="text-[12px] font-black text-[#C9A24D] uppercase tracking-[0.3em] mb-8 flex items-center gap-3"><div className="w-8 h-8 rounded-xl bg-[#C9A24D]/10 flex items-center justify-center"><FileText size={18} /></div>المستندات والوثائق الإلزامية</h4><div className="grid grid-cols-1 gap-4">{proc.documents.map((doc, idx) => (<div key={idx} className="flex items-center gap-4 px-6 py-5 bg-white border-2 border-gray-100 rounded-[1.5rem] text-sm font-black text-[#0B2C3D] shadow-sm hover:border-[#C9A24D] transition-colors group/doc"><CheckCircle2 size={20} className="text-green-500 group-hover/doc:scale-110 transition-transform" />{doc}</div>))}</div></div>
                      
                      {procStatusData.history.length > 0 && (
                        <div>
                          <h4 className="text-[12px] font-black text-gray-500 uppercase tracking-[0.3em] mb-4 flex items-center gap-3"><Activity size={16} /> سجل التحديثات</h4>
                          <div className="space-y-3">
                            {procStatusData.history.map((h, idx) => (
                              <div key={idx} className="flex items-center justify-between text-xs bg-gray-50 px-4 py-3 rounded-xl border border-gray-100">
                                <span className="font-bold text-gray-600">تغيير الحالة إلى: {h.status === 'Active' ? 'نشط' : h.status === 'Under Review' ? 'قيد المراجعة' : 'مؤرشف'}</span>
                                <span className="text-gray-400 font-mono">{new Date(h.timestamp).toLocaleString('ar-EG')}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group/advice border-b-8 border-[#C9A24D]"><div className="absolute top-0 right-0 w-40 h-40 bg-[#1FA4A9] opacity-5 -mr-16 -mt-16 rounded-full group-hover/advice:scale-150 transition-transform duration-1000"></div><div className="flex items-center gap-4 mb-6"><Zap size={24} className="text-[#C9A24D] animate-pulse" /><h4 className="text-xs font-black uppercase tracking-widest text-[#C9A24D]">توجيه تكتيكي من "سيف"</h4></div><p className="text-md font-bold leading-relaxed opacity-90 italic">"{proc.description}"</p></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
