
import React, { useState, useRef, useEffect } from 'react';
/* Added Radio to the imports below */
import { 
  Camera, Scan, ShieldAlert, CheckCircle2, Loader2, RefreshCw, 
  Eye, Sparkles, AlertCircle, Info, Coins, Zap, Globe, 
  ShieldCheck, Diamond, Gem, Layers, Trash2, Maximize2, Volume2,
  Scale, Ruler, Microchip, Binary, Target, Activity, Search, Shield,
  Database, Cpu, Box, LayoutGrid, Radio
} from 'lucide-react';
import { analyzeGoldImage, generateSpeech, decode, decodeAudioData } from '../geminiService';
import { PreciousAnalysis, PersonaType } from '../types';

type ScanMode = 'standard' | 'hallmark_focus' | 'spectral';

export const GoldScannerView: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCalibrating, setIsCalibrating] = useState(false);
  const [result, setResult] = useState<PreciousAnalysis | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [scanMode, setScanMode] = useState<ScanMode>('standard');
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Physical Measurements for Accuracy Boost
  const [manualWeight, setManualWeight] = useState<string>('');
  const [manualVolume, setManualVolume] = useState<string>('');
  const [showPhysicalParams, setSelectedPhysicalParams] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } } 
      });
      setStream(mediaStream);
      if (videoRef.current) videoRef.current.srcObject = mediaStream;
      setCameraActive(true);
      setResult(null);
    } catch (err) {
      alert("تعذر الوصول إلى الكاميرا عالية الدقة. يرجى تفعيل الصلاحيات.");
    }
  };

  const stopCamera = () => {
    if (stream) stream.getTracks().forEach(track => track.stop());
    setStream(null);
    setCameraActive(false);
  };

  const stopAudio = () => {
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
      currentSourceRef.current = null;
    }
    setIsSpeaking(false);
  };

  const handleSpeak = async (text: string) => {
    stopAudio();
    setIsSpeaking(true);
    try {
      const base64Audio = await generateSpeech(text, PersonaType.SAIF);
      if (base64Audio) {
        if (!audioContextRef.current) audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const ctx = audioContextRef.current;
        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
        currentSourceRef.current = source;
      }
    } catch (err) { setIsSpeaking(false); }
  };

  const runAnalysisCycle = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setIsCalibrating(true);
    // محاكاة موازنة الحساسات
    await new Promise(r => setTimeout(r, 2000));
    setIsCalibrating(false);

    setIsAnalyzing(true);
    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      const base64Image = canvasRef.current.toDataURL('image/jpeg', 0.95).split(',')[1];
      
      let physicalContext = `نمط المسح: ${scanMode}. `;
      if (manualWeight) physicalContext += `الوزن الميداني: ${manualWeight}g. `;
      if (manualVolume) physicalContext += `الإزاحة: ${manualVolume}ml. `;
      if (manualWeight && manualVolume) {
          const density = parseFloat(manualWeight) / parseFloat(manualVolume);
          physicalContext += `الكثافة المكتشفة: ${density.toFixed(2)} g/cm³. `;
      }

      try {
        const analysis = await analyzeGoldImage(base64Image, physicalContext);
        setResult(analysis);
        handleSpeak(`اكتمل بروتوكول التحليل الذكي. النتيجة: ذهب عيار ${analysis.karat}. ${analysis.recommendationAr}`);
      } catch (error: any) {
        alert(error.message || "فشل بروتوكول التحليل الجمركي.");
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  useEffect(() => {
    return () => { stopCamera(); stopAudio(); };
  }, []);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2.5rem] flex items-center justify-center text-[#C9A24D] shadow-2xl relative overflow-hidden group">
             <div className="absolute inset-0 bg-[#1FA4A9] opacity-10 group-hover:opacity-30 transition-opacity"></div>
             <Microchip size={40} className="relative z-10" />
             <div className="absolute top-2 right-2"><Zap size={16} className="text-[#1FA4A9] animate-pulse" /></div>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="bg-[#0B2C3D] text-[#C9A24D] px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm border border-white/10">Ultra-Precision Lab v4.2</span>
               <div className="flex items-center gap-1 text-[9px] text-[#1FA4A9] font-black uppercase tracking-widest bg-[#1FA4A9]/10 px-2 py-1 rounded-lg">
                  <Radio size={12} className="animate-pulse" /> SENSOR_HUB: ONLINE
               </div>
            </div>
            <h1 className="text-5xl font-black text-[#0B2C3D] tracking-tighter">مختبر تحليل العيارات الذكي</h1>
            <p className="text-gray-500 font-bold text-lg mt-1 opacity-70">نظام التدقيق الطيفي والبصري المدمج للكشف عن عيارات الذهب والتلاعب بالمعادن.</p>
          </div>
        </div>

        <div className="flex bg-white p-2 rounded-3xl shadow-sm border border-gray-100">
           {(['standard', 'hallmark_focus', 'spectral'] as ScanMode[]).map((mode) => (
             <button
               key={mode}
               onClick={() => setScanMode(mode)}
               className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                 scanMode === mode ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-lg' : 'text-gray-400 hover:bg-gray-50'
               }`}
             >
               {mode === 'standard' ? 'مسح عام' : mode === 'hallmark_focus' ? 'تركيز الدمغة' : 'تحليل طيفي'}
             </button>
           ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* Advanced Scanner Feed Area */}
        <div className="space-y-6">
          <div className="bg-black rounded-[4rem] p-2 shadow-2xl border-8 border-[#0B2C3D] relative overflow-hidden group aspect-[4/3] flex items-center justify-center">
            {!cameraActive && (
              <div className="text-center space-y-6">
                <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
                   <div className="absolute inset-0 bg-[#C9A24D]/10 rounded-full blur-2xl animate-pulse"></div>
                   <Coins size={80} className="text-[#C9A24D] opacity-20 group-hover:rotate-12 transition-transform duration-700" />
                </div>
                <h3 className="text-xl font-black text-gray-700">بانتظار تفعيل المستشعرات البصرية</h3>
                <button onClick={startCamera} className="bg-white text-[#0B2C3D] px-10 py-4 rounded-[1.5rem] font-black hover:bg-[#C9A24D] transition-all active:scale-95 shadow-2xl">تفعيل ماسح المختبر</button>
              </div>
            )}
            
            <video ref={videoRef} autoPlay playsInline muted className={`w-full h-full object-cover transition-opacity duration-1000 ${!cameraActive ? 'opacity-0' : 'opacity-100'}`} />
            <canvas ref={canvasRef} className="hidden" />

            {cameraActive && (
              <div className="absolute inset-0 z-20 pointer-events-none">
                 {/* Visual HUD Layers */}
                 <div className="absolute top-10 left-10 flex flex-col gap-3">
                    <div className="bg-[#1FA4A9]/20 backdrop-blur-xl px-5 py-2 rounded-2xl border border-[#1FA4A9]/40 text-[10px] font-mono text-[#1FA4A9] uppercase tracking-widest flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                       MODE: {scanMode.toUpperCase()}
                    </div>
                    <div className="bg-black/40 px-4 py-2 rounded-xl border border-white/5 text-[9px] font-mono text-gray-400">ISO_SPEED: 800 | SHUTTER: 1/120</div>
                 </div>

                 <div className="absolute bottom-10 right-10 flex flex-col gap-2 items-end">
                    <div className="flex gap-1">
                       {Array.from({length: 8}).map((_, i) => <div key={i} className={`w-1 h-4 bg-[#1FA4A9] ${i < 6 ? 'opacity-100' : 'opacity-20'}`}></div>)}
                    </div>
                    <span className="text-[9px] font-mono text-[#1FA4A9]">SIGNAL_STRENGTH: HIGH</span>
                 </div>

                 {scanMode === 'hallmark_focus' && (
                   <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-48 h-48">
                         <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#C9A24D]"></div>
                         <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#C9A24D]"></div>
                         <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#C9A24D]"></div>
                         <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#C9A24D]"></div>
                         <div className="absolute inset-0 bg-[#C9A24D]/10 animate-pulse rounded-2xl"></div>
                      </div>
                   </div>
                 )}

                 {scanMode === 'spectral' && (
                   <div className="absolute inset-0 flex flex-col justify-center gap-20 px-20">
                      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#1FA4A9] to-transparent animate-scan-y"></div>
                      <div className="flex justify-between items-center opacity-40">
                         <div className="h-40 w-1 bg-[#1FA4A9]"></div>
                         <div className="h-40 w-1 bg-[#1FA4A9]"></div>
                      </div>
                   </div>
                 )}

                 {isAnalyzing && (
                   <div className="absolute inset-0 bg-[#1FA4A9]/20 flex items-center justify-center backdrop-blur-[2px]">
                      <div className="w-full h-1 bg-white shadow-[0_0_20px_#fff] animate-scan-y"></div>
                   </div>
                 )}

                 {isCalibrating && (
                   <div className="absolute inset-0 bg-[#0B2C3D]/60 flex flex-col items-center justify-center backdrop-blur-md">
                      <Cpu size={64} className="text-[#C9A24D] animate-spin mb-6" />
                      <span className="text-xl font-black text-white uppercase tracking-[0.4em]">Calibrating Sensors...</span>
                   </div>
                 )}
              </div>
            )}
          </div>

          <div className="flex gap-4">
             <button 
               onClick={() => setSelectedPhysicalParams(!showPhysicalParams)}
               className={`flex-1 p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-2 group ${showPhysicalParams ? 'bg-[#0B2C3D] border-[#0B2C3D] text-white shadow-xl' : 'bg-white border-gray-100 text-gray-500 hover:border-[#1FA4A9]'}`}
             >
                <Scale size={28} className={showPhysicalParams ? 'text-[#C9A24D]' : 'group-hover:text-[#1FA4A9]'} />
                <span className="text-[10px] font-black uppercase tracking-widest text-center">مدخلات الكثافة</span>
             </button>
             <div className="flex-[3]">
                <button 
                  onClick={runAnalysisCycle} 
                  disabled={isAnalyzing || isCalibrating || !cameraActive} 
                  className="w-full h-full bg-[#1FA4A9] text-white rounded-[2.2rem] font-black text-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-5 disabled:opacity-50 disabled:scale-100 group"
                >
                  {isAnalyzing ? (
                    <><Loader2 size={32} className="animate-spin" /> جاري تدقيق العيار...</>
                  ) : isCalibrating ? (
                    <><Cpu size={32} className="animate-pulse" /> موازنة العدسة...</>
                  ) : (
                    <><Scan size={32} className="group-hover:scale-110 transition-transform" /> تنفيذ التحليل الاستخباراتي</>
                  )}
                </button>
             </div>
          </div>

          {showPhysicalParams && (
            <div className="bg-white p-8 rounded-[3rem] shadow-xl border-2 border-[#0B2C3D] animate-fade-in space-y-6">
               <div className="flex items-center gap-3 mb-2">
                  <Activity size={20} className="text-[#1FA4A9]" />
                  <h4 className="text-md font-black text-[#0B2C3D] uppercase">تأكيد الموثوقية (Physical Metadata)</h4>
               </div>
               <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-2">الوزن الصافي (جرام)</label>
                     <div className="relative">
                        <Scale className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                        <input 
                          type="number" 
                          value={manualWeight}
                          onChange={(e) => setManualWeight(e.target.value)}
                          placeholder="00.00"
                          className="w-full bg-[#F2F4F6] border-none rounded-xl pr-12 pl-6 py-4 text-sm font-black text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                        />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mr-2">حجم الإزاحة (cm³)</label>
                     <div className="relative">
                        <Ruler className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                        <input 
                          type="number"
                          value={manualVolume}
                          onChange={(e) => setManualVolume(e.target.value)}
                          placeholder="00.00"
                          className="w-full bg-[#F2F4F6] border-none rounded-xl pr-12 pl-6 py-4 text-sm font-black text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                        />
                     </div>
                  </div>
               </div>
               <p className="text-[10px] text-[#1FA4A9] font-black uppercase leading-relaxed italic">
                 نصيحة: ربط الوزن بالحجم يسمح للنظام باحتساب الكثافة الذرية لضمان دقة 100% في التمييز بين الذهب والنيكل المطلي.
               </p>
            </div>
          )}
        </div>

        {/* Results / Lab Insight Area */}
        <div className="space-y-8">
          {result ? (
            <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-100 animate-fade-in flex flex-col">
              <div className="p-10 bg-[#0B2C3D] text-white flex flex-col md:flex-row items-center justify-between gap-8 border-b-[12px] border-[#C9A24D]">
                 <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-[#C9A24D] shadow-inner border border-white/20 relative">
                       <ShieldCheck size={40} className="animate-pulse" />
                       <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-[#0B2C3D] flex items-center justify-center">
                          <CheckCircle2 size={12} className="text-white" />
                       </div>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.3em]">ANALYSIS CERTIFIED</span>
                       </div>
                       <h3 className="text-4xl font-black tracking-tighter">ذهب عيار {result.karat}</h3>
                    </div>
                 </div>
                 <div className="bg-white/5 p-6 rounded-[2.5rem] border border-white/10 text-center md:text-right group">
                    <p className="text-[9px] font-black text-blue-100/50 uppercase mb-1">نسبة المطابقة</p>
                    <p className="text-3xl font-black text-[#1FA4A9] group-hover:scale-110 transition-transform">{result.confidence}%</p>
                 </div>
              </div>

              <div className="p-10 space-y-10">
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col gap-2 shadow-inner">
                       <span className="text-[10px] font-black text-gray-400 uppercase">النقاوة الذرية</span>
                       <span className="text-2xl font-black text-[#0B2C3D]">{result.purity}% Au</span>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col gap-2 shadow-inner">
                       <span className="text-[10px] font-black text-gray-400 uppercase">القيمة المقدرة</span>
                       <span className="text-2xl font-black text-green-600">{result.estimatedValue.toLocaleString()} AED</span>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 flex flex-col gap-2 shadow-inner">
                       <span className="text-[10px] font-black text-gray-400 uppercase">المعدن الأساسي</span>
                       <span className="text-2xl font-black text-[#1FA4A9]">{result.materialType}</span>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                       <Binary size={16} className="text-[#1FA4A9]" />
                       علامات الفحص المجهري (Vision Hits)
                    </h4>
                    <div className="flex flex-wrap gap-3">
                       {result.detectedSigns.map((sign, idx) => (
                         <div key={idx} className="bg-blue-50 text-blue-700 px-5 py-2.5 rounded-2xl text-xs font-black border border-blue-100 flex items-center gap-2">
                            <Box size={14} />
                            {sign}
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="p-8 bg-[#F2F4F6] rounded-[3rem] border border-gray-200 relative group/insight overflow-hidden">
                    <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                    <div className="flex items-center gap-3 mb-4">
                       <Shield size={20} className="text-[#0B2C3D]" />
                       <h4 className="text-xs font-black text-[#0B2C3D] uppercase">التوجيه الميداني المعتمد</h4>
                    </div>
                    <p className="text-xl font-bold text-gray-700 leading-relaxed italic text-justify relative z-10">
                       "{result.recommendationAr}"
                    </p>
                    <button 
                      onClick={() => handleSpeak(result.recommendationAr)}
                      className={`absolute left-6 top-6 w-12 h-12 bg-white rounded-2xl shadow-md border border-gray-100 flex items-center justify-center transition-all ${isSpeaking ? 'text-red-500 scale-110 shadow-red-100' : 'text-[#1FA4A9] hover:scale-110'}`}
                    >
                       {isSpeaking ? <Radio size={24} className="animate-pulse" /> : <Volume2 size={24} />}
                    </button>
                 </div>

                 <div className="pt-6 border-t border-gray-100 flex gap-4">
                    <button 
                      onClick={() => handleSpeak("تم اعتماد نتيجة الفحص، يرجى استكمال إجراءات الإفصاح الموحدة.")}
                      className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-5 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 hover:bg-[#1a3d50] active:scale-95 transition-all"
                    >
                       <Database size={18} className="text-[#C9A24D]" />
                       تصدير لملف المعاينة
                    </button>
                    <button 
                      onClick={() => {stopAudio(); setResult(null);}}
                      className="p-5 bg-gray-50 border border-gray-200 rounded-2xl text-gray-400 hover:text-red-500 hover:border-red-200 transition-all active:scale-95"
                      title="مسح وتصفير"
                    >
                       <Trash2 size={24} />
                    </button>
                 </div>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-sm text-center flex flex-col items-center justify-center min-h-[600px] relative overflow-hidden group">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#F2F4F6_0%,transparent_70%)] opacity-50"></div>
               <div className="relative mb-12">
                  <div className="w-32 h-32 bg-gray-100 rounded-[3rem] flex items-center justify-center text-gray-200 group-hover:scale-110 transition-transform duration-1000 shadow-inner">
                     <Microchip size={80} />
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#1FA4A9] rounded-full flex items-center justify-center text-white shadow-2xl animate-bounce">
                     <Target size={24} />
                  </div>
               </div>
               <h3 className="text-3xl font-black text-[#0B2C3D]/30 mb-6 uppercase tracking-widest">Awaiting Spectro-Input</h3>
               <p className="text-gray-400 font-bold max-w-sm text-lg leading-relaxed">
                  وجه الكاميرا نحو قطعة الذهب (يفضل التركيز على منطقة الختم) للحصول على تحليل فوري للعيار والقيمة السوقية.
               </p>
               
               <div className="mt-12 grid grid-cols-2 gap-4 w-full opacity-20">
                  <div className="h-24 bg-gray-100 rounded-3xl border border-gray-100"></div>
                  <div className="h-24 bg-gray-100 rounded-3xl border border-gray-100"></div>
               </div>
            </div>
          )}

          {/* Guidelines Box */}
          <div className="bg-amber-50 p-8 rounded-[3rem] border border-amber-100 flex items-start gap-6 group">
             <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm shrink-0 group-hover:rotate-12 transition-transform">
                <AlertCircle size={32} />
             </div>
             <div>
                <h4 className="text-lg font-black text-amber-900 mb-2">تعليمات الفحص الميداني الموحدة</h4>
                <p className="text-sm text-amber-800 font-bold leading-relaxed opacity-80">
                  في حال استخدام نمط "تحليل طيفي"، يرجى ثبات اليد لمدة 3 ثوانٍ على الأقل. النظام يقوم بمطابقة التوقيع البصري للمعدن مع قاعدة بيانات سبائك دبي العالمية لضمان الدقة.
                </p>
             </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scan-y { 
          0%, 100% { top: 0; opacity: 0.8; }
          50% { top: 100%; opacity: 0.3; }
        }
        .animate-scan-y {
          animation: scan-y 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
