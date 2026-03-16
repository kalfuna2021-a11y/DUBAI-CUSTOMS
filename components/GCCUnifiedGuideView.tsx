
import React, { useState, useRef, useEffect } from 'react';
import { 
  BookOpen, Search, ChevronLeft, ShieldCheck, Info, FileText, 
  CheckCircle2, Globe, ArrowRight, ListTree, Hash, ArrowUp, Link2,
  Copy, Check, LayoutGrid, Bookmark, ArrowUpRight, ChevronDown,
  Navigation, MousePointer2, X
} from 'lucide-react';
import { GCC_UNIFIED_GUIDE } from '../constants';

const HighlightMatch: React.FC<{ text: string, term: string }> = ({ text, term }) => {
  if (!term.trim()) return <>{text}</>;
  const words = term.trim().split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) return <>{text}</>;
  const escapedWords = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = escapedWords.map(w => w.replace(/[أإآا]/g, '[أإآا]').replace(/[ةه]/g, '[ةه]').replace(/[ىي]/g, '[ىي]')).join('|');
  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-[#C9A24D]/40 text-[#0B2C3D] font-black rounded-sm px-0.5 border-b border-[#C9A24D]">
            {part}
          </mark>
        ) : <span key={i}>{part}</span>
      )}
    </>
  );
};

export const GCCUnifiedGuideView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeId, setActiveId] = useState<string>(GCC_UNIFIED_GUIDE[0].id);
  const [activeChapterId, setActiveChapterId] = useState<string>(GCC_UNIFIED_GUIDE[0].id);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Filter sections and topics based on search
  const filteredSections = GCC_UNIFIED_GUIDE.filter(section => 
    section.title.includes(searchTerm) || 
    section.topics.some(t => t.title.includes(searchTerm) || t.controls.some(c => c.includes(searchTerm)))
  );

  // Smooth scroll to target ID with offset handling
  const scrollToId = (id: string) => {
    const element = document.getElementById(`scroll-${id}`);
    if (element && scrollContainerRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
      
      // If it's a chapter ID, update activeChapter too
      const isChapter = GCC_UNIFIED_GUIDE.some(s => s.id === id);
      if (isChapter) setActiveChapterId(id);
    }
  };

  const handleCopyLink = (id: string) => {
    const link = `${window.location.origin}/#gcc-guide-${id}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Intersection Observer to track scroll position and update active sidebar item
  useEffect(() => {
    const observerOptions = {
      root: scrollContainerRef.current,
      rootMargin: '-15% 0px -75% 0px',
      threshold: 0
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id.replace('scroll-', '');
          setActiveId(id);
          
          // Determine if we are inside a specific chapter to auto-expand sidebar
          const chapter = GCC_UNIFIED_GUIDE.find(s => 
            s.id === id || s.topics.some(t => t.id === id)
          );
          if (chapter) setActiveChapterId(chapter.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    GCC_UNIFIED_GUIDE.forEach(section => {
      const sectionEl = document.getElementById(`scroll-${section.id}`);
      if (sectionEl) observer.observe(sectionEl);
      
      section.topics.forEach(topic => {
        const topicEl = document.getElementById(`scroll-${topic.id}`);
        if (topicEl) observer.observe(topicEl);
      });
    });

    return () => observer.disconnect();
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setShowScrollTop(scrollTop > 500);
    
    // Calculate progress
    const winScroll = scrollTop;
    const height = scrollHeight - clientHeight;
    const scrolled = (winScroll / height) * 100;
    setScrollProgress(scrolled);
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden animate-fade-in relative font-tajawal">
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-16 left-0 right-0 h-1 z-[70] bg-gray-100">
         <div 
          className="h-full bg-gradient-to-r from-[#1FA4A9] to-[#C9A24D] transition-all duration-300"
          style={{ width: `${scrollProgress}%` }}
         ></div>
      </div>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button 
          onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 left-8 z-[60] w-14 h-14 bg-[#1FA4A9] text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-bounce border-2 border-white"
          title="العودة للأعلى"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* Sidebar - Smart Navigation Dashboard */}
      <div className="w-96 bg-white border-l border-gray-200 flex flex-col shadow-sm z-20">
        <div className="p-8 border-b border-gray-100 bg-[#0B2C3D] text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1FA4A9] rounded-xl flex items-center justify-center text-white shadow-lg">
               <Globe size={22} />
            </div>
            <div>
               <h2 className="text-xl font-black">الملاحة الجمركية</h2>
               <p className="text-[9px] font-black text-[#C9A24D] uppercase tracking-widest">Unified GCC Guide</p>
            </div>
          </div>
          <div className="relative">
            <Search size={16} className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors ${searchTerm ? 'text-[#1FA4A9]' : 'text-white/50'}`} />
            <input 
              type="text" 
              placeholder="ابحث في الفصول والمواضيع..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border-none rounded-xl pr-12 pl-10 py-4 text-xs focus:ring-2 focus:ring-[#1FA4A9] outline-none font-bold text-white placeholder:text-white/30"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">
                <X size={14} />
              </button>
            )}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-4">
          {filteredSections.map((section) => {
            const isChapterActive = activeChapterId === section.id;
            return (
              <div key={section.id} className="space-y-1">
                <button
                  onClick={() => scrollToId(section.id)}
                  className={`w-full text-right p-4 rounded-2xl transition-all flex items-center justify-between group ${
                    isChapterActive 
                      ? 'bg-[#1FA4A9] text-white shadow-xl scale-[1.02]' 
                      : 'hover:bg-gray-50 text-gray-500 font-bold'
                  }`}
                >
                  <div className="flex flex-col text-right">
                    <span className={`text-[9px] font-black uppercase tracking-widest mb-0.5 ${isChapterActive ? 'text-blue-100' : 'text-[#1FA4A9]'}`}>
                      فصل {section.id}
                    </span>
                    <span className="text-sm font-black truncate max-w-[180px]">{section.title}</span>
                  </div>
                  <ChevronDown size={16} className={`${isChapterActive ? 'rotate-180' : ''} transition-transform duration-300`} />
                </button>

                {/* Topic Sub-navigation - Auto Expandable */}
                {isChapterActive && (
                  <div className="pr-4 py-2 space-y-1 border-r-2 border-[#1FA4A9]/20 mr-4 animate-fade-in">
                    {section.topics.map((topic) => {
                      const isTopicActive = activeId === topic.id;
                      return (
                        <button
                          key={topic.id}
                          onClick={() => scrollToId(topic.id)}
                          className={`w-full text-right py-2.5 px-4 rounded-xl text-[11px] font-bold transition-all flex items-center gap-2 group/topic ${
                            isTopicActive ? 'text-[#1FA4A9] bg-[#1FA4A9]/5' : 'text-gray-400 hover:text-[#0B2C3D]'
                          }`}
                        >
                          <Hash size={12} className={isTopicActive ? 'opacity-100 text-[#C9A24D] animate-pulse' : 'opacity-0'} />
                          <span className="truncate">{topic.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="p-6 bg-gray-50 border-t border-gray-200">
           <div className="flex items-center justify-between text-[#1FA4A9] mb-1">
             <div className="flex items-center gap-2">
                <ShieldCheck size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">GCC_VER_2025</span>
             </div>
             <span className="text-[10px] font-black text-gray-400">{Math.round(scrollProgress)}%</span>
           </div>
           <div className="w-full h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-[#1FA4A9] transition-all" style={{ width: `${scrollProgress}%` }}></div>
           </div>
        </div>
      </div>

      {/* Main Content Area - Continuous Scroll */}
      <div 
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto custom-scroll p-8 bg-[#F8FAFB] scroll-smooth"
      >
        <div className="max-w-5xl mx-auto space-y-24 pb-48">
          
          {/* Landing Header */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
               <div className="bg-[#0B2C3D] text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                 <ListTree size={14} className="text-[#C9A24D]" />
                 Unified GCC Document Pipeline
               </div>
               <div className="h-px flex-1 bg-gray-200"></div>
            </div>
            <h1 className="text-6xl font-black text-[#0B2C3D] leading-tight tracking-tighter">الدليل الموحد للمنافذ الجمركية الأولى</h1>
            <p className="text-gray-400 font-bold mt-6 text-xl max-w-3xl leading-relaxed">
              مرجعك الشامل للسياسات الجمركية الموحدة المطبقة في كافة منافذ دول مجلس التعاون الخليجي، مرتبة حسب الفصول الإجرائية.
            </p>

            {/* In-page Table of Contents / Anchor Shortcuts */}
            <div className="mt-12 bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               <div className="col-span-full mb-2 flex items-center gap-2">
                  <LayoutGrid size={16} className="text-[#1FA4A9]" />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">فهرس الوصول السريع (Anchors)</span>
               </div>
               {GCC_UNIFIED_GUIDE.map((section) => (
                 <button 
                  key={section.id} 
                  onClick={() => scrollToId(section.id)}
                  className="p-5 bg-[#F2F4F6] rounded-3xl text-right hover:bg-[#1FA4A9] hover:text-white transition-all group/toc shadow-sm hover:shadow-lg hover:-translate-y-1"
                 >
                    <div className="flex items-center justify-between mb-1">
                       <span className="text-[9px] font-black uppercase opacity-60">فصل {section.id}</span>
                       <ArrowUpRight size={14} className="opacity-0 group-hover/toc:opacity-100 transition-all" />
                    </div>
                    <p className="text-xs font-black leading-tight">{section.title}</p>
                 </button>
               ))}
            </div>
          </div>

          {/* Render All Sections in Flow */}
          {GCC_UNIFIED_GUIDE.map((section) => (
            <div key={section.id} id={`scroll-${section.id}`} className="scroll-mt-32">
              
              {/* Chapter Title Bar */}
              <div className="relative mb-12 p-10 bg-[#0B2C3D] rounded-[3rem] text-white overflow-hidden shadow-2xl group border-r-[12px] border-r-[#1FA4A9]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32 group-hover:scale-125 transition-transform duration-700"></div>
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center border border-white/20 text-[#C9A24D] shadow-inner">
                      <Globe size={40} />
                    </div>
                    <div>
                      <span className="text-xs font-black text-[#C9A24D] uppercase tracking-[0.3em] mb-1 block">CHAPTER {section.id}</span>
                      <h2 className="text-4xl font-black">{section.title}</h2>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10 text-center">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-60 block mb-1">Items</span>
                        <span className="text-xl font-black text-[#1FA4A9]">{section.topics.length}</span>
                     </div>
                     <button 
                        onClick={() => handleCopyLink(section.id)}
                        className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all"
                        title="نسخ رابط الفصل"
                     >
                        {copiedId === section.id ? <Check size={20} className="text-green-500" /> : <Link2 size={20} />}
                     </button>
                  </div>
                </div>
              </div>

              {/* Topics for this Chapter */}
              <div className="space-y-16 pr-8 border-r-4 border-gray-100">
                {section.topics.map((topic) => (
                  <div 
                    key={topic.id} 
                    id={`scroll-${topic.id}`}
                    className="bg-white rounded-[3.5rem] shadow-sm border border-gray-100 hover:shadow-2xl hover:border-[#1FA4A9]/30 transition-all group flex flex-col relative overflow-hidden scroll-mt-40"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#1FA4A9] opacity-0 group-hover:opacity-[0.03] -mr-12 -mt-12 rounded-full transition-all duration-700"></div>
                    
                    <div className="p-10 border-b border-gray-50 bg-gradient-to-l from-gray-50/50 to-white">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-white shadow-md rounded-2xl flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white transition-all">
                             <BookOpen size={24} />
                           </div>
                           <h3 className="text-3xl font-black text-[#0B2C3D] group-hover:text-[#1FA4A9] transition-colors leading-tight">
                             <HighlightMatch text={topic.title} term={searchTerm} />
                           </h3>
                        </div>
                        <div className="flex items-center gap-4">
                           <span className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest bg-[#1FA4A9]/10 px-4 py-1.5 rounded-lg border border-[#1FA4A9]/10 shadow-sm">{topic.id}</span>
                           <button 
                              onClick={() => handleCopyLink(topic.id)}
                              className={`p-3 rounded-xl transition-all ${copiedId === topic.id ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-300 hover:text-[#1FA4A9]'}`}
                              title="نسخ رابط الموضوع"
                           >
                              {copiedId === topic.id ? <Check size={18} /> : <Link2 size={18} />}
                           </button>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-10 space-y-12">
                      {topic.controls && (
                        <div className="animate-fade-in">
                          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#1FA4A9]"></div>
                            الضوابط والاشتراطات الجمركية
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {topic.controls.map((control, idx) => (
                              <div key={idx} className="flex items-start gap-4 p-5 bg-[#F2F4F6] rounded-2xl border border-gray-200/50 hover:bg-white hover:shadow-md transition-all group/card">
                                 <div className="w-8 h-8 rounded-xl bg-white flex items-center justify-center shadow-sm shrink-0 border border-gray-100 group-hover/card:bg-[#1FA4A9] group-hover/card:text-white transition-colors">
                                   <CheckCircle2 size={16} className="group-hover/card:animate-pulse" />
                                 </div>
                                 <p className="text-sm text-[#0B2C3D] font-bold leading-relaxed">
                                   <HighlightMatch text={control} term={searchTerm} />
                                 </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {topic.documents && (
                        <div className="pt-10 border-t border-gray-50">
                          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A24D]"></div>
                            الوثائق والمستندات الإلزامية
                          </h4>
                          <div className="flex flex-wrap gap-4">
                            {topic.documents.map((doc, idx) => (
                              <div key={idx} className="flex items-center gap-3 px-6 py-4 bg-white border-2 border-gray-100 text-[#0B2C3D] rounded-2xl text-xs font-black shadow-sm hover:border-[#C9A24D] hover:shadow-lg transition-all group/doc">
                                <FileText size={18} className="text-[#C9A24D] group-hover/doc:scale-110 transition-transform" />
                                <HighlightMatch text={doc} term={searchTerm} />
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {topic.procedures && (
                        <div className="pt-10 border-t border-gray-50">
                          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                            الإجراءات الميدانية الموحدة
                          </h4>
                          <div className="grid grid-cols-1 gap-4">
                             {topic.procedures.map((proc, idx) => (
                               <div key={idx} className="flex items-center gap-5 p-6 bg-blue-50/20 rounded-[2rem] border border-blue-100/50 hover:bg-white hover:shadow-xl transition-all group/proc">
                                  <span className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-sm font-black shadow-lg group-hover/proc:scale-110 transition-transform">{idx + 1}</span>
                                  <p className="text-md font-bold text-[#0B2C3D]">
                                    <HighlightMatch text={proc} term={searchTerm} />
                                  </p>
                                  <div className="mr-auto opacity-0 group-hover/proc:opacity-100 transition-opacity">
                                     <Navigation size={18} className="text-blue-400" />
                                  </div>
                               </div>
                             ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                       <button 
                         onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                         className="flex items-center gap-2 text-[10px] font-black text-gray-400 hover:text-[#0B2C3D] transition-all group/top"
                       >
                          <ArrowUp size={14} className="group-hover/top:-translate-y-1 transition-transform" /> العودة للأعلى
                       </button>
                       <div className="flex items-center gap-3">
                          <span className="text-[9px] font-mono text-gray-300 uppercase tracking-widest">Doc_Pipeline: MIR_2.0</span>
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Legal Footer */}
          <div className="bg-[#0B2C3D] p-12 rounded-[4rem] text-white relative overflow-hidden shadow-2xl border-b-[15px] border-[#C9A24D]">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-48 -mt-48"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-28 h-28 bg-white/10 rounded-[2.5rem] flex items-center justify-center border border-white/10 shrink-0 shadow-2xl backdrop-blur-md">
                <Info size={56} className="text-[#C9A24D]" />
              </div>
              <div>
                <h3 className="text-4xl font-black mb-4 tracking-tight">نهاية المرجع التشغيلي الموحد</h3>
                <p className="text-blue-100/60 font-bold leading-relaxed max-w-3xl text-xl">
                  هذا الدليل هو المرجع التقني الأول للمنافذ الجمركية. في حال وجود تضارب بين الدليل والتشريعات المحلية، يرجى مراجعة إدارة السياسات فوراً. يتم تحديث الروابط والمراسي (Anchors) آلياً لضمان دقة الإحالة المرجعية.
                </p>
                <div className="mt-10 flex flex-wrap gap-6">
                   <button className="bg-[#C9A24D] text-[#0B2C3D] px-10 py-5 rounded-[2rem] font-black text-lg flex items-center gap-3 active:scale-95 shadow-2xl hover:scale-105 transition-all">
                     <FileText size={24} />
                     تحميل المرجع الكامل (PDF)
                   </button>
                   <button 
                     onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
                     className="bg-white/10 border border-white/20 text-white px-10 py-5 rounded-[2rem] font-black text-lg flex items-center gap-3 hover:bg-white/20 transition-all backdrop-blur-sm"
                   >
                     <ArrowUp size={24} /> العودة للبداية
                   </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
};
