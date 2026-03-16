
import React, { useState, useMemo } from 'react';
import { 
  Gavel, Search, BookOpen, ChevronLeft, ShieldCheck, Scale, Info, 
  ExternalLink, Copy, Check, Filter, X, MessageSquare, ArrowRight, 
  Bookmark, BookOpenCheck, Maximize2, CheckCircle2, Hash, Download,
  Zap, RefreshCw
} from 'lucide-react';
import { UNIFIED_CUSTOMS_LAW } from '../constants';
import { downloadAsDocument } from '../utils/downloadUtils';

const HighlightMatch: React.FC<{ text: string, term: string }> = ({ text, term }) => {
  if (!term.trim()) return <>{text}</>;
  const words = term.trim().split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) return <>{text}</>;
  const escapedWords = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = escapedWords.map(w => w.replace(/[أإآا]/g, '[أإآا]').replace(/[ةه]/g, '[ةه]').replace(/[ىي]/g, '[ىي]')).join('|');
  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = text.split(regex);
  return <>{parts.map((part, i) => regex.test(part) ? <mark key={i} className="bg-[#C9A24D]/40 text-[#0B2C3D] font-black rounded-sm px-0.5 border-b border-[#C9A24D]">{part}</mark> : <span key={i}>{part}</span>)}</>;
};

export const UnifiedCustomsLawView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [readingArticleId, setReadingArticleId] = useState<string | null>(null);

  const normalizeText = (text: string) => text ? text.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[\u064B-\u0652]/g, '').trim() : '';

  const filteredLaw = useMemo(() => {
    const term = normalizeText(searchTerm);
    if (!term) return UNIFIED_CUSTOMS_LAW;
    return UNIFIED_CUSTOMS_LAW.filter(article => 
      normalizeText(article.title).includes(term) || 
      normalizeText(article.content).includes(term) || 
      normalizeText(article.id).includes(term)
    );
  }, [searchTerm]);

  const handleCopy = (e: React.MouseEvent, text: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownloadLaw = (article: any) => {
    downloadAsDocument(
      article.title,
      `مرجع المادة: ${article.id}\n\nنص المادة:\n${article.content}\n\nحالة المادة: سارية ومعتمدة لدى مجلس التعاون الخليجي.`,
      `Customs_Law_${article.id}`
    );
  };

  const quickSearches = [
    { label: 'التهريب', term: 'تهريب' },
    { label: 'التفتيش الذاتي', term: '142' },
    { label: 'الغرامات', term: 'غرامة' },
    { label: 'الحجز المؤقت', term: '46' },
    { label: 'التعريفة', term: '10' }
  ];

  const currentReadingArticle = useMemo(() => UNIFIED_CUSTOMS_LAW.find(a => a.id === readingArticleId), [readingArticleId]);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen font-tajawal">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <Scale className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D]">نظام "قانون" الجمارك الموحد لدول مجلس التعاون</span>
          </div>
          <h1 className="text-5xl font-black text-[#0B2C3D] mb-3 tracking-tighter">المرجع القانوني للمفتش</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">الوصول السريع لنصوص ومواد قانون الجمارك الموحد المعتمدة لدعم اتخاذ القرار الميداني الدقيق.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-6 py-4 rounded-[1.8rem] shadow-sm border border-gray-100 flex items-center gap-4 shrink-0">
             <div className="w-12 h-12 bg-[#1FA4A9]/10 rounded-2xl flex items-center justify-center text-[#1FA4A9]"><BookOpen size={24} /></div>
             <div className="text-right">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">إجمالي المواد</p>
                <p className="text-2xl font-black text-[#0B2C3D]">{UNIFIED_CUSTOMS_LAW.length}</p>
             </div>
          </div>
          <div className="w-16 h-16 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D] shadow-xl shrink-0 border-b-4 border-[#A68339]"><Gavel size={32} /></div>
        </div>
      </div>

      {/* Advanced Search & Filtering Section */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-gray-100 mb-10 group/searchpanel transition-all hover:shadow-2xl">
        <div className="flex flex-col md:flex-row items-stretch gap-6">
          <div className="relative flex-1">
            <Search size={28} className={`absolute right-6 top-1/2 -translate-y-1/2 transition-all duration-300 ${searchTerm ? 'text-[#1FA4A9] scale-110' : 'text-gray-300'}`} />
            <input 
              type="text" 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              placeholder="ابحث برقم المادة أو كلمات مفتاحية (تهريب، معاينة، عقوبات، أمتعة)..." 
              className="w-full bg-[#F8FAFC] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2.5rem] pr-16 pl-12 py-7 outline-none font-black text-[#0B2C3D] transition-all text-2xl shadow-inner placeholder:text-gray-300" 
            />
            {searchTerm && (
              <button 
                onClick={() => setSearchTerm('')} 
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"
              >
                <X size={24} />
              </button>
            )}
          </div>
          <div className="bg-[#0B2C3D] text-white px-10 py-7 rounded-[2.2rem] shadow-lg shrink-0 flex flex-col items-center justify-center border-b-8 border-[#C9A24D]">
             <div className="flex items-center gap-3">
               <Hash size={24} className="text-[#C9A24D]" />
               <span className="text-xl font-black">نتائج البحث</span>
             </div>
             <span className="text-xs font-black text-blue-100/40 uppercase tracking-widest mt-1">{filteredLaw.length} مادة مطابقة</span>
          </div>
        </div>

        {/* Quick Access Filters */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
           <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 ml-2">
              <Zap size={14} className="text-[#C9A24D]" /> روابط تكتيكية سريعة:
           </div>
           {quickSearches.map((item, i) => (
             <button 
               key={i} 
               onClick={() => setSearchTerm(item.term)}
               className="px-6 py-3 bg-white border-2 border-gray-100 rounded-2xl text-xs font-black text-[#0B2C3D] hover:border-[#1FA4A9] hover:bg-blue-50 transition-all shadow-sm flex items-center gap-2 active:scale-95 group"
             >
                <Search size={14} className="text-[#1FA4A9] group-hover:scale-110 transition-transform" />
                {item.label}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredLaw.map((article) => (
          <div key={article.id} onClick={() => setReadingArticleId(article.id)} className="bg-white rounded-[3rem] p-10 shadow-sm border-2 border-transparent hover:border-[#1FA4A9] hover:shadow-2xl transition-all group flex flex-col relative overflow-hidden cursor-pointer">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9] opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white transition-all shadow-inner"><BookOpenCheck size={28} /></div>
                <div>
                   <span className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-[0.25em] bg-[#1FA4A9]/10 px-3 py-1 rounded-lg mb-1 inline-block">Ref: {article.id.toUpperCase()}</span>
                   <h3 className="text-xl font-black text-[#0B2C3D] group-hover:text-[#1FA4A9] transition-colors leading-tight"><HighlightMatch text={article.title} term={searchTerm} /></h3>
                </div>
              </div>
            </div>
            <div className="flex-1 bg-gray-50/50 p-6 rounded-[2rem] border border-gray-100 mb-8 relative group/text overflow-hidden">
               <p className="text-md text-gray-600 font-bold leading-relaxed line-clamp-4 text-justify"><HighlightMatch text={article.content} term={searchTerm} /></p>
               <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent opacity-60"></div>
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover/text:opacity-100 transition-all transform translate-y-2 group-hover/text:translate-y-0"><span className="bg-[#0B2C3D] text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-2"><Maximize2 size={10} /> دخول وضع القراءة</span></div>
            </div>
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
              <div className="flex items-center gap-2 text-[#1FA4A9] font-black text-[10px] uppercase tracking-widest"><ShieldCheck size={16} className="text-green-500" />نص معتمد</div>
              <div className="flex gap-2">
                <button onClick={(e) => { e.stopPropagation(); handleDownloadLaw(article); }} className="p-3 rounded-xl bg-gray-50 text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-100 transition-all"><Download size={18} /></button>
                <button onClick={(e) => handleCopy(e, `${article.title}\n${article.content}`, article.id)} className={`p-3 rounded-xl transition-all ${copiedId === article.id ? 'bg-green-50 text-green-600 shadow-inner' : 'bg-gray-50 text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-100'}`} title="نسخ المادة">{copiedId === article.id ? <Check size={18} /> : <Copy size={18} />}</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {readingArticleId && currentReadingArticle && (
        <div className="fixed inset-0 z-[160] flex items-center justify-center p-6 bg-[#0B2C3D]/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
           <div className="bg-white w-full max-w-3xl rounded-[4rem] shadow-[0_40px_100px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col my-auto border-4 border-white/10 animate-fade-in">
              <div className="p-10 bg-[#1FA4A9] text-white flex items-center justify-between relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse"></div>
                 <div className="flex items-center gap-8 relative z-10">
                    <div className="w-20 h-20 bg-white/20 rounded-[2.5rem] flex items-center justify-center text-white shadow-inner border border-white/20"><Gavel size={40} /></div>
                    <div><span className="text-[10px] font-black text-white/60 uppercase tracking-[0.4em] mb-2 block">Unified Customs Statute</span><h2 className="text-3xl font-black">{currentReadingArticle.title}</h2></div>
                 </div>
                 <button onClick={() => setReadingArticleId(null)} className="p-4 hover:bg-black/10 rounded-[1.5rem] transition-all relative z-10 group"><X size={32} className="group-hover:rotate-90 transition-transform" /></button>
              </div>
              <div className="p-12 md:p-16 space-y-12 overflow-y-auto custom-scroll max-h-[60vh] bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]">
                 <div className="bg-white p-12 rounded-[3.5rem] shadow-inner border border-gray-100 relative"><div className="absolute top-0 right-10 w-px h-full bg-[#1FA4A9]/10"></div><p className="text-2xl md:text-3xl text-[#0B2C3D] font-medium leading-[2.2] text-justify pr-10">{currentReadingArticle.content}</p></div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="bg-gray-50 p-8 rounded-[2.5rem] border border-gray-200"><h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Bookmark size={14} className="text-[#C9A24D]" /> حالة المادة</h4><div className="flex items-center gap-3"><CheckCircle2 size={24} className="text-green-500" /><span className="text-lg font-black text-[#0B2C3D]">سارية ومنفذة حالياً</span></div></div><div className="bg-[#0B2C3D] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group/consult"><div className="absolute bottom-0 right-0 w-32 h-32 bg-[#C9A24D] opacity-10 rounded-full blur-2xl group-hover/consult:scale-150 transition-transform"></div><h4 className="text-[10px] font-black text-blue-100/40 uppercase tracking-widest mb-4">استشارة ذكية</h4><p className="text-xs font-bold text-blue-100 leading-relaxed mb-6">اسأل سيف عن كيفية تطبيق هذه المادة في السيناريوهات الميدانية.</p><button className="w-full bg-[#C9A24D] text-[#0B2C3D] py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 hover:bg-white transition-all"><MessageSquare size={14} /> استشارة سيف الميدانية</button></div></div>
              </div>
              <div className="p-10 bg-gray-50 border-t border-gray-100 flex flex-col md:flex-row gap-6">
                 <button onClick={() => handleDownloadLaw(currentReadingArticle)} className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-5 rounded-[2rem] font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4"><Download size={24} /> حفظ المادة رقمياً (Offline)</button>
                 <button onClick={() => setReadingArticleId(null)} className="px-12 py-5 bg-white border-2 border-gray-200 text-gray-500 rounded-[2rem] font-black hover:bg-gray-100 transition-all">إغلاق العرض</button>
              </div>
           </div>
        </div>
      )}

      {filteredLaw.length === 0 && (
        <div className="bg-white p-32 rounded-[4rem] text-center border-2 border-dashed border-gray-200 flex flex-col items-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gray-100 rounded-full blur-2xl animate-pulse"></div>
            <Scale size={100} className="text-gray-100 relative z-10" />
          </div>
          <h3 className="text-3xl font-black text-[#0B2C3D]/30 mb-4">لا توجد مواد تطابق بحثك عن "{searchTerm}"</h3>
          <p className="text-gray-400 font-bold max-w-md">حاول البحث بكلمة مفتاحية مختلفة أو برقم المادة مباشرة.</p>
          <button onClick={() => setSearchTerm('')} className="mt-8 bg-[#0B2C3D] text-[#C9A24D] px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
             <RefreshCw size={20} /> عرض كافة المواد
          </button>
        </div>
      )}

      <div className="mt-12 bg-[#0B2C3D] rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden group/footer">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32 group/footer:scale-125 transition-transform duration-700"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-2xl"><h2 className="text-3xl font-black mb-4 flex items-center gap-4"><Info className="text-[#C9A24D]" size={32} /> تحميل المرجع الكامل الموحد</h2><p className="text-gray-400 font-bold text-lg leading-relaxed">يمكنك تحميل نسخة PDF الرسمية المحدثة لنظام "قانون" الجمارك الموحد لدول مجلس التعاون الخليجي (الإصدار السادس) ولائحته التنفيذية ومذكرته الإيضاحية.</p></div>
          <div className="flex flex-col sm:flex-row gap-4"><a href="#" className="bg-[#C9A24D] text-[#0B2C3D] px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-3 active:scale-95 whitespace-nowrap"><Download size={24} /> تحميل القانون كاملاً</a><button className="bg-white/10 border border-white/20 text-white px-8 py-5 rounded-[2rem] font-black text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-3 active:scale-95"><History size={24} />سجل التعديلات</button></div>
        </div>
      </div>
    </div>
  );
};
