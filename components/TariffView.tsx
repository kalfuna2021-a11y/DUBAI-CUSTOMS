
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, FileText, Info, AlertCircle, Hash, ArrowLeftRight, 
  Filter, Binary, Type, MousePointer2, ScanLine, X, 
  ChevronRight, Bookmark, History, Copy, Check, Share2, 
  ArrowUpRight, Languages, Sparkles, LayoutGrid, List,
  FileJson, Globe, BookOpenCheck,
  Zap, RefreshCw,
  Cpu,
  Car,
  Gem,
  Smartphone,
  Camera,
  Loader2,
  Dog,
  Watch,
  Box,
  Shirt,
  Apple,
  Hammer,
  BrainCircuit,
  Microscope,
  ShieldAlert,
  ArrowRight,
  BadgeAlert,
  Frown,
  Mic
} from 'lucide-react';
import { TARIFF_DATA } from '../constants';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { semanticHsCodeSearch } from '../geminiService';

type SearchMode = 'all' | 'code' | 'description' | 'smart';

const SECTION_ICONS: Record<string, any> = {
  'الحيوانات الحية': Dog,
  'أجهزة اتصالات': Smartphone,
  'المركبات': Car,
  'العطور': Sparkles,
  'أجهزة حاسب': Cpu,
  'ساعات': Watch,
  'منسوجات': Shirt,
  'أغذية': Apple,
  'معادن': Hammer,
  'مجوهرات ومعادن ثمينة': Gem
};

const HighlightMatch: React.FC<{ text: string, term: string }> = ({ text, term }) => {
  if (!term.trim()) return <>{text}</>;
  
  const words = term.trim().split(/\s+/).filter(w => w.length > 0);
  if (words.length === 0) return <>{text}</>;

  const escapedWords = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = escapedWords.map(w => {
    return w
      .replace(/[أإآا]/g, '[أإآا]')
      .replace(/[ةه]/g, '[ةه]')
      .replace(/[ىي]/g, '[ىي]');
  }).join('|');

  const regex = new RegExp(`(${pattern})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const isMatch = regex.test(part);
        regex.lastIndex = 0;
        
        return isMatch ? (
          <mark key={i} className="bg-[#C9A24D] text-[#0B2C3D] font-black rounded-md px-1 border-b-2 border-yellow-600/50 shadow-sm transition-all">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
};

export const TariffView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [searchMode, setSearchMode] = useState<SearchMode>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isProcessingOcr, setIsProcessingOcr] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [aiInsight, setAiInsight] = useState<any>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('recent_hs_searches');
    if (saved) setRecentSearches(JSON.parse(saved));

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'ar-AE';
      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setSearchTerm(transcript);
        setIsListening(false);
      };
      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleVoiceSearch = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setIsListening(true);
      recognitionRef.current?.start();
    }
  };

  const addToHistory = (term: string) => {
    const cleanTerm = term.trim();
    if (!cleanTerm || cleanTerm.length < 2 || recentSearches.includes(cleanTerm)) return;
    const newHistory = [cleanTerm, ...recentSearches].slice(0, 5);
    setRecentSearches(newHistory);
    localStorage.setItem('recent_hs_searches', JSON.stringify(newHistory));
  };

  const handleCopy = (text: string, typeId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(typeId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const normalizeText = (text: string) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652]/g, '')
      .replace(/[\u0640]/g, '')
      .trim();
  };

  const normalizeStrict = (text: string) => {
    return normalizeText(text).replace(/[\s\.\-\/]/g, '');
  };

  const sections = useMemo(() => {
    const unique = Array.from(new Set(TARIFF_DATA.map(item => item.sectionAr)));
    return ['all', ...unique];
  }, []);

  const handleSmartSearch = async () => {
    if (!searchTerm.trim()) return;
    setIsAiSearching(true);
    setSearchMode('smart');
    try {
      const result = await semanticHsCodeSearch(searchTerm);
      setAiInsight(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiSearching(false);
    }
  };

  const filteredTariff = useMemo(() => {
    const rawSearch = searchTerm.trim();
    
    if (searchMode === 'smart' && aiInsight?.suggestedHsCodes) {
      return TARIFF_DATA.filter(item => 
        aiInsight.suggestedHsCodes.some((code: string) => item.hsCode.includes(code))
      );
    }

    if (!rawSearch) {
      return selectedSection === 'all' 
        ? TARIFF_DATA 
        : TARIFF_DATA.filter(item => item.sectionAr === selectedSection);
    }

    const searchTokens = rawSearch.toLowerCase().split(/\s+/).filter(t => t.length > 0);
    const normalizedRawSearch = normalizeText(rawSearch);
    const strictSearchTerm = normalizeStrict(rawSearch);

    return TARIFF_DATA.filter(item => {
      const matchesSection = selectedSection === 'all' || item.sectionAr === selectedSection;
      if (!matchesSection) return false;

      const itemCodeStrict = normalizeStrict(item.hsCode);
      const itemAr = normalizeText(item.descriptionAr);
      const itemEn = normalizeText(item.descriptionEn);
      const itemCode = normalizeText(item.hsCode);

      // Tokenized match (Permissive - matches across any field)
      return searchTokens.every(token => {
        const normToken = normalizeText(token);
        const inAr = itemAr.includes(normToken);
        const inEn = itemEn.includes(normToken);
        const inCode = itemCode.includes(normToken) || itemCodeStrict.includes(normalizeStrict(token));

        if (searchMode === 'code') return inCode;
        if (searchMode === 'description') return inAr || inEn;
        
        return inAr || inEn || inCode;
      });
    }).sort((a, b) => {
      const getScore = (item: typeof TARIFF_DATA[0]) => {
        let score = 0;
        const itemCodeStrict = normalizeStrict(item.hsCode);
        const itemAr = normalizeText(item.descriptionAr);
        const itemEn = normalizeText(item.descriptionEn);

        if (itemCodeStrict === strictSearchTerm) score += 1000;
        if (itemAr === normalizedRawSearch || itemEn === normalizedRawSearch) score += 500;
        if (itemCodeStrict.startsWith(strictSearchTerm)) score += 200;
        
        return score;
      };

      return getScore(b) - getScore(a);
    });
  }, [searchTerm, selectedSection, searchMode, aiInsight]);

  const quickSearchChips = [
    { label: 'هواتف ذكية', term: 'iPhone', icon: Smartphone },
    { label: 'سيارات ركاب', term: 'سيارة', icon: Car },
    { label: 'أجهزة حاسب', term: 'Laptop', icon: Cpu },
    { label: 'ذهب خام', term: 'ذهب', icon: Gem },
    { label: 'عطور تجميل', term: 'Perfume', icon: Sparkles },
    { label: 'ملابس قطنية', term: 'Cotton', icon: Shirt },
  ];

  const startOcrCamera = async () => {
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error(err);
      setIsCameraOpen(false);
    }
  };

  const captureAndScan = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    setIsProcessingOcr(true);
    
    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      const base64 = canvasRef.current.toDataURL('image/jpeg').split(',')[1];
      
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response: GenerateContentResponse = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [{
            parts: [
              { inlineData: { mimeType: 'image/jpeg', data: base64 } },
              { text: "Extract any HS Code (Harmonized System Code) from this image. Return ONLY the code itself, e.g. 8517.13.00. If none found, return 'NOT_FOUND'." }
            ]
          }]
        });
        
        const extracted = response.text.trim();
        if (extracted !== 'NOT_FOUND') {
          setSearchTerm(extracted);
          setSearchMode('code');
          closeCamera();
        } else {
          alert("لم يتم العثور على رمز منسق واضح في الصورة.");
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsProcessingOcr(false);
      }
    }
  };

  const closeCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    }
    setIsCameraOpen(false);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      
      {isCameraOpen && (
        <div className="fixed inset-0 z-[300] bg-black/90 flex flex-col items-center justify-center p-6 backdrop-blur-xl animate-fade-in">
           <div className="relative w-full max-w-2xl aspect-[4/3] bg-black rounded-[3rem] overflow-hidden border-4 border-white/20 shadow-2xl">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              <canvas ref={canvasRef} className="hidden" />
              <div className="absolute inset-0 border-[40px] border-black/40 pointer-events-none"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-40 border-4 border-[#1FA4A9] border-dashed rounded-3xl animate-pulse"></div>
              
              {isProcessingOcr && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                   <Loader2 size={64} className="text-[#1FA4A9] animate-spin mb-4" />
                   <p className="text-white font-black text-xl">جاري تحليل الوثيقة بصرياً...</p>
                </div>
              )}
           </div>
           
           <div className="mt-12 flex gap-6">
              <button onClick={captureAndScan} disabled={isProcessingOcr} className="bg-[#0B2C3D] text-[#C9A24D] px-12 py-5 rounded-[2rem] font-black text-xl shadow-xl hover:scale-105 transition-all flex items-center gap-3 border-b-4 border-[#C9A24D]"><ScanLine size={28} /> مسح الرمز الآن</button>
              <button onClick={closeCamera} className="bg-white/10 text-white px-8 py-5 rounded-[2rem] font-black hover:bg-white/20 transition-all">إلغاء</button>
           </div>
        </div>
      )}

      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2.2rem] flex items-center justify-center text-[#C9A24D] shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1FA4A9] to-transparent opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <BookOpenCheck size={40} className="relative z-10" />
            <div className="absolute top-2 right-2"><Zap size={16} className="text-[#1FA4A9] animate-pulse" /></div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#1FA4A9] text-white px-3 py-0.5 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-sm">Robust Smart Search</span>
              <span className="bg-[#C9A24D] text-[#0B2C3D] px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest shadow-sm">GCC Tariff 2025</span>
            </div>
            <h1 className="text-5xl font-black text-[#0B2C3D] tracking-tighter">التعريفة الجمركية الذكية</h1>
            <p className="text-gray-500 font-bold text-lg mt-2 opacity-70">ابحث بالرمز أو الوصف - محرك بحث مرن يتجاهل الفواصل والمسافات.</p>
          </div>
        </div>
        
        <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-gray-100 shrink-0">
          <button onClick={() => {setSearchMode('all'); setAiInsight(null);}} className={`px-6 py-3 rounded-2xl text-[10px] font-black transition-all flex items-center gap-2 uppercase tracking-widest ${searchMode === 'all' ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'}`}><Sparkles size={14} /> بحث شامل</button>
          <button onClick={() => {setSearchMode('code'); setAiInsight(null);}} className={`px-6 py-3 rounded-2xl text-[10px] font-black transition-all flex items-center gap-2 uppercase tracking-widest ${searchMode === 'code' ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'}`}><Binary size={14} /> بالرمز</button>
          <button onClick={() => {setSearchMode('description'); setAiInsight(null);}} className={`px-6 py-3 rounded-2xl text-[10px] font-black transition-all flex items-center gap-2 uppercase tracking-widest ${searchMode === 'description' ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'}`}><Languages size={14} /> بالوصف</button>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[3.5rem] shadow-xl border border-gray-100 mb-10 group/searchpanel transition-all hover:shadow-2xl">
        <div className="flex flex-col lg:flex-row items-stretch gap-6">
          <div className="relative flex-[4]">
            <Search size={28} className={`absolute right-6 top-1/2 -translate-y-1/2 transition-all duration-300 ${searchTerm ? 'text-[#1FA4A9] scale-110' : 'text-gray-300'}`} />
            <input 
              type="text" 
              placeholder="مثال: 851713 أو هواتف ذكية أو smartphones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onBlur={() => addToHistory(searchTerm)}
              className={`w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2rem] pr-16 pl-32 py-6 text-xl outline-none font-bold text-[#0B2C3D] shadow-inner transition-all placeholder:text-gray-300 ${isListening ? 'animate-pulse ring-4 ring-red-500/20' : ''}`}
              dir="auto"
            />
            <div className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-3">
               <button onClick={toggleVoiceSearch} className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all border shadow-sm ${isListening ? 'bg-red-500 text-white animate-bounce border-red-400' : 'bg-white text-gray-400 hover:bg-[#0B2C3D] hover:text-white border-gray-100'}`} title="بحث صوتي"><Mic size={22} /></button>
               <button onClick={startOcrCamera} className="w-12 h-12 bg-white text-[#0B2C3D] rounded-2xl flex items-center justify-center shadow-md hover:bg-[#0B2C3D] hover:text-white transition-all border border-gray-100" title="مسح من ملصق"><Camera size={22} /></button>
               {searchTerm && (<button onClick={() => {setSearchTerm(''); setAiInsight(null); setSearchMode('all');}} className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"><X size={20} /></button>)}
            </div>
          </div>
          
          <button onClick={handleSmartSearch} disabled={!searchTerm || isAiSearching} className={`flex-1 flex items-center justify-center gap-3 px-8 rounded-[2rem] font-black text-sm shadow-xl transition-all active:scale-95 ${isAiSearching ? 'bg-gray-100 text-gray-400' : 'bg-[#1FA4A9] text-white hover:bg-[#188b8f] border-b-4 border-[#126c6f]'}`}>
            {isAiSearching ? <Loader2 size={20} className="animate-spin" /> : <BrainCircuit size={20} />} تحليل AI
          </button>

          <div className="relative flex-1">
            <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[#1FA4A9] pointer-events-none z-10"><Filter size={20} /></div>
            <select value={selectedSection} onChange={(e) => setSelectedSection(e.target.value)} className="w-full h-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2rem] pr-14 pl-8 py-6 text-sm outline-none transition-all appearance-none font-black text-[#0B2C3D] shadow-inner cursor-pointer">
              <option value="all">كافة القطاعات</option>
              {sections.filter(s => s !== 'all').map(section => (<option key={section} value={section}>{section}</option>))}
            </select>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
           <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100 ml-2"><Zap size={14} className="text-[#C9A24D]" /> وصول سريع:</div>
           {quickSearchChips.map((chip, i) => (
             <button key={i} onClick={() => { setSearchTerm(chip.term); setSearchMode('all'); setAiInsight(null); }} className="px-5 py-2.5 bg-white border border-gray-200 rounded-2xl text-[11px] font-bold text-[#0B2C3D] hover:border-[#1FA4A9] hover:bg-blue-50 transition-all shadow-sm flex items-center gap-2 active:scale-95 group"><chip.icon size={14} className="text-[#1FA4A9] group-hover:scale-110 transition-transform" />{chip.label}</button>
           ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-gray-50 pt-6">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]"><History size={14} /> سجل البحث:</div>
              <div className="flex flex-wrap gap-2">
                 {recentSearches.map((term, i) => (<button key={i} onClick={() => {setSearchTerm(term); setAiInsight(null); setSearchMode('all');}} className="px-4 py-1.5 bg-gray-50 border border-gray-100 rounded-xl text-[10px] font-bold text-gray-500 hover:text-[#0B2C3D] transition-all">{term}</button>))}
              </div>
           </div>
           <div className="bg-blue-50 px-4 py-1.5 rounded-full text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest shadow-inner border border-blue-100 animate-fade-in">تم العثور على {filteredTariff.length} نتيجة</div>
        </div>
      </div>

      {aiInsight && (
        <div className="mb-10 bg-[#0B2C3D] rounded-[3.5rem] p-10 text-white shadow-2xl relative overflow-hidden border-r-[15px] border-r-[#C9A24D] animate-fade-in">
           <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center border border-white/10 shadow-inner shrink-0"><BrainCircuit size={40} className="text-[#C9A24D]" /></div>
              <div className="flex-1">
                 <h4 className="text-xl font-black mb-2 flex items-center gap-3">تحليل المساعد الذكي للفئة: "{searchTerm}" <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${aiInsight.riskLevel === 'High' ? 'bg-red-500' : 'bg-green-500'}`}>RISK: {aiInsight.riskLevel}</span></h4>
                 <p className="text-lg font-bold text-blue-100/80 leading-relaxed italic mb-6">"{aiInsight.searchReasoningAr}"</p>
                 <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex items-start gap-4"><ShieldAlert size={24} className="text-[#C9A24D] shrink-0 mt-1" /><p className="text-sm font-black text-blue-100 italic leading-relaxed leading-[1.8]">توجيه سيف الميداني: {aiInsight.saifTacticalAdviceAr}</p></div>
              </div>
              <button onClick={() => setAiInsight(null)} className="p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all"><X size={24} /></button>
           </div>
        </div>
      )}

      <div className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse min-w-[1000px]">
            <thead className="bg-[#0B2C3D] text-white">
              <tr>
                <th className="px-10 py-8 font-black text-[11px] uppercase tracking-[0.2em]">HS Code</th>
                <th className="px-10 py-8 font-black text-[11px] uppercase tracking-[0.2em]">الوصف العربي</th>
                <th className="px-10 py-8 font-black text-[11px] uppercase tracking-[0.2em]">English Description</th>
                <th className="px-10 py-8 font-black text-[11px] uppercase tracking-[0.2em] text-center">الرسم</th>
                <th className="px-10 py-8 font-black text-[11px] uppercase tracking-[0.2em] text-left">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTariff.length > 0 ? filteredTariff.map((item, idx) => {
                const SectionIcon = SECTION_ICONS[item.sectionAr] || Box;
                return (
                  <tr key={idx} className="hover:bg-blue-50/30 transition-all group animate-fade-in">
                    <td className="px-10 py-10"><code className="font-mono bg-[#0B2C3D]/5 text-[#0B2C3D] px-5 py-3 rounded-2xl text-2xl font-black group-hover:bg-[#0B2C3D] group-hover:text-white transition-all tracking-widest shadow-inner inline-block"><HighlightMatch text={item.hsCode} term={searchTerm} /></code></td>
                    <td className="px-10 py-10"><div className="flex flex-col gap-3"><div className="flex items-center gap-2"><div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-[#1FA4A9] group-hover:bg-[#1FA4A9] group-hover:text-white transition-all shadow-sm"><SectionIcon size={22} /></div><span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-100 px-3 py-1 rounded-lg group-hover:bg-[#0B2C3D]/10 transition-colors">{item.sectionAr}</span></div><div className="font-black text-[#0B2C3D] text-xl leading-tight group-hover:text-[#1FA4A9] transition-colors pr-1"><HighlightMatch text={item.descriptionAr} term={searchTerm} /></div></div></td>
                    <td className="px-10 py-10"><div className="text-sm text-gray-500 font-bold italic flex items-center gap-3" dir="ltr"><Languages size={14} className="text-[#1FA4A9]/40" /><HighlightMatch text={item.descriptionEn} term={searchTerm} /></div></td>
                    <td className="px-10 py-10 text-center"><span className={`px-6 py-2 rounded-xl text-sm font-black border-2 shadow-sm whitespace-nowrap ${item.dutyRate === 'إعفاء' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-blue-50 text-[#0B2C3D] border-blue-100'}`}>{item.dutyRate}</span></td>
                    <td className="px-10 py-10 text-left"><button onClick={() => handleCopy(item.hsCode, `copy-${idx}`)} className={`p-4 rounded-2xl shadow-sm transition-all border ${copiedId === `copy-${idx}` ? 'bg-green-500 text-white border-green-500 scale-110' : 'bg-white text-gray-400 border-gray-100 hover:text-[#1FA4A9] hover:border-[#1FA4A9]'}`}>{copiedId === `copy-${idx}` ? <Check size={20} /> : <Copy size={20} />}</button></td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={5} className="px-8 py-40 text-center">
                    <div className="flex flex-col items-center gap-6">
                       <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-200 mb-2"><Search size={48} /></div>
                       <h3 className="text-3xl font-black text-[#0B2C3D]/20">لم نجد نتائج مطابقة لـ "{searchTerm}"</h3>
                       <p className="text-gray-400 font-bold max-w-sm">جرب البحث بكلمات أخرى أو استخدم البحث الذكي للحصول على نتائج أوسع.</p>
                       <button onClick={handleSmartSearch} className="mt-6 bg-[#0B2C3D] text-[#C9A24D] px-12 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-all flex items-center gap-3"><BrainCircuit size={24} /> استخدام البحث الاستباقي (AI Search)</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
