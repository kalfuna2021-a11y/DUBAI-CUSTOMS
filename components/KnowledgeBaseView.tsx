
import React, { useState, useMemo, useRef } from 'react';
import { 
  BookOpen, Search, Filter, Gavel, ExternalLink, ChevronLeft, 
  ShieldCheck, Info, HelpCircle, ArrowRight, Bookmark,
  Scale, MessageSquare, CheckCircle2, Zap, X, Database,
  ArrowUpRight, ShieldQuestion, FileText, RefreshCw, 
  BrainCircuit, Sparkles, Loader2, Target, Gauge, Radio,
  Volume2, Link2, Maximize2, AlertTriangle, FileSearch
} from 'lucide-react';
import { KNOWLEDGE_BASE, UNIFIED_CUSTOMS_LAW } from '../constants';
import { semanticKnowledgeSearch, generateSpeech, decode, decodeAudioData } from '../geminiService';
import { PersonaType } from '../types';

export const KnowledgeBaseView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [previewLawId, setPreviewLawId] = useState<string | null>(null);
  
  // AI Semantic States
  const [isAiMode, setIsAiMode] = useState(false);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiResults, setAiResults] = useState<{ id: number; score: number; reasoningAr: string }[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(KNOWLEDGE_BASE.map(item => item.category)));
    return ['الكل', ...unique];
  }, []);

  const handleAiSearch = async (termOverride?: string) => {
    const term = termOverride || searchTerm;
    if (!term.trim()) return;
    setIsAiSearching(true);
    try {
      const results = await semanticKnowledgeSearch(term);
      setAiResults(results);
      if (results.length > 0) {
        // نطق أول نتيجة كملخص سريع
        const topMatch = KNOWLEDGE_BASE.find(k => k.id === results[0].id);
        if (topMatch) {
          speakAdvisory(`يا زميلي، وجدت لك حالة مطابقة بنسبة ${results[0].score} بالمائة. ${results[0].reasoningAr}`);
        }
      }
    } catch (error: any) {
      console.error(error);
      alert(error.message || "حدث خطأ أثناء البحث الذكي.");
    } finally {
      setIsAiSearching(false);
    }
  };

  const toggleAiMode = () => {
    const newMode = !isAiMode;
    setIsAiMode(newMode);
    if (newMode && searchTerm.trim()) {
      handleAiSearch();
    }
  };

  const stopAudio = () => {
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
      currentSourceRef.current = null;
    }
    setIsSpeaking(false);
  };

  const speakAdvisory = async (text: string) => {
    stopAudio();
    setIsSpeaking(true);
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const base64Audio = await generateSpeech(text, PersonaType.SAIF);
      if (base64Audio) {
        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        currentSourceRef.current = source;
        source.start();
      }
    } catch (e) {
      setIsSpeaking(false);
    }
  };

  const displayKB = useMemo(() => {
    if (isAiMode && aiResults.length > 0) {
      return aiResults.map(res => {
        const item = KNOWLEDGE_BASE.find(k => k.id === res.id);
        return item ? { ...item, aiScore: res.score, aiReasoning: res.reasoningAr } : null;
      }).filter(Boolean);
    }

    return KNOWLEDGE_BASE.filter(item => {
      const searchStr = searchTerm.toLowerCase();
      const matchesSearch = item.question.toLowerCase().includes(searchStr) || 
                           item.answer.toLowerCase().includes(searchStr);
      const matchesCategory = selectedCategory === 'الكل' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, isAiMode, aiResults]);

  const LawPreviewModal = ({ lawId }: { lawId: string }) => {
    const law = UNIFIED_CUSTOMS_LAW.find(l => l.id === lawId);
    if (!law) return null;

    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#0B2C3D]/95 backdrop-blur-xl animate-fade-in">
        <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-fade-in border-4 border-[#C9A24D]">
           <div className="p-8 bg-[#0B2C3D] text-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D] shadow-lg">
                    <Scale size={32} />
                 </div>
                 <div>
                    <h3 className="text-2xl font-black">المرجع القانوني المعتمد</h3>
                    <p className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Article Reference: {law.id}</p>
                 </div>
              </div>
              <button onClick={() => setPreviewLawId(null)} className="p-3 hover:bg-white/10 rounded-2xl transition-all">
                 <X size={28} />
              </button>
           </div>
           
           <div className="p-12 space-y-8 text-right">
              <div className="flex items-center gap-4 text-[#0B2C3D] mb-4">
                 <CheckCircle2 size={28} className="text-green-500" />
                 <h4 className="text-2xl font-black">{law.title}</h4>
              </div>
              <div className="bg-gray-50 p-10 rounded-[2.5rem] border-2 border-gray-100 shadow-inner relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-1.5 h-full bg-[#1FA4A9] opacity-30"></div>
                <p className="text-2xl text-[#0B2C3D] font-medium leading-[2.2] text-justify">
                   "{law.content}"
                </p>
              </div>
              <div className="pt-6 flex gap-4">
                 <button className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-3 shadow-xl active:scale-95">
                    <ExternalLink size={22} /> عرض في المتصفح الشامل
                 </button>
                 <button onClick={() => setPreviewLawId(null)} className="px-10 py-5 bg-gray-100 text-gray-500 rounded-[1.5rem] font-black hover:bg-gray-200">إغلاق</button>
              </div>
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F8FAFC] min-h-screen pb-32 font-tajawal">
      
      {/* Page Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#1FA4A9]/10 px-6 py-2 rounded-full border border-[#1FA4A9] border-opacity-20 shadow-sm">
            <BookOpen className="text-[#1FA4A9]" size={20} />
            <span className="text-sm font-black text-[#0B2C3D] uppercase tracking-widest">منظومة استشارات SAND الذكية</span>
          </div>
          <h1 className="text-6xl font-black text-[#0B2C3D] tracking-tighter">مركز استشارات الميدان</h1>
          <p className="text-gray-500 text-xl max-w-2xl font-bold opacity-70 mt-2">موسوعة الحالات التطبيقية المربوطة بمواد القانون الموحد، مع محرك بحث دلالي يفهم مقاصدك.</p>
        </div>
        <div className="flex items-center gap-4">
           <button 
            onClick={toggleAiMode}
            className={`px-8 py-5 rounded-[2rem] font-black text-sm flex items-center gap-4 transition-all shadow-xl active:scale-95 ${isAiMode ? 'bg-gradient-to-tr from-[#0B2C3D] to-[#1FA4A9] text-white' : 'bg-white text-[#1FA4A9] border border-gray-100 hover:bg-gray-50'}`}
           >
              {isAiMode ? <BrainCircuit size={24} className="animate-pulse text-[#C9A24D]" /> : <Sparkles size={24} />}
              {isAiMode ? 'وضع البحث الدلالي: نشط' : 'تفعيل البحث الاستباقي (AI)'}
           </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-gray-100 mb-12 flex flex-col lg:flex-row items-center gap-8 group/search">
        <div className="relative flex-1 w-full">
           <Search className={`absolute right-6 top-1/2 -translate-y-1/2 transition-colors ${searchTerm ? 'text-[#1FA4A9] scale-110' : 'text-gray-300'}`} size={28} />
           <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && isAiMode && handleAiSearch()}
            placeholder={isAiMode ? "اكتب حالتك بالكامل (مثال: لقيت ذهب مخبأ في حقيبة مسافر وش الإجراء؟)..." : "ابحث برقم المادة أو كلمات مفتاحية..."}
            className={`w-full bg-[#F8FAFC] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2rem] pr-16 pl-8 py-6 outline-none font-black text-[#0B2C3D] transition-all text-xl shadow-inner placeholder:text-gray-300 ${isAiMode ? 'ring-4 ring-[#1FA4A9]/5' : ''}`}
           />
           {isAiMode && searchTerm && (
             <button onClick={() => handleAiSearch()} className="absolute left-6 top-1/2 -translate-y-1/2 bg-[#0B2C3D] text-[#C9A24D] px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all">تحليل AI</button>
           )}
        </div>
        {!isAiMode && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto pb-2 shrink-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  selectedCategory === cat 
                  ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-xl scale-105' 
                  : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* AI Searching State */}
      {isAiSearching && (
        <div className="py-32 flex flex-col items-center justify-center animate-fade-in">
           <div className="relative mb-10">
              <div className="absolute inset-0 bg-[#1FA4A9]/10 rounded-full blur-[80px] animate-pulse"></div>
              <div className="w-32 h-32 border-8 border-[#F2F4F6] border-t-[#1FA4A9] rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-[#0B2C3D]">
                 <BrainCircuit size={48} className="animate-bounce" />
              </div>
           </div>
           <h3 className="text-4xl font-black text-[#0B2C3D] tracking-tight mb-4">جاري التحليل الدلالي للمقاصد...</h3>
           <p className="text-gray-400 font-bold text-lg max-w-sm text-center">يقوم نظام SAND بربط حالتك الميدانية مع نصوص القانون الموحد.</p>
        </div>
      )}

      {/* KB Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {!isAiSearching && (displayKB as any[]).map((item) => {
          const linkedLaw = UNIFIED_CUSTOMS_LAW.find(l => l.id === item.reference);
          const isValidReference = !!linkedLaw;

          return (
            <div key={item.id} className={`bg-white rounded-[4rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col border-b-[12px] animate-fade-in ${item.aiScore ? 'border-b-[#1FA4A9] bg-gradient-to-b from-white to-blue-50/20' : 'border-b-gray-50'}`}>
               
               {item.aiScore && (
                 <div className="absolute top-10 left-10 z-10 flex flex-col items-end gap-2">
                    <div className="bg-[#1FA4A9] text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
                       <Target size={14} /> مطابقة: {item.aiScore}%
                    </div>
                    <div className="bg-[#C9A24D] text-[#0B2C3D] px-4 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-widest shadow-lg">AI Recommended</div>
                 </div>
               )}

               <div className="p-12 flex-1 space-y-8">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-3">
                        <span className="bg-blue-50 text-[#1FA4A9] px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] border border-blue-100">{item.category}</span>
                        {isValidReference ? (
                           <div className="flex items-center gap-1.5 bg-green-50 text-green-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase border border-green-100 shadow-sm">
                              <ShieldCheck size={12} /> مرجع قانوني موثق
                           </div>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-red-50 text-red-600 px-4 py-1.5 rounded-full text-[9px] font-black uppercase border border-red-100 shadow-sm">
                             <AlertTriangle size={12} /> مرجع مفقود
                          </div>
                        )}
                     </div>
                  </div>

                  <h3 className="text-3xl font-black text-[#0B2C3D] leading-tight group-hover:text-[#1FA4A9] transition-colors">{item.question}</h3>
                  
                  {item.aiReasoning && (
                    <div className="p-8 bg-white border-2 border-[#1FA4A9]/20 rounded-[2.5rem] relative overflow-hidden group/reason">
                       <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                       <h4 className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                         <Sparkles size={14} className="animate-pulse" /> لماذا نقترح هذه الحالة؟
                       </h4>
                       <p className="text-md font-bold text-[#0B2C3D] leading-relaxed italic">"{item.aiReasoning}"</p>
                    </div>
                  )}

                  <div className="p-10 bg-[#F8FAFC] rounded-[3rem] border border-gray-100 italic text-gray-600 font-bold leading-[2] text-xl shadow-inner relative group-hover:bg-white transition-colors">
                     <div className="absolute top-6 right-6 opacity-5"><MessageSquare size={40} /></div>
                     "{item.answer}"
                  </div>

                  {linkedLaw && (
                    <div className="p-8 bg-[#0B2C3D] rounded-[3.5rem] text-white relative overflow-hidden group/law-card border-r-[15px] border-[#C9A24D]">
                       <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 group-hover/law-card:scale-150 transition-transform duration-700"></div>
                       <div className="relative z-10">
                          <h4 className="text-[11px] font-black text-[#C9A24D] uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
                             <Link2 size={16} /> السند القانوني المرتبط
                          </h4>
                          <h5 className="text-xl font-black mb-3">{linkedLaw.title}</h5>
                          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 mb-6 italic text-sm text-blue-100/70 leading-relaxed">
                            <p className="line-clamp-3">"{linkedLaw.content}"</p>
                          </div>
                          <button 
                            onClick={() => setPreviewLawId(item.reference)}
                            className="w-full bg-white/10 hover:bg-white text-white hover:text-[#0B2C3D] py-4 rounded-2xl text-xs font-black transition-all flex items-center justify-center gap-3 border border-white/10 shadow-lg"
                          >
                             <FileSearch size={18} /> عرض نص المادة بالكامل
                          </button>
                       </div>
                    </div>
                  )}

                  {!linkedLaw && (
                    <div className="p-8 bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex flex-col items-center text-center gap-4">
                       <ShieldQuestion size={48} className="text-gray-300" />
                       <p className="text-xs text-gray-400 font-bold">هذه الحالة لا تزال تحت المراجعة القانونية لربطها بالمادة الصحيحة.</p>
                    </div>
                  )}

                  <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
                     <div className="flex gap-3">
                        <button 
                          onClick={() => speakAdvisory(`يا زميلي بخصوص ${item.question}. الإجراء هو: ${item.answer}`)}
                          className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all shadow-lg ${isSpeaking ? 'bg-red-500 text-white animate-pulse' : 'bg-[#0B2C3D] text-[#C9A24D] hover:bg-[#1FA4A9] hover:text-white'}`}
                        >
                           {isSpeaking ? <Radio size={28} /> : <Volume2 size={28} />}
                        </button>
                        <button className="w-14 h-14 rounded-2xl bg-gray-50 text-gray-300 hover:text-[#1FA4A9] transition-all flex items-center justify-center border border-gray-100">
                           <Bookmark size={24} />
                        </button>
                     </div>
                     <div className="flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-xl text-[10px] font-black text-gray-400 uppercase">
                        Ref: #{item.id.toString().padStart(4, '0')}
                     </div>
                  </div>
               </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {!isAiSearching && displayKB.length === 0 && (
         <div className="bg-white p-32 rounded-[5rem] text-center border-4 border-dashed border-gray-100 flex flex-col items-center max-w-4xl mx-auto">
            <div className="relative mb-12">
               <div className="absolute inset-0 bg-gray-100 rounded-full blur-3xl animate-pulse"></div>
               <Database size={100} className="text-gray-200 relative z-10" />
            </div>
            <h3 className="text-4xl font-black text-[#0B2C3D]/20 mb-6 tracking-tight">لم نجد حالات استشارية مطابقة</h3>
            <p className="text-gray-400 font-bold text-lg max-w-md leading-relaxed mb-10">تأكد من اختيار التصنيف الصحيح أو جرب تفعيل البحث الاستباقي AI.</p>
            <button onClick={() => {setSearchTerm(''); setSelectedCategory('الكل'); setIsAiMode(false);}} className="bg-[#0B2C3D] text-[#C9A24D] px-12 py-5 rounded-[2rem] font-black text-lg shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-4">
               <RefreshCw size={22} /> تصفير محرك البحث
            </button>
         </div>
      )}

      {/* Law Preview Portal */}
      {previewLawId && <LawPreviewModal lawId={previewLawId} />}
      
      {/* HUD Bottom Notification */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[40] animate-bounce-in">
         <div className="bg-black/80 backdrop-blur-md px-10 py-4 rounded-full border-2 border-[#1FA4A9]/40 text-white flex items-center gap-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
               <span className="text-[10px] font-black uppercase tracking-widest">Semantic Database: Online</span>
            </div>
            <div className="w-px h-6 bg-white/10"></div>
            <div className="flex items-center gap-3">
               <ShieldCheck size={18} className="text-[#C9A24D]" />
               <span className="text-[10px] font-black uppercase tracking-widest">Legal Verification Layer: Active</span>
            </div>
         </div>
      </div>
    </div>
  );
};
