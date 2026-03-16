
import React, { useState, useMemo } from 'react';
import { 
  Gavel, Search, Filter, ChevronLeft, Info, FileText, 
  X, Scale, ShieldCheck, Library, ExternalLink, Download, 
  Globe, Bookmark, ArrowRight, Zap, Target, Award, Link as LinkIcon,
  Calendar, Hash, SlidersHorizontal, Trash2, CalendarDays
} from 'lucide-react';
import { CUSTOMS_POLICIES_DATA, UNIFIED_CUSTOMS_LAW } from '../constants';
import { CustomsPolicy } from '../types';

export const CustomsPoliciesView: React.FC = () => {
  const [policies] = useState<CustomsPolicy[]>(CUSTOMS_POLICIES_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [previewLawId, setPreviewLawId] = useState<string | null>(null);
  const [viewingPolicy, setViewingPolicy] = useState<CustomsPolicy | null>(null);
  
  // Advanced Search States
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [policyIdFilter, setPolicyIdFilter] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [summaryKeyword, setSummaryKeyword] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(policies.map(p => p.category)));
    return ['الكل', ...unique];
  }, [policies]);

  const filteredPolicies = useMemo(() => {
    return policies.filter(policy => {
      // 1. Basic Search (Title & Summary)
      const matchesSearch = policy.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           policy.summary.toLowerCase().includes(searchTerm.toLowerCase());
      
      // 2. Category Filter
      const matchesCategory = selectedCategory === 'الكل' || policy.category === selectedCategory;
      
      // 3. Policy ID Filter
      const matchesId = !policyIdFilter || policy.id.toString().includes(policyIdFilter);
      
      // 4. Keyword in Summary Only
      const matchesKeyword = !summaryKeyword || policy.summary.toLowerCase().includes(summaryKeyword.toLowerCase());
      
      // 5. Date Range Filter
      const policyDate = new Date(policy.date);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;
      
      let matchesDate = true;
      if (start && policyDate < start) matchesDate = false;
      if (end && policyDate > end) matchesDate = false;

      return matchesSearch && matchesCategory && matchesId && matchesKeyword && matchesDate;
    });
  }, [searchTerm, selectedCategory, policyIdFilter, summaryKeyword, startDate, endDate, policies]);

  const isoPoliciesCount = useMemo(() => 
    policies.filter(p => p.category.includes('ISO')).length
  , [policies]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('الكل');
    setPolicyIdFilter('');
    setStartDate('');
    setEndDate('');
    setSummaryKeyword('');
  };

  const isExternalUrl = (str: string) => {
    return str.startsWith('http://') || str.startsWith('https://') || str.includes('.gov.ae');
  };

  const LawPreviewModal = ({ lawId }: { lawId: string }) => {
    const law = UNIFIED_CUSTOMS_LAW.find(l => l.id === lawId);
    if (!law) return null;

    return (
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0B2C3D]/95 backdrop-blur-xl animate-fade-in">
        <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in border-4 border-[#C9A24D]">
           <div className="p-8 bg-[#0B2C3D] text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D]">
                    <Scale size={24} />
                 </div>
                 <div>
                    <h3 className="text-xl font-black">المرجع القانوني المعتمد</h3>
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">{law.id}</p>
                 </div>
              </div>
              <button onClick={() => setPreviewLawId(null)} className="p-2 hover:bg-white/10 rounded-xl transition-all">
                 <X size={24} />
              </button>
           </div>
           
           <div className="p-10 space-y-6 text-right">
              <div className="flex items-center gap-3 text-[#0B2C3D] mb-4">
                 <ShieldCheck size={24} className="text-green-500" />
                 <h4 className="text-lg font-black">{law.title}</h4>
              </div>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-inner">
                <p className="text-xl text-[#0B2C3D] font-medium leading-[1.8] text-justify">
                   "{law.content}"
                </p>
              </div>
              <div className="pt-4 flex gap-4">
                 <button className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] transition-all shadow-lg active:scale-95">
                    <ExternalLink size={18} />
                    فتح في القانون الموحد
                 </button>
              </div>
           </div>
        </div>
      </div>
    );
  };

  const handleReferenceClick = (ref: string) => {
    if (isExternalUrl(ref)) {
      window.open(ref, '_blank');
    } else {
      setPreviewLawId(ref);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Law Preview Modal */}
      {previewLawId && <LawPreviewModal lawId={previewLawId} />}

      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-8 relative">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2.5rem] flex items-center justify-center text-[#C9A24D] shadow-2xl relative overflow-hidden group">
             <div className="absolute inset-0 bg-[#1FA4A9] opacity-10 group-hover:opacity-30 transition-opacity"></div>
             <Globe size={40} className="relative z-10" />
             <div className="absolute top-2 right-2"><Zap size={16} className="text-[#1FA4A9] animate-pulse" /></div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="bg-[#0B2C3D] text-[#C9A24D] px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-white/10">Dubai Customs Compliance</span>
               <div className="flex items-center gap-1 text-[9px] text-[#1FA4A9] font-black uppercase tracking-widest bg-[#1FA4A9]/10 px-2 py-1 rounded-lg border border-[#1FA4A9]/20">
                  ISO Registry: Active
               </div>
            </div>
            <h1 className="text-5xl font-black text-[#0B2C3D] tracking-tighter">السياسات والامتثال المؤسسي</h1>
            <p className="text-gray-500 font-bold text-lg mt-1 opacity-70">مركز التحكم بالسياسات الجمركية ومعايير الآيزو العالمية المعتمدة.</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all ${showAdvanced ? 'bg-[#0B2C3D] text-[#C9A24D]' : 'bg-white text-gray-400 hover:text-[#0B2C3D]'}`}
            title="البحث المتقدم"
          >
            <SlidersHorizontal size={28} />
          </button>
          <div className="flex items-center gap-4 bg-white p-4 rounded-[2.5rem] shadow-sm border border-gray-100 relative group">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#C9A24D] rounded-l-full"></div>
            <div className="text-right border-l border-gray-100 pl-6 mr-2">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">سياسات الآيزو</p>
              <p className="text-2xl font-black text-[#0B2C3D]">{isoPoliciesCount} معيار</p>
            </div>
            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-inner group-hover:rotate-12 transition-transform">
               <Award size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Search Panel */}
      {showAdvanced && (
        <div className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-gray-100 mb-10 animate-fade-in">
           <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
              <div className="flex items-center gap-3">
                 <SlidersHorizontal size={20} className="text-[#1FA4A9]" />
                 <h3 className="text-xl font-black text-[#0B2C3D]">محددات البحث المتقدم</h3>
              </div>
              <button onClick={clearFilters} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-bold text-sm transition-colors">
                 <Trash2 size={16} /> مسح الكل
              </button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2 flex items-center gap-2">
                    <Hash size={12} /> رقم السياسة
                 </label>
                 <input 
                    type="text" 
                    value={policyIdFilter}
                    onChange={(e) => setPolicyIdFilter(e.target.value)}
                    placeholder="مثال: 1"
                    className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                 />
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2 flex items-center gap-2">
                    <Calendar size={12} /> من تاريخ
                 </label>
                 <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9] text-[#0B2C3D]"
                 />
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2 flex items-center gap-2">
                    <CalendarDays size={12} /> إلى تاريخ
                 </label>
                 <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9] text-[#0B2C3D]"
                 />
              </div>

              <div className="space-y-3">
                 <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2 flex items-center gap-2">
                    <FileText size={12} /> كلمات في الموجز
                 </label>
                 <input 
                    type="text" 
                    value={summaryKeyword}
                    onChange={(e) => setSummaryKeyword(e.target.value)}
                    placeholder="كلمات مفتاحية..."
                    className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                 />
              </div>
           </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-80 shrink-0 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
             <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2"><Filter size={16} /> تصفية حسب التصنيف</h3>
             <div className="space-y-2">
                {categories.map(cat => (
                  <button 
                    key={cat} 
                    onClick={() => setSelectedCategory(cat)} 
                    className={`w-full text-right p-4 rounded-2xl transition-all flex items-center justify-between font-black text-sm ${selectedCategory === cat ? 'bg-[#1FA4A9] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
                  >
                    {cat}
                    {selectedCategory === cat && <ChevronLeft size={16} />}
                  </button>
                ))}
             </div>
          </div>
          
          <div className="bg-[#0B2C3D] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group">
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#C9A24D] opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
             <h4 className="text-xs font-black text-[#C9A24D] uppercase tracking-widest mb-4 flex items-center gap-2"><Target size={16} /> تنبيه المفتش</h4>
             <p className="text-xs font-bold text-blue-100/70 leading-relaxed italic">
               "الالتزام بالسياسات الجمركية هو خط الدفاع الأول لحماية أمن واقتصاد الدولة."
             </p>
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-4">
             <div className="relative flex-1 w-full">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  placeholder="ابحث في العناوين أو النصوص العامة..." 
                  className="w-full bg-[#F2F4F6] border-2 border-transparent focus:border-[#1FA4A9] rounded-2xl pr-12 pl-6 py-4 outline-none font-bold text-[#0B2C3D] transition-all" 
                />
             </div>
             {searchTerm && (
                <button onClick={() => setSearchTerm('')} className="bg-gray-50 p-4 rounded-2xl text-gray-400 hover:text-red-500 transition-colors">
                  <X size={20} />
                </button>
             )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPolicies.map((policy) => (
              <div 
                key={policy.id} 
                onClick={() => setViewingPolicy(policy)}
                className={`bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl hover:border-[#1FA4A9]/30 transition-all group flex flex-col cursor-pointer relative overflow-hidden animate-fade-in ${policy.category.includes('ISO') ? 'border-r-[12px] border-r-[#C9A24D]' : 'border-r-[12px] border-r-[#0B2C3D]'}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white transition-all shadow-inner`}>
                    {policy.category.includes('ISO') ? <Globe size={24} /> : <FileText size={24} />}
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] font-black text-gray-300 uppercase bg-gray-50 px-3 py-1 rounded-lg">ID: {policy.id}</span>
                    <span className="text-[9px] font-bold text-gray-400 mt-1">{policy.date}</span>
                  </div>
                </div>
                <h3 className="text-xl font-black text-[#0B2C3D] mb-4 leading-tight group-hover:text-[#1FA4A9] transition-colors">{policy.title}</h3>
                <p className="text-sm text-gray-500 font-bold line-clamp-3 mb-8 flex-1">{policy.summary}</p>
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                   <div className="flex items-center gap-2">
                      <ShieldCheck size={14} className="text-green-500" />
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سياسة معتمدة {policy.date.split('-')[0]}</span>
                   </div>
                   <ChevronLeft size={16} className="text-[#1FA4A9] group-hover:-translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
          
          {filteredPolicies.length === 0 && (
             <div className="bg-white p-32 rounded-[3.5rem] text-center border-2 border-dashed border-gray-200">
                <Library size={80} className="mx-auto text-gray-100 mb-8" />
                <h3 className="text-3xl font-black text-gray-300 mb-4">لا توجد سياسات مطابقة للبحث</h3>
                <button onClick={clearFilters} className="bg-[#0B2C3D] text-[#C9A24D] px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all">
                  إعادة تعيين البحث
                </button>
             </div>
          )}
        </div>
      </div>

      {/* Full Content Viewing Modal */}
      {viewingPolicy && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-[#0B2C3D]/90 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col my-auto max-h-[90vh]">
             <div className={`p-10 text-white flex items-center justify-between ${viewingPolicy.category.includes('ISO') ? 'bg-[#C9A24D]' : 'bg-[#1FA4A9]'}`}>
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center shadow-inner border border-white/20">
                      {viewingPolicy.category.includes('ISO') ? <Globe size={32} /> : <Gavel size={32} />}
                   </div>
                   <div>
                      <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.4em] mb-1 block">Customs Policy Reader</span>
                      <h3 className="text-2xl font-black">{viewingPolicy.title}</h3>
                   </div>
                </div>
                <button onClick={() => setViewingPolicy(null)} className="p-3 hover:bg-black/10 rounded-2xl transition-all"><X size={32} /></button>
             </div>
             <div className="p-12 overflow-y-auto custom-scroll space-y-10">
                <div className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 shadow-inner relative">
                   <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9] opacity-20"></div>
                   <div className="flex items-center gap-2 mb-4">
                      <Calendar size={14} className="text-gray-400" />
                      <span className="text-xs font-black text-gray-400 uppercase tracking-widest">تاريخ السياسة: {viewingPolicy.date}</span>
                   </div>
                   <p className="text-xl text-gray-600 font-bold leading-[2] text-justify whitespace-pre-wrap">
                      {viewingPolicy.content || viewingPolicy.summary}
                   </p>
                </div>
                
                {viewingPolicy.references && viewingPolicy.references.length > 0 && (
                  <div className="space-y-6 pt-10 border-t border-gray-100">
                    <h4 className="text-[11px] font-black text-[#C9A24D] uppercase tracking-[0.3em] flex items-center gap-3">
                       <Bookmark size={18} /> المراجع والوثائق المرتبطة
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {viewingPolicy.references.map((ref, idx) => {
                        const isExt = isExternalUrl(ref);
                        const isInternalLaw = UNIFIED_CUSTOMS_LAW.some(l => l.id === ref);
                        
                        return (
                          <button 
                            key={idx} 
                            onClick={() => handleReferenceClick(ref)}
                            className={`p-5 bg-white border-2 rounded-2xl flex items-center justify-between transition-all group/ref shadow-sm ${
                              isExt ? 'border-blue-100 hover:border-blue-400 hover:bg-blue-50' : 
                              isInternalLaw ? 'border-gray-100 hover:border-[#C9A24D] hover:bg-amber-50' : 
                              'border-gray-50 cursor-default opacity-80'
                            }`}
                          >
                             <div className="flex items-center gap-3">
                                {isExt ? (
                                  <LinkIcon size={18} className="text-blue-500 group-hover/ref:scale-110 transition-transform" />
                                ) : (
                                  <Scale size={18} className="text-[#1FA4A9] group-hover/ref:text-[#C9A24D]" />
                                )}
                                <span className="text-sm font-black text-[#0B2C3D] truncate max-w-[200px]">{ref}</span>
                             </div>
                             {(isExt || isInternalLaw) && (
                               <div className="flex items-center gap-2">
                                  <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest hidden group-hover/ref:inline">
                                    {isExt ? 'Open External' : 'View Article'}
                                  </span>
                                  {isExt ? (
                                    <ExternalLink size={16} className="text-blue-400" />
                                  ) : (
                                    <ArrowRight size={16} className="text-gray-200 rotate-180 group-hover/ref:text-[#C9A24D]" />
                                  )}
                               </div>
                             )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
             </div>
             <div className="p-8 bg-gray-50 border-t border-gray-100 flex gap-4">
                <button className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-5 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all">
                   <Download size={24} />
                   تحميل الوثيقة المعتمدة (PDF)
                </button>
                <button onClick={() => setViewingPolicy(null)} className="px-12 py-5 bg-white border border-gray-200 text-gray-500 rounded-2xl font-black hover:bg-gray-100 transition-all">إغلاق</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};
