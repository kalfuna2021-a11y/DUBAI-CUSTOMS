
import React, { useState, useMemo } from 'react';
import { 
  Database, Plus, Search, FileText, BarChart, ShieldCheck, 
  ExternalLink, X, Info, Gavel, AlertCircle, CheckCircle2, 
  ChevronDown, Scale, Save, AlertTriangle, Binoculars, Zap,
  MessageSquare, Trash2, Edit3, Bookmark, ArrowUpRight, Shield
} from 'lucide-react';
import { KNOWLEDGE_BASE, UNIFIED_CUSTOMS_LAW } from '../constants';

export const AdminPanel: React.FC = () => {
  const [selectedLawId, setSelectedLawId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Form State
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newCategory, setNewCategory] = useState('إجراءات الميدان');
  const [newRef, setNewRef] = useState(UNIFIED_CUSTOMS_LAW[0].id);

  const handleSaveKBEntry = () => {
    if (!newQuestion.trim() || !newAnswer.trim()) {
      alert('يرجى إكمال كافة الحقول المطلوبة قبل الحفظ.');
      return;
    }

    // التحقق من صحة المرجع القانوني
    const isValidRef = UNIFIED_CUSTOMS_LAW.some(l => l.id === newRef);
    if (!isValidRef) {
      alert('المرجع القانوني المختار غير صالح أو لم يعد موجوداً في النظام.');
      return;
    }

    // محاكاة حفظ ناجح
    console.log('Saved new linked legal advisory entry:', {
      category: newCategory,
      reference: newRef,
      question: newQuestion,
      answer: newAnswer
    });
    
    setIsAddModalOpen(false);
    setNewQuestion('');
    setNewAnswer('');
    alert('تم إضافة الحالة وربطها بالمادة القانونية بنجاح.');
  };

  const getLawArticle = (id: string) => {
    return UNIFIED_CUSTOMS_LAW.find(law => law.id === id);
  };

  const filteredKB = KNOWLEDGE_BASE.filter(item => 
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.category.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.reference.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedLawPreview = useMemo(() => getLawArticle(newRef), [newRef]);

  const LawPreviewModal = ({ lawId }: { lawId: string }) => {
    const law = getLawArticle(lawId);
    if (!law) return null;

    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#0B2C3D]/90 backdrop-blur-sm animate-fade-in">
        <div className="bg-white w-full max-w-lg rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in border-4 border-[#C9A24D]">
           <div className="p-8 bg-[#0B2C3D] text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D]">
                    <Gavel size={24} />
                 </div>
                 <div>
                    <h3 className="text-xl font-black">المرجع القانوني الموثق</h3>
                    <p className="text-white/80 text-[10px] font-bold uppercase tracking-widest">{law.id}</p>
                 </div>
              </div>
              <button onClick={() => setSelectedLawId(null)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
                 <X size={24} />
              </button>
           </div>
           
           <div className="p-10 space-y-6">
              <div className="flex items-center gap-3 text-[#0B2C3D]">
                 <CheckCircle2 size={24} className="text-green-500" />
                 <h4 className="text-lg font-black">{law.title}</h4>
              </div>
              <p className="text-md text-gray-600 font-bold leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-100 italic">
                 "{law.content}"
              </p>
              <div className="pt-4 flex gap-4">
                 <button className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-105 transition-all shadow-lg active:scale-95">
                    <ExternalLink size={18} />
                    فتح في القانون الموحد
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 max-w-7xl mx-auto animate-fade-in pb-32 font-tajawal">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <ShieldCheck className="text-[#1FA4A9]" size={24} />
            <h1 className="text-4xl font-black text-[#0B2C3D] tracking-tighter">إدارة الروابط القانونية الذكية</h1>
          </div>
          <p className="text-gray-500 font-bold text-lg">منصة التحكم في ربط استشارات المساعد "سيف" بمواد قانون الجمارك الموحد.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-[#1FA4A9] text-white px-10 py-5 rounded-[1.5rem] font-black flex items-center gap-3 hover:bg-[#188b8f] transition-all shadow-xl active:scale-95 border-b-4 border-[#126c6f]"
        >
          <Plus size={24} /> إضافة حالة مربوطة قانونياً
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'إجمالي الحالات الموثقة', value: KNOWLEDGE_BASE.length, icon: Database, color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'روابط قانونية فعالة', value: KNOWLEDGE_BASE.filter(k => !!getLawArticle(k.reference)).length, icon: Scale, color: 'text-green-500', bg: 'bg-green-50' },
          { label: 'تغطية مواد القانون', value: `${Math.round((KNOWLEDGE_BASE.length / UNIFIED_CUSTOMS_LAW.length) * 100)}%`, icon: Bookmark, color: 'text-[#C9A24D]', bg: 'bg-amber-50' },
          { label: 'دقة الردود القانونية', value: '100%', icon: Zap, color: 'text-purple-500', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col gap-4 group hover:shadow-lg transition-all">
            <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <span className="text-3xl font-black text-[#0B2C3D]">{stat.value}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-10 border-b border-gray-50 bg-gray-50/50 flex flex-col md:flex-row items-center justify-between gap-8">
          <h3 className="font-black text-2xl text-[#0B2C3D] flex items-center gap-4">
             <FileText className="text-[#1FA4A9]" size={28} />
             أرشيف التدقيق الاستباقي (Knowledge Index)
          </h3>
          <div className="relative w-full md:w-[450px]">
            <Search size={22} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" />
            <input 
              type="text" 
              placeholder="البحث في الأسئلة، التصنيفات، أو المراجع..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border-4 border-transparent focus:border-[#1FA4A9]/20 rounded-[1.8rem] pr-16 pl-8 py-4 text-sm font-bold outline-none shadow-sm transition-all"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead className="bg-white text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-100">
              <tr>
                <th className="px-10 py-8">المعرف الرقمي</th>
                <th className="px-10 py-8">الموضوع</th>
                <th className="px-10 py-8">الحالة الميدانية</th>
                <th className="px-10 py-8">المرجع القانوني</th>
                <th className="px-10 py-8 text-center">الإجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {filteredKB.map((item) => {
                const linkedLaw = getLawArticle(item.reference);
                return (
                  <tr key={item.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-10 py-8 font-black text-gray-300">#KB-{item.id.toString().padStart(3, '0')}</td>
                    <td className="px-10 py-8">
                      <span className="bg-[#1FA4A9]/10 text-[#1FA4A9] px-4 py-1.5 rounded-xl text-[10px] font-black uppercase border border-[#1FA4A9]/10">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-[#0B2C3D] font-black text-lg max-w-md group-hover:text-[#1FA4A9] transition-colors">{item.question}</td>
                    <td className="px-10 py-8">
                      {linkedLaw ? (
                        <button 
                          onClick={() => setSelectedLawId(item.reference)}
                          className="flex items-center gap-3 text-[#0B2C3D] font-black bg-white border-2 border-gray-100 px-5 py-2.5 rounded-2xl hover:border-[#C9A24D] hover:text-[#C9A24D] transition-all group/ref shadow-sm"
                        >
                           <Gavel size={18} className="text-[#C9A24D]" />
                           <span className="text-xs uppercase tracking-widest">{linkedLaw.id}</span>
                           <ArrowUpRight size={16} className="opacity-0 group-hover/ref:opacity-100 transition-all mr-1" />
                        </button>
                      ) : (
                        <div className="flex items-center gap-3 text-red-400 font-bold bg-red-50 px-5 py-2.5 rounded-2xl border border-dashed border-red-100">
                           <AlertTriangle size={18} />
                           <span className="text-xs">رابط مفقود</span>
                        </div>
                      )}
                    </td>
                    <td className="px-10 py-8 text-center">
                       <div className="flex items-center justify-center gap-3">
                          <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-blue-50 hover:text-blue-600 transition-all"><Edit3 size={18}/></button>
                          <button className="p-3 bg-gray-50 text-gray-400 rounded-xl hover:bg-red-50 hover:text-red-600 transition-all"><Trash2 size={18}/></button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0B2C3D]/90 backdrop-blur-md animate-fade-in overflow-y-auto">
           <div className="bg-white w-full max-w-3xl rounded-[4rem] shadow-2xl overflow-hidden animate-fade-in flex flex-col my-auto max-h-[90vh]">
              <div className="p-10 bg-[#0B2C3D] text-white flex items-center justify-between border-b-[12px] border-[#C9A24D]">
                 <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D] shadow-xl">
                       <Plus size={32} />
                    </div>
                    <div>
                       <h3 className="text-3xl font-black">إضافة استشارة قانونية مربوطة</h3>
                       <p className="text-blue-100/60 text-xs font-bold uppercase tracking-widest">Documented Link Protocol</p>
                    </div>
                 </div>
                 <button onClick={() => setIsAddModalOpen(false)} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
                    <X size={32} />
                 </button>
              </div>
              
              <div className="p-12 space-y-10 overflow-y-auto custom-scroll">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                       <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mr-2">التصنيف الموضوعي</label>
                       <input 
                         type="text"
                         value={newCategory}
                         onChange={(e) => setNewCategory(e.target.value)}
                         placeholder="مثال: القيمة الجمركية، الأمتعة..."
                         className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 rounded-2xl px-8 py-5 font-black text-[#0B2C3D] outline-none transition-all"
                       />
                    </div>
                    
                    <div className="space-y-4">
                       <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mr-2">اختيار السند القانوني (Reference)</label>
                       <div className="relative">
                          <Scale className="absolute right-6 top-1/2 -translate-y-1/2 text-[#C9A24D]" size={24} />
                          <select 
                            value={newRef}
                            onChange={(e) => setNewRef(e.target.value)}
                            className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 rounded-2xl pr-16 pl-10 py-5 font-black text-[#0B2C3D] outline-none appearance-none cursor-pointer transition-all"
                          >
                             {UNIFIED_CUSTOMS_LAW.map(law => (
                               <option key={law.id} value={law.id}>{law.id} - {law.title}</option>
                             ))}
                          </select>
                          <ChevronDown className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
                       </div>
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mr-2">نص السؤال / الحالة الميدانية</label>
                    <textarea 
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      rows={2}
                      placeholder="كيف يتم التعامل مع..."
                      className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 rounded-3xl px-8 py-6 font-black text-[#0B2C3D] outline-none resize-none transition-all"
                    />
                 </div>

                 <div className="space-y-4">
                    <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block mr-2">الإجابة الميدانية المعتمدة</label>
                    <textarea 
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      rows={3}
                      placeholder="يتم تحرير محضر..."
                      className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 rounded-3xl px-8 py-6 font-black text-[#0B2C3D] outline-none resize-none transition-all"
                    />
                 </div>

                 {/* LIVE PREVIEW OF SELECTED LAW */}
                 {selectedLawPreview && (
                   <div className="animate-fade-in">
                      <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-3 mr-2">
                        <Binoculars size={18} className="text-[#1FA4A9]" />
                        معاينة السند القانوني المختار (تحقق الربط)
                      </h4>
                      <div className="bg-blue-50/50 p-8 rounded-[2.5rem] border-2 border-blue-100 relative group/preview shadow-inner">
                         <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9] opacity-40"></div>
                         <div className="flex items-center gap-3 mb-4 text-[#0B2C3D]">
                            <Scale size={20} className="text-[#C9A24D]" />
                            <span className="font-black">{selectedLawPreview.title}</span>
                         </div>
                         <p className="text-md text-blue-900 font-bold leading-relaxed italic">
                            "{selectedLawPreview.content}"
                         </p>
                      </div>
                      <div className="flex items-center gap-3 mt-6 bg-green-50 p-4 rounded-2xl border border-green-100">
                         <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                         <p className="text-[10px] text-green-800 font-black italic">تم التحقق: هذا الربط سيقوم بتوليد شارة "مرجع مؤصل" في واجهة المفتش تلقائياً.</p>
                      </div>
                   </div>
                 )}

                 <div className="pt-8 border-t border-gray-100 flex gap-6">
                    <button 
                      onClick={handleSaveKBEntry}
                      className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-6 rounded-2xl font-black text-xl shadow-2xl flex items-center justify-center gap-4 hover:scale-[1.02] active:scale-95 transition-all border-b-8 border-[#A68339]"
                    >
                       <Save size={28} />
                       حفظ واعتماد الربط القانوني
                    </button>
                    <button onClick={() => setIsAddModalOpen(false)} className="px-12 py-6 bg-gray-100 border-2 border-gray-200 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-all">إلغاء</button>
                 </div>
              </div>
           </div>
        </div>
      )}

      {selectedLawId && <LawPreviewModal lawId={selectedLawId} />}
    </div>
  );
};
