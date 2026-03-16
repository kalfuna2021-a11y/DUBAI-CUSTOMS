
import React, { useState, useRef } from 'react';
import { 
  FileSearch, UploadCloud, ShieldAlert, CheckCircle, 
  AlertTriangle, Loader2, Search, FileText, Info, 
  X, Scan, RefreshCw, Radar, FileStack, AlertCircle,
  ShieldCheck, Binary, Eye, FileDown, Landmark,
  Globe, Building2, Lock, Banknote, 
  Package, Anchor, Zap, ShieldQuestion, Scale, TrendingDown,
  Activity, AlertOctagon, ListChecks, History, Coins, Calculator,
  FileWarning, BadgeAlert, Database, FileCheck, MapPin, 
  ChevronLeft, BrainCircuit, ScanEye, Microscope, Download,
  Target, Fingerprint, Focus, DollarSign, Gauge,
  Hash, CheckCircle2, ShieldX, Shield, CreditCard, ReceiptText, Wallet,
  UserCircle, ClipboardCheck, ArrowRightLeft, LayoutList, ListOrdered,
  Gavel, ArrowUpRight, Flame, ShieldAlert as DangerIcon,
  Radio, Microchip, Ship, Plane, Truck, Map, Navigation, 
  UserPlus, UserCog, UserCheck, ShieldPlus, Briefcase, Volume2,
  Box, Tags
} from 'lucide-react';
import { analyzeCustomsDocument, generateSpeech, decode, decodeAudioData } from '../geminiService';
import { DetailedAnalysisResult, PersonaType } from '../types';
import { ConfirmModal } from './ConfirmModal';
import { downloadAsPDF, printReport } from '../utils/downloadUtils';

export const DocumentAnalysisView: React.FC = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState<string>('');
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [docResult, setDocResult] = useState<DetailedAnalysisResult | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'summary' | 'tariff' | 'financial' | 'logistics' | 'compliance' | 'risk'>('summary');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
      setDocResult(null);
      setFileError(null);
    }
  };

  const stopAudio = () => {
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
      currentSourceRef.current = null;
    }
    setIsSpeaking(false);
  };

  const speakResult = async (text: string) => {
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

  const handleExportPDF = async () => {
    if (!docResult) return;
    setIsExporting(true);
    try {
      await downloadAsPDF(docResult);
    } catch (error) {
      console.error("PDF Export failed", error);
    } finally {
      setIsExporting(false);
    }
  };

  const runAdvancedAudit = async () => {
    if (!preview) return;
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    const steps = [
      'جاري استخراج بيانات المخلص والبيان الجمركي...',
      'تشريح البنود الجمركية ومطابقة الأوصاف...',
      'تدقيق بند التعرفة (HS Code) لكل صنف...',
      'فحص القيمة المذكورة لرصد التهرب المالي...',
      'تتبع جهة القدوم ومطابقة جمرك الخروج والمقصد...',
      'التحقق من قيود "جهة القيد" والامتثال القانوني...',
      'توليد التقرير الاستخباراتي النهائي لرصد التلاعب...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setAnalysisStep(steps[i]);
      setAnalysisProgress(((i + 1) / steps.length) * 100);
      await new Promise(r => setTimeout(r, 700));
    }

    try {
      const base64 = preview.split(',')[1];
      const result = await analyzeCustomsDocument(base64);
      setDocResult(result);
      if (result?.executiveSummaryAr) {
        speakResult(`تم تحليل المستند. معامل الثقة ${result.trustScore || 0} بالمائة. ${result.verdictAr || ''}`);
      }
    } catch (error: any) {
      setFileError(error.message || "فشل التحليل الاستخباري.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    stopAudio();
    setDocResult(null);
    setPreview(null);
    setAnalysisProgress(0);
    setIsResetConfirmOpen(false);
    setFileError(null);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F8FAFC] min-h-screen font-tajawal pb-24 relative overflow-hidden">
      {/* Background HUD Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-5 z-0">
        <div className="absolute top-20 left-20 w-96 h-96 border-t-2 border-l-2 border-[#1FA4A9] rounded-tl-[5rem]"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 border-b-2 border-r-2 border-[#C9A24D] rounded-br-[5rem]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(11,44,61,0.05)_0%,transparent_70%)]"></div>
      </div>

      <ConfirmModal 
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleReset}
        title="بدء تدقيق جديد"
        message="هل ترغب في مسح نتائج التدقيق الحالية والبدء في تحليل مستند جديد؟"
        confirmText="تأكيد البدء"
        type="warning"
      />

      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8 relative z-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-4 bg-[#0B2C3D] text-[#C9A24D] px-8 py-3 rounded-full border border-white/10 shadow-2xl backdrop-blur-md">
            <Fingerprint size={20} className="animate-pulse" />
            <span className="text-[11px] font-black uppercase tracking-[0.4em]">SAND Intelligence Document Lab</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-black text-[#0B2C3D] tracking-tighter leading-none">مختبر التدقيق الجنائي <span className="text-[#C9A24D]">.</span></h1>
          <p className="text-[#0B2C3D]/60 text-xl font-medium max-w-2xl italic font-serif">نظام التحليل المتقاطع لرصد تلاعب القيمة، التهرب من القيد، وتزوير البيانات اللوجستية.</p>
        </div>
        
        {docResult && (
           <div className="flex gap-6">
              <button 
                onClick={() => speakResult(docResult?.executiveSummaryAr || '')} 
                className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-2xl ${isSpeaking ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-[#1FA4A9] hover:bg-[#0B2C3D] hover:text-white border border-gray-100'}`}
              >
                <Volume2 size={32} />
              </button>
              <div className="bg-white px-10 py-5 rounded-[2.5rem] shadow-xl border border-gray-100 flex items-center gap-6">
                 <div className="relative">
                    <Activity className="text-emerald-500 animate-pulse" size={32} />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
                 </div>
                 <div className="text-right">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">AI Engine Status</p>
                    <p className="text-sm font-black text-[#0B2C3D]">FORENSIC_MODE: ACTIVE</p>
                 </div>
              </div>
           </div>
        )}
      </div>

      {!docResult ? (
        <div className="grid lg:grid-cols-2 gap-12 items-start relative z-10">
           <div className="space-y-10">
              <div className={`bg-white rounded-[5rem] p-12 shadow-[0_40px_80px_-20px_rgba(11,44,61,0.1)] border-4 border-dashed transition-all flex flex-col items-center justify-center min-h-[550px] relative overflow-hidden group ${preview ? 'border-[#1FA4A9]/30' : 'border-gray-100 hover:border-[#1FA4A9]/50'}`}>
                 {preview ? (
                   <div className="w-full h-full relative rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                      <img src={preview} className="w-full h-full object-contain" />
                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-[#0B2C3D]/90 backdrop-blur-xl flex flex-col items-center justify-center text-white">
                           <div className="relative w-72 h-72 mb-10">
                              <div className="absolute inset-0 border-[12px] border-white/5 rounded-full"></div>
                              <div className="absolute inset-0 border-t-[12px] border-[#C9A24D] rounded-full animate-spin"></div>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <ScanEye size={80} className="animate-pulse text-[#C9A24D]" />
                              </div>
                              
                              {/* HUD Rings */}
                              <div className="absolute -inset-8 border border-[#1FA4A9]/20 rounded-full animate-spin-slow"></div>
                              <div className="absolute -inset-16 border border-[#C9A24D]/10 rounded-full animate-reverse-spin"></div>
                           </div>
                           <div className="text-center">
                              <span className="text-5xl font-black text-[#C9A24D] mb-2 block">{Math.round(analysisProgress)}%</span>
                              <p className="text-[11px] font-black uppercase tracking-[0.5em] text-[#1FA4A9]">Forensic Extraction in Progress</p>
                           </div>
                        </div>
                      )}
                      {!isAnalyzing && (
                        <button 
                          onClick={() => setPreview(null)} 
                          className="absolute top-8 left-8 w-14 h-14 bg-red-600 text-white rounded-2xl flex items-center justify-center shadow-2xl hover:bg-red-700 active:scale-90 transition-all"
                        >
                          <X size={28}/>
                        </button>
                      )}
                   </div>
                 ) : (
                   <>
                     <div className="w-32 h-32 bg-[#F8FAFC] rounded-[3rem] flex items-center justify-center text-gray-200 mb-10 shadow-inner group-hover:scale-110 group-hover:text-[#1FA4A9] transition-all duration-1000 border border-gray-50">
                        <FileStack size={56} />
                     </div>
                     <h3 className="text-3xl font-black text-[#0B2C3D] mb-4">رفع مستند التدقيق</h3>
                     <p className="text-[#0B2C3D]/40 font-bold max-w-xs text-center mb-12 text-xl leading-relaxed italic font-serif">ارفع صورة البيان أو الفاتورة لتفعيل محرك التدقيق الجنائي الموحد.</p>
                     <button 
                       onClick={() => fileInputRef.current?.click()} 
                       className="bg-[#0B2C3D] text-[#C9A24D] px-16 py-6 rounded-[2.5rem] font-black shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-6 text-2xl border-b-[12px] border-[#071c26]"
                     >
                        <UploadCloud size={32} /> اختيار المستند
                     </button>
                     <input type="file" autoFocus ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                   </>
                 )}
              </div>
              {preview && !isAnalyzing && (
                <button 
                  onClick={runAdvancedAudit} 
                  className="w-full bg-[#1FA4A9] text-white py-10 rounded-[4rem] font-black text-4xl shadow-[0_30px_60px_-15px_rgba(31,164,169,0.5)] hover:bg-[#188b8f] active:scale-[0.98] transition-all border-b-[12px] border-[#116d70] flex items-center justify-center gap-8"
                >
                  <ShieldCheck size={48} className="animate-pulse" /> تفعيل بروتوكول التدقيق
                </button>
              )}
              {fileError && (
                <div className="p-8 bg-red-50 text-red-600 rounded-[3rem] border-2 border-red-100 flex items-center gap-6 animate-fade-in shadow-lg">
                  <AlertOctagon size={32} />
                  <p className="font-black text-xl">{fileError}</p>
                </div>
              )}
           </div>

           <div className="space-y-10">
              {isAnalyzing ? (
                <div className="bg-[#0B2C3D] rounded-[5rem] p-16 text-white shadow-2xl relative overflow-hidden flex flex-col justify-center min-h-[550px] border-r-[25px] border-[#C9A24D]">
                   <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
                      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                   </div>
                   
                   <div className="relative z-10 space-y-16">
                      <div className="flex items-center gap-10">
                         <div className="relative">
                            <Loader2 className="animate-spin text-[#C9A24D]" size={80} />
                            <div className="absolute inset-0 flex items-center justify-center">
                               <BrainCircuit size={32} className="text-[#1FA4A9] animate-pulse" />
                            </div>
                         </div>
                         <div>
                            <h3 className="text-4xl font-black mb-4 leading-tight text-white">{analysisStep}</h3>
                            <div className="flex items-center gap-3">
                               <div className="w-2 h-2 bg-[#1FA4A9] rounded-full animate-ping"></div>
                               <p className="text-[#1FA4A9] text-[11px] font-black uppercase tracking-[0.5em]">Neural Cross-Check Pipeline</p>
                            </div>
                         </div>
                      </div>
                      
                      <div className="space-y-8">
                         <div className="bg-white/5 p-8 rounded-[3rem] border border-white/10 flex items-center gap-8 backdrop-blur-md">
                            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                               <Microchip className="text-[#C9A24D]" size={40} />
                            </div>
                            <div className="flex-1 space-y-4">
                               <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                                  <div className="h-full bg-gradient-to-r from-[#1FA4A9] to-[#C9A24D] animate-shimmer" style={{ width: '85%' }}></div>
                               </div>
                               <div className="flex justify-between items-center">
                                  <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em]">Pattern Recognition Active</p>
                                  <p className="text-[9px] font-black text-[#1FA4A9] uppercase tracking-widest">8.4 TFLOPS</p>
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
              ) : (
                <div className="bg-white p-16 rounded-[5rem] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-center justify-center text-center min-h-[550px] group relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#F8FAFC] to-transparent opacity-50"></div>
                   <div className="relative z-10">
                      <Microscope size={150} className="text-gray-100 mb-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000" />
                      <h3 className="text-3xl font-black text-[#0B2C3D]/20 uppercase tracking-[0.3em] leading-tight">بانتظار تلقيم المستند <br/> لتفعيل المختبر الجنائي</h3>
                   </div>
                   
                   {/* Decorative HUD corners */}
                   <div className="absolute top-10 left-10 w-10 h-10 border-t-2 border-l-2 border-gray-100 rounded-tl-xl"></div>
                   <div className="absolute bottom-10 right-10 w-10 h-10 border-b-2 border-r-2 border-gray-100 rounded-br-xl"></div>
                </div>
              )}
           </div>
        </div>
      ) : (
        <div className="animate-fade-in space-y-10">
           {/* Navigation Tabs */}
           <div className="flex flex-wrap justify-center bg-white p-2.5 rounded-[3rem] shadow-xl border border-gray-100 w-fit mx-auto mb-10 gap-2">
              {[
                { id: 'summary', label: 'موجز القرار', icon: LayoutList },
                { id: 'tariff', label: 'تحليل البنود', icon: Tags },
                { id: 'financial', label: 'التدقيق المالي', icon: Banknote },
                { id: 'logistics', label: 'المسار والمنفذ', icon: MapPin },
                { id: 'compliance', label: 'الامتثال والقيد', icon: ShieldCheck },
                { id: 'risk', label: 'رادار المخاطر', icon: Radar }
              ].map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id as any)} className={`px-8 py-3.5 rounded-[2rem] text-[13px] font-black transition-all flex items-center gap-3 ${activeTab === tab.id ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-xl' : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'}`}>
                  <tab.icon size={18}/> {tab.label}
                </button>
              ))}
           </div>

           {activeTab === 'summary' && (
             <div className="grid lg:grid-cols-3 gap-10 animate-fade-in">
                <div className="lg:col-span-2 space-y-10">
                   <div className={`bg-white rounded-[4rem] p-12 shadow-2xl border-r-[25px] relative overflow-hidden group ${docResult?.riskAssessment?.color === 'red' ? 'border-r-red-600' : 'border-r-[#1FA4A9]'}`}>
                      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8 relative z-10">
                         <div>
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.4em] mb-2 block">Audit Verdict</span>
                            <h2 className="text-5xl font-black text-[#0B2C3D] tracking-tighter leading-tight">{docResult?.verdictAr || 'غير متوفر'}</h2>
                         </div>
                         <div className="flex items-center gap-8 bg-[#F8FAFC] p-8 rounded-[3rem] border border-gray-100 shadow-inner">
                            <div className="text-center">
                               <p className="text-[9px] font-black text-gray-400 uppercase mb-2">ثقة النظام</p>
                               <span className="text-4xl font-black text-[#1FA4A9]">{docResult?.trustScore || 0}%</span>
                            </div>
                            <div className="w-px h-12 bg-gray-200"></div>
                            <div className="text-center">
                               <p className="text-[9px] font-black text-gray-400 uppercase mb-2">مستوى الخطر</p>
                               <span className={`text-4xl font-black ${docResult?.riskAssessment?.color === 'red' ? 'text-red-600' : 'text-green-600'}`}>{docResult?.riskAssessment?.score || 0}%</span>
                            </div>
                         </div>
                      </div>
                      <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
                         <div className="absolute top-0 left-0 w-2 h-full bg-[#C9A24D]"></div>
                         <p className="text-2xl font-bold leading-[2.2] text-justify italic opacity-90">"{docResult?.executiveSummaryAr || 'لا يوجد ملخص متاح.'}"</p>
                      </div>
                   </div>

                   <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                         <h3 className="text-xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4"><UserCog size={28} className="text-[#C9A24D]"/> المخلص والوسطاء</h3>
                         <div className="space-y-6">
                            <div className="bg-gray-50 p-5 rounded-2xl">
                               <span className="text-[9px] font-black text-gray-400 uppercase block mb-1">المخلص الجمركي</span>
                               <span className="text-md font-black text-[#0B2C3D]">{docResult?.metadata?.customsBrokerAr || 'غير محدد'}</span>
                            </div>
                            <div className="bg-gray-50 p-5 rounded-2xl">
                               <span className="text-[9px] font-black text-gray-400 uppercase block mb-1">المستورد</span>
                               <span className="text-md font-black text-[#0B2C3D]">{docResult?.entities?.importerNameAr || 'غير محدد'}</span>
                            </div>
                         </div>
                      </div>
                      <div className="bg-white p-10 rounded-[3.5rem] shadow-sm border border-gray-100">
                         <h3 className="text-xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4"><Database size={28} className="text-[#1FA4A9]"/> بيانات البيان</h3>
                         <div className="space-y-6">
                            <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                               <span className="text-[10px] font-black text-gray-400">رقم البيان</span>
                               <span className="text-lg font-black text-[#0B2C3D] font-mono">{docResult?.metadata?.declarationNumber || 'N/A'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                               <span className="text-[10px] font-black text-gray-400">نوع البيان</span>
                               <span className="text-lg font-black text-[#1FA4A9]">{docResult?.metadata?.declarationType || 'N/A'}</span>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="space-y-8">
                   <div className="bg-[#0B2C3D] rounded-[4rem] p-10 text-white shadow-2xl relative overflow-hidden border-b-[15px] border-[#C9A24D]">
                      <h3 className="text-2xl font-black text-[#C9A24D] mb-10 flex items-center gap-4"><Zap size={28} /> الفحص الاستباقي</h3>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/10">
                            <span className="text-sm font-black">اتساق البيانات</span>
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black ${docResult?.metadata?.isMetadataConsistent ? 'bg-green-50/20 text-green-400' : 'bg-red-50/20 text-red-400'}`}>
                               {docResult?.metadata?.isMetadataConsistent ? 'متسق' : 'رصد تباين'}
                            </span>
                         </div>
                         <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/10">
                            <span className="text-sm font-black">نزاهة المستورد</span>
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black ${docResult?.entities?.isImporterConsistent ? 'bg-green-50/20 text-green-400' : 'bg-red-50/20 text-red-400'}`}>
                               {docResult?.entities?.isImporterConsistent ? 'موثوق' : 'اشتباه عالي'}
                            </span>
                         </div>
                      </div>
                      <button 
                        onClick={handleExportPDF} 
                        disabled={isExporting}
                        className="w-full mt-10 bg-white text-[#0B2C3D] py-5 rounded-[1.8rem] font-black text-sm shadow-xl flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                      >
                         {isExporting ? <Loader2 size={20} className="animate-spin" /> : <Download size={20}/>}
                         {isExporting ? 'جاري التصدير...' : 'تصدير التقرير الجنائي (PDF)'}
                      </button>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'tariff' && (
             <div className="animate-fade-in space-y-10">
                <div className="flex items-center justify-between bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-16 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-lg">
                         <Tags size={32} />
                      </div>
                      <div>
                         <h3 className="text-3xl font-black text-[#0B2C3D]">تشريح البنود الجمركية</h3>
                         <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Itemized HS Code Verification Hub</p>
                      </div>
                   </div>
                   <div className="bg-red-50 px-6 py-2 rounded-2xl border border-red-100 flex items-center gap-3">
                      <ShieldAlert size={20} className="text-red-500" />
                      <span className="text-sm font-black text-red-700">تم رصد {docResult?.itemizedAnalysis?.filter(i => i.isDiscrepancyDetected).length || 0} بنود مريبة</span>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-8">
                   {docResult?.itemizedAnalysis?.map((item, idx) => (
                     <div key={idx} className={`bg-white rounded-[4rem] shadow-sm border-2 transition-all flex flex-col lg:flex-row overflow-hidden relative group hover:shadow-2xl ${item.isDiscrepancyDetected ? 'border-red-300' : 'border-transparent'}`}>
                        <div className={`absolute top-0 right-0 w-2 h-full ${item.isDiscrepancyDetected ? 'bg-red-500' : 'bg-green-500'}`}></div>
                        
                        <div className="p-10 flex-1 space-y-8">
                           <div className="flex items-center justify-between">
                              <h4 className="text-2xl font-black text-[#0B2C3D] flex items-center gap-4">
                                 <Box size={24} className="text-[#1FA4A9]" />
                                 {item.itemDescriptionAr}
                              </h4>
                              <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${item.evasionRisk === 'High' ? 'bg-red-600 text-white shadow-lg animate-pulse' : 'bg-gray-100 text-gray-500'}`}>Risk: {item.evasionRisk}</span>
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 relative group/box">
                                 <p className="text-[9px] font-black text-gray-400 uppercase mb-3">الرمز المصرّح به (Declared)</p>
                                 <div className="flex items-center justify-between">
                                    <code className="text-xl font-black text-[#0B2C3D] font-mono tracking-widest">{item.declaredHsCode}</code>
                                    {item.isDiscrepancyDetected && <AlertTriangle size={20} className="text-red-500 animate-bounce" />}
                                 </div>
                              </div>
                              <div className="bg-[#1FA4A9]/5 p-6 rounded-3xl border border-[#1FA4A9]/20 relative">
                                 <p className="text-[9px] font-black text-[#1FA4A9] uppercase mb-3">الرمز المقترح (AI Recommended)</p>
                                 <div className="flex items-center justify-between">
                                    <code className="text-xl font-black text-[#1FA4A9] font-mono tracking-widest">{item.suggestedHsCode}</code>
                                    <BrainCircuit size={20} className="text-[#1FA4A9] opacity-40" />
                                 </div>
                              </div>
                           </div>

                           <div className="p-8 bg-blue-50/50 rounded-[2.5rem] border border-blue-100">
                              <div className="flex items-start gap-4">
                                 <ShieldCheck size={20} className="text-[#1FA4A9] shrink-0 mt-1" />
                                 <p className="text-sm font-bold text-blue-900 leading-relaxed italic">
                                    <span className="font-black">التبرير التقني: </span> {item.justificationAr}
                                 </p>
                              </div>
                           </div>
                        </div>

                        <div className="lg:w-[350px] bg-gray-50 border-r border-gray-100 p-10 flex flex-col justify-center gap-8 shadow-inner">
                           <div className="space-y-6">
                              <div>
                                 <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">الأثر المالي (Financial Impact)</p>
                                 <div className={`p-6 rounded-[1.8rem] text-center border-2 ${item.isDiscrepancyDetected ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
                                    <span className="text-lg font-black">{item.dutyImpactAr}</span>
                                 </div>
                              </div>
                              <div className="space-y-4">
                                 <button className="w-full bg-[#0B2C3D] text-white py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-lg">
                                    <Search size={16} className="text-[#C9A24D]" /> عرض في التعريفة
                                 </button>
                                 <button className="w-full bg-white border border-gray-200 text-gray-500 py-4 rounded-2xl font-black text-xs hover:bg-gray-50 transition-all">
                                    طلب معاينة يدوية
                                 </button>
                              </div>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {activeTab === 'financial' && (
             <div className="grid lg:grid-cols-2 gap-10 animate-fade-in">
                <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100 flex flex-col group relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                   <h3 className="text-3xl font-black text-[#0B2C3D] mb-12 flex items-center gap-6"><ReceiptText size={40} className="text-[#1FA4A9]"/> التدقيق المالي الموحد</h3>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                      <div className="bg-[#F8FAFC] p-8 rounded-[2.5rem] border border-gray-100 text-center">
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">الرسوم الجمركية (CIF)</span>
                         <p className="text-4xl font-black text-[#0B2C3D]">{docResult?.financialAudit?.customsDutyAmount || '0 AED'}</p>
                      </div>
                      <div className="bg-[#F8FAFC] p-8 rounded-[2.5rem] border border-gray-100 text-center">
                         <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">رسوم الخدمات</span>
                         <p className="text-4xl font-black text-[#1FA4A9]">{docResult?.financialAudit?.serviceFees?.amountAr || '0 AED'}</p>
                      </div>
                   </div>
                   <div className="p-8 bg-gray-50 rounded-[3rem] border border-gray-100 italic">
                      <h4 className="text-[10px] font-black text-gray-400 uppercase mb-4">تقرير رصد التهرب المالي:</h4>
                      <p className="text-xl text-gray-600 font-bold leading-relaxed">"{docResult?.financialAudit?.financialNotesAr || 'لا توجد ملاحظات مالية.'}"</p>
                   </div>
                </div>

                <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100">
                   <h3 className="text-3xl font-black text-[#0B2C3D] mb-12 flex items-center gap-6"><Binary size={40} className="text-[#C9A24D]"/> تحليل بند التعرفة (HS Code)</h3>
                   <div className="space-y-10">
                      <div className="grid grid-cols-2 gap-6">
                         <div className="bg-gray-50 p-8 rounded-3xl text-center">
                            <span className="text-[10px] font-black text-gray-400 block mb-2">الرمز المصرّح به</span>
                            <p className="text-2xl font-black text-[#0B2C3D]">{docResult?.hsCodeAnalysis?.declaredCode || 'N/A'}</p>
                         </div>
                         <div className="bg-[#1FA4A9]/5 p-8 rounded-3xl text-center border border-[#1FA4A9]/20">
                            <span className="text-[10px] font-black text-[#1FA4A9] block mb-2">الرمز المقترح (AI)</span>
                            <p className="text-2xl font-black text-[#1FA4A9]">{docResult?.hsCodeAnalysis?.suggestedCode || 'N/A'}</p>
                         </div>
                      </div>
                      <div className={`p-8 rounded-3xl flex items-center justify-between border-4 ${docResult?.hsCodeAnalysis?.evasionRiskLevel === 'High' ? 'bg-red-50 border-red-500 text-red-700' : 'bg-green-50 border-green-500 text-green-700'}`}>
                         <span className="text-xl font-black">مستوى خطر التلاعب:</span>
                         <span className="text-3xl font-black uppercase tracking-tighter">{docResult?.hsCodeAnalysis?.evasionRiskLevel || 'None'}</span>
                      </div>
                      <p className="text-md font-bold text-gray-500 leading-relaxed italic">التبرير التقني: {docResult?.hsCodeAnalysis?.technicalJustificationAr || 'غير متاح.'}</p>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'logistics' && (
             <div className="grid lg:grid-cols-2 gap-10 animate-fade-in">
                <div className="bg-[#0B2C3D] rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden border-r-[20px] border-[#C9A24D]">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl"></div>
                   <h3 className="text-3xl font-black text-[#C9A24D] mb-12 flex items-center gap-6"><Navigation size={40}/> تتبع المسار الجمركي</h3>
                   <div className="space-y-12 relative z-10">
                      <div className="flex items-center gap-8">
                         <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                            <Globe size={32} className="text-[#1FA4A9]" />
                         </div>
                         <div className="flex-1">
                            <p className="text-[10px] font-black text-blue-100/40 uppercase mb-1">جهة القدوم / المنشأ</p>
                            <p className="text-2xl font-black">{docResult?.originAndRoute?.sourceOfArrivalAr || docResult?.originAndRoute?.originDeclaredAr || 'غير محدد'}</p>
                         </div>
                      </div>
                      
                      <div className="h-20 border-r-2 border-dashed border-white/20 mr-8 flex items-center pr-10">
                         <div className={`px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest ${docResult?.originAndRoute?.isRouteLogical ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                            {docResult?.originAndRoute?.isRouteLogical ? 'Logical Transit Route' : 'Suspicious Route Detected'}
                         </div>
                      </div>

                      <div className="flex items-center gap-8">
                         <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                            <Anchor size={32} className="text-[#C9A24D]" />
                         </div>
                         <div className="flex-1">
                            <p className="text-[10px] font-black text-blue-100/40 uppercase mb-1">جمرك الخروج / المنفذ</p>
                            <p className="text-2xl font-black">{docResult?.originAndRoute?.exitPortAr || 'ميناء جبل علي'}</p>
                         </div>
                      </div>

                      <div className="flex items-center gap-8">
                         <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                            <MapPin size={32} className="text-green-400" />
                         </div>
                         <div className="flex-1">
                            <p className="text-[10px] font-black text-blue-100/40 uppercase mb-1">جهة المقصد النهائي</p>
                            <p className="text-2xl font-black">{docResult?.originAndRoute?.destinationEntityAr || 'غير محدد'}</p>
                         </div>
                      </div>
                   </div>
                </div>

                <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100">
                   <h3 className="text-3xl font-black text-[#0B2C3D] mb-12 flex items-center gap-6"><Activity size={40} className="text-[#1FA4A9]"/> تدقيق البيانات اللوجستية</h3>
                   <div className="space-y-10">
                      <div className="grid grid-cols-2 gap-6">
                         <div className="bg-gray-50 p-8 rounded-3xl">
                            <span className="text-[10px] font-black text-gray-400 block mb-2 uppercase">الوزن في البيان</span>
                            <p className="text-3xl font-black text-[#0B2C3D]">{docResult?.tripleMatchLogistics?.weightDeclaration || '0'} KG</p>
                         </div>
                         <div className="bg-gray-50 p-8 rounded-3xl">
                            <span className="text-[10px] font-black text-gray-400 block mb-2 uppercase">الوزن في البوليصة</span>
                            <p className="text-3xl font-black text-[#0B2C3D]">{docResult?.tripleMatchLogistics?.weightBill || '0'} KG</p>
                         </div>
                      </div>
                      <div className={`p-8 rounded-3xl flex items-center justify-between border-4 ${docResult?.tripleMatchLogistics?.isWeightConsistent ? 'bg-green-50 border-green-500 text-green-700' : 'bg-red-50 border-red-500 text-red-700 animate-pulse'}`}>
                         <span className="text-xl font-black">مطابقة الأوزان:</span>
                         <span className="text-2xl font-black uppercase">{docResult?.tripleMatchLogistics?.isWeightConsistent ? 'Matched' : 'Discrepancy'}</span>
                      </div>
                      <div className="bg-[#0B2C3D] p-8 rounded-[2.5rem] text-white">
                         <h4 className="text-[10px] font-black text-[#C9A24D] uppercase mb-4 tracking-widest">نوع المنفذ وحالة النقل:</h4>
                         <div className="flex items-center gap-6">
                            {docResult?.metadata?.declarationType?.includes('جوي') ? <Plane size={32}/> : docResult?.metadata?.declarationType?.includes('بحري') ? <Ship size={32}/> : <Truck size={32}/>}
                            <p className="text-xl font-black">{docResult?.metadata?.declarationType || 'غير محدد'}</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'compliance' && (
             <div className="animate-fade-in space-y-10">
                <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100 group">
                   <div className="flex items-center justify-between mb-12">
                      <h3 className="text-3xl font-black text-[#0B2C3D] flex items-center gap-6"><ShieldCheck size={40} className="text-[#0B2C3D]"/> مصفوفة قيود "جهة القيد"</h3>
                      <div className="bg-[#F8FAFC] px-6 py-2 rounded-2xl border border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">Regulatory Intelligence</div>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {docResult?.regulatoryCompliance?.map((comp, i) => (
                        <div key={i} className={`p-10 rounded-[3rem] border-2 transition-all flex items-start gap-8 relative overflow-hidden ${comp.isEvasionDetected ? 'bg-red-50 border-red-300' : 'bg-[#F8FAFC] border-gray-100 hover:bg-white hover:shadow-xl'}`}>
                           <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-inner shrink-0 ${comp.isEvasionDetected ? 'bg-red-600 text-white' : 'bg-white text-[#1FA4A9]'}`}>
                              {comp.isEvasionDetected ? <AlertTriangle size={32}/> : <CheckCircle2 size={32}/>}
                           </div>
                           <div className="flex-1">
                              <h4 className="text-2xl font-black text-[#0B2C3D] mb-2">{comp.entity} (جهة القيد)</h4>
                              <p className="text-xs font-black text-[#1FA4A9] uppercase mb-6 tracking-widest">{comp.restrictionTypeAr}</p>
                              <div className="bg-white/60 p-6 rounded-2xl border border-gray-200 shadow-sm">
                                 <p className="text-sm font-bold text-gray-600 leading-relaxed italic">التوجيه الإجرائي: {comp.actionRequiredAr}</p>
                              </div>
                           </div>
                           {comp.isEvasionDetected && (
                             <div className="absolute -bottom-4 -left-4 opacity-5"><AlertOctagon size={120} /></div>
                           )}
                        </div>
                      ))}
                      {(!docResult?.regulatoryCompliance || docResult.regulatoryCompliance.length === 0) && (
                        <p className="col-span-full text-center text-gray-400 font-bold py-10">لا توجد قيود رقابية مرصودة لهذه الشحنة.</p>
                      )}
                   </div>
                </div>
                <div className="bg-[#0B2C3D] rounded-[4rem] p-12 text-white shadow-2xl flex flex-col md:flex-row items-center gap-10 border-b-[15px] border-[#C9A24D]">
                   <div className="w-20 h-20 bg-[#C9A24D] rounded-[2rem] flex items-center justify-center text-[#0B2C3D] shadow-xl shrink-0"><Gavel size={40}/></div>
                   <div>
                      <h4 className="text-2xl font-black mb-2 text-[#C9A24D]">قرار الفسح الرقابي الموحد</h4>
                      <p className="text-lg font-bold text-blue-100/70 italic leading-relaxed">
                        "يا زميلي، استناداً إلى بيانات الامتثال المستخرجة، {docResult?.regulatoryCompliance?.some(c => c.isEvasionDetected) ? 'يمنع الفسح المباشر لوجود تلاعب في قيود جهة القيد.' : 'لا توجد قيود رقابية تمنع الفسح المباشر عن الشحنة.'}"
                      </p>
                   </div>
                </div>
             </div>
           )}

           {activeTab === 'risk' && (
             <div className="animate-fade-in space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                   <div className="bg-white p-12 rounded-[4rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-red-50 text-red-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform"><Flame size={48}/></div>
                      <h4 className="text-2xl font-black text-[#0B2C3D] mb-4">خطر التهريب</h4>
                      <div className="text-6xl font-black text-red-600 mb-2">{docResult?.riskAssessment?.score || 0}%</div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Illicit Trafficking Indicator</p>
                   </div>
                   <div className="bg-white p-12 rounded-[4rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-amber-50 text-amber-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform"><AlertOctagon size={48}/></div>
                      <h4 className="text-2xl font-black text-[#0B2C3D] mb-4">خطر التهرب المالي</h4>
                      <div className="text-6xl font-black text-amber-600 mb-2">{docResult?.financialAudit?.dutyEvasionSuspicion ? '95%' : '12%'}</div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Tax Evasion Probability</p>
                   </div>
                   <div className="bg-white p-12 rounded-[4rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group">
                      <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform"><ShieldPlus size={48}/></div>
                      <h4 className="text-2xl font-black text-[#0B2C3D] mb-4">خطر التهرب من القيد</h4>
                      <div className="text-6xl font-black text-blue-600 mb-2">{docResult?.regulatoryCompliance?.some(c => c.isEvasionDetected) ? '100%' : '5%'}</div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Regulatory Restriction Gap</p>
                   </div>
                </div>

                <div className="bg-[#0B2C3D] p-12 rounded-[4.5rem] text-white shadow-2xl relative overflow-hidden">
                   <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(161,26,27,0.1),transparent)]"></div>
                   <h4 className="text-xl font-black text-[#C9A24D] mb-10 flex items-center gap-4 relative z-10"><DangerIcon size={24} className="text-red-500 animate-pulse"/> أعلام الاحتيال المرصودة (Fraud Flags)</h4>
                   <div className="flex flex-wrap gap-4 relative z-10">
                      {docResult?.riskAssessment?.fraudFlags && docResult.riskAssessment.fraudFlags.length > 0 ? docResult.riskAssessment.fraudFlags.map((flag, idx) => (
                        <div key={idx} className="bg-white/10 border border-white/20 px-8 py-4 rounded-2xl text-md font-black text-red-300 flex items-center gap-4 group/flag hover:bg-red-500/20 transition-all">
                           <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                           {flag}
                        </div>
                      )) : (
                        <p className="text-green-400 font-black text-xl italic">"لم يتم رصد أعلام احتيال نشطة - المستند آمن ظاهرياً"</p>
                      )}
                   </div>
                </div>
             </div>
           )}

           <div className="flex justify-center pt-8">
              <button onClick={() => setIsResetConfirmOpen(true)} className="bg-[#0B2C3D] text-[#C9A24D] px-16 py-6 rounded-[2.5rem] font-black shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-6 text-2xl border-b-[10px] border-[#071c26]">
                 <RefreshCw size={32} /> تدقيق مستند جديد
              </button>
           </div>
        </div>
      )}

      {/* Background FX */}
      <style>{`
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .animate-shimmer { background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent); background-size: 200% 100%; animation: shimmer 2s infinite; }
        @keyframes scan-y { 0%, 100% { top: 0; } 50% { top: 100%; } }
        .animate-scan-y { animation: scan-y 3s linear infinite; }
      `}</style>
    </div>
  );
};
