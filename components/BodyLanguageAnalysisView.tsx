
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Camera, Scan, ShieldAlert, AlertCircle, CheckCircle2, Loader2, RefreshCw, Eye, UserX, UserCheck, Play, Square, Clock } from 'lucide-react';
import { analyzeBodyLanguage } from '../geminiService';

interface AnalysisResult {
  nervousnessLevel: number;
  suspiciousSigns: string[];
  recommendationAr: string;
  detailedAnalysisAr: string;
  threatLevel: 'Low' | 'Medium' | 'High';
}

export const BodyLanguageAnalysisView: React.FC = () => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isContinuous, setIsContinuous] = useState(true);
  const isContinuousRef = useRef(isContinuous);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [analysisDuration, setAnalysisDuration] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastActiveRef = useRef<number>(Date.now());

  // Update last active time on user interaction
  useEffect(() => {
    const updateActivity = () => {
      lastActiveRef.current = Date.now();
    };
    window.addEventListener('mousemove', updateActivity);
    window.addEventListener('keydown', updateActivity);
    window.addEventListener('touchstart', updateActivity);
    return () => {
      window.removeEventListener('mousemove', updateActivity);
      window.removeEventListener('keydown', updateActivity);
      window.removeEventListener('touchstart', updateActivity);
    };
  }, []);

  // Check for inactivity during continuous analysis
  useEffect(() => {
    let inactivityInterval: NodeJS.Timeout;
    if (isContinuous) {
      inactivityInterval = setInterval(() => {
        if (Date.now() - lastActiveRef.current > 3 * 60 * 1000) {
          setIsContinuous(false);
          alert("تم إيقاف المراقبة المستمرة بسبب عدم النشاط لمدة 3 دقائق.");
        }
      }, 10000);
    }
    return () => clearInterval(inactivityInterval);
  }, [isContinuous]);

  useEffect(() => {
    isContinuousRef.current = isContinuous;
  }, [isContinuous]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setCameraActive(true);
      setIsContinuous(true);
      setResult(null);
    } catch (err) {
      alert("تعذر الوصول إلى الكاميرا. يرجى التأكد من منح الصلاحيات اللازمة.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      setCameraActive(false);
      setIsContinuous(false);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    }
  };

  const captureAndAnalyze = useCallback(async () => {
    if (!videoRef.current || !canvasRef.current || !cameraActive) return;

    setIsAnalyzing(true);
    setAnalysisDuration(0);
    
    // Start timer
    const startTime = Date.now();
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    timerIntervalRef.current = setInterval(() => {
      setAnalysisDuration(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);

    const context = canvasRef.current.getContext('2d');
    if (context) {
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      const base64Image = canvasRef.current.toDataURL('image/jpeg', 0.8).split(',')[1];
      
      try {
        const analysis = await analyzeBodyLanguage(base64Image);
        setResult(analysis);
      } catch (error: any) {
        console.error(error);
        if (!isContinuousRef.current) {
          alert(error.message || "فشل تحليل لغة الجسد. يرجى المحاولة مرة أخرى.");
        }
      } finally {
        setIsAnalyzing(false);
        if (timerIntervalRef.current) {
          clearInterval(timerIntervalRef.current);
          timerIntervalRef.current = null;
        }
        if (isContinuousRef.current && cameraActive) {
          timeoutRef.current = setTimeout(captureAndAnalyze, 5000); // Analyze every 5 seconds
        }
      }
    }
  }, [cameraActive]);

  useEffect(() => {
    if (isContinuous && cameraActive) {
      captureAndAnalyze();
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isContinuous, cameraActive, captureAndAnalyze]);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const toggleContinuous = () => {
    setIsContinuous(!isContinuous);
    if (!isContinuous) {
      setResult(null);
    } else if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#1FA4A9] bg-opacity-10 px-6 py-2 rounded-full border border-[#1FA4A9] border-opacity-20 shadow-sm">
            <Scan className="text-[#1FA4A9]" size={20} />
            <span className="text-sm font-bold text-[#1FA4A9]">نظام تحليل لغة الجسد الذكي</span>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0B2C3D] mb-3">كشف الارتباك والاشتباه</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">مراقبة حية لتعبيرات المسافرين وحركاتهم لتعزيز الكشف الأمني المبكر في المنافذ الجمركية.</p>
        </div>
        {!cameraActive ? (
          <button 
            onClick={startCamera}
            className="bg-[#0B2C3D] text-white px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-[#1a3d50] transition-all flex items-center gap-3 active:scale-95"
          >
            <Camera size={24} />
            تفعيل الكاميرا الأمنية
          </button>
        ) : (
          <button 
            onClick={stopCamera}
            className="bg-red-50 text-red-600 border border-red-100 px-8 py-4 rounded-2xl font-bold hover:bg-red-100 transition-all active:scale-95"
          >
            إيقاف الكاميرا
          </button>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Camera Feed Section */}
        <div className="space-y-6">
          <div className="relative bg-black rounded-[2.5rem] overflow-hidden shadow-2xl aspect-video flex items-center justify-center group">
            {!cameraActive && (
              <div className="text-center text-gray-500">
                <Camera size={64} className="mx-auto mb-4 opacity-20" />
                <p className="font-bold">الكاميرا غير مفعلة</p>
              </div>
            )}
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              muted 
              className={`w-full h-full object-cover ${!cameraActive ? 'hidden' : 'block'}`}
            />
            <canvas ref={canvasRef} className="hidden" />
            
            {cameraActive && (
              <>
                <div className="absolute inset-0 pointer-events-none border-[20px] border-white/5"></div>
                {/* HUD Overlays */}
                <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-xs font-bold">
                  <div className={`w-2 h-2 rounded-full ${isContinuous ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                  LIVE FEED - TERMINAL 1
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-40 group-hover:opacity-100 transition-opacity">
                   <div className={`w-64 h-64 border-2 ${isContinuous ? 'border-red-500' : 'border-[#1FA4A9]'} border-dashed rounded-3xl ${isAnalyzing ? 'animate-pulse' : ''}`}></div>
                </div>
              </>
            )}
          </div>

          {cameraActive && (
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={captureAndAnalyze}
                disabled={isAnalyzing || isContinuous}
                className="w-full bg-[#1FA4A9] text-white py-4 rounded-[1.5rem] font-bold text-lg shadow-xl hover:bg-[#188b8f] transition-all flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
              >
                {isAnalyzing && !isContinuous ? (
                  <>
                    <Loader2 size={24} className="animate-spin" />
                    جاري التحليل...
                  </>
                ) : (
                  <>
                    <Scan size={24} />
                    تحليل لقطة
                  </>
                )}
              </button>
              
              <button 
                onClick={toggleContinuous}
                className={`w-full py-4 rounded-[1.5rem] font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${
                  isContinuous 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : 'bg-[#0B2C3D] text-white hover:bg-[#1a3d50]'
                }`}
              >
                {isContinuous ? (
                  <>
                    <Square size={24} />
                    إيقاف المراقبة
                  </>
                ) : (
                  <>
                    <Play size={24} />
                    مراقبة مستمرة
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Analysis Results Section */}
        <div className="space-y-6">
          {!result && !isAnalyzing && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm text-center flex flex-col items-center justify-center min-h-[400px]">
              <Eye size={64} className="text-gray-100 mb-6" />
              <h3 className="text-xl font-bold text-gray-400">بانتظار رصد مسافر للتحليل...</h3>
              <p className="text-sm text-gray-400 mt-2">قم بتوجيه الكاميرا نحو المسافر واضغط على "تحليل لغة الجسد"</p>
            </div>
          )}

          {isAnalyzing && !result && (
            <div className="bg-white p-10 rounded-[2.5rem] border border-gray-100 shadow-sm text-center flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-24 h-24 border-4 border-[#1FA4A9] border-t-transparent rounded-full animate-spin flex items-center justify-center mb-8">
                 <ShieldAlert size={40} className="text-[#1FA4A9]" />
              </div>
              <h3 className="text-xl font-bold text-[#0B2C3D] mb-2">رصد وتحليل الإشارات الحيوية</h3>
              <p className="text-gray-400 font-medium animate-pulse mb-6">يتم الآن تقييم تعبيرات الوجه، مستوى التوتر، والوضعية الجسدية...</p>
              
              <div className="flex items-center gap-2 text-[#1FA4A9] font-bold bg-[#1FA4A9]/10 px-4 py-2 rounded-full">
                <Clock size={16} />
                <span>الوقت المستغرق: {analysisDuration} ثانية</span>
              </div>
            </div>
          )}

          {result && (
            <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100 animate-fade-in relative">
              {isContinuous && isAnalyzing && (
                <div className="absolute top-4 left-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-2 z-10">
                  <Loader2 size={14} className="animate-spin text-[#1FA4A9]" />
                  <span className="text-[10px] font-bold text-[#1FA4A9]">جاري التحديث... ({analysisDuration}ث)</span>
                </div>
              )}
              {/* Header Status Bar */}
              <div className={`p-8 flex items-center justify-between text-white transition-colors duration-500 ${
                result.threatLevel === 'Low' ? 'bg-green-600' : 
                result.threatLevel === 'Medium' ? 'bg-amber-500' : 'bg-red-600'
              }`}>
                <div className="flex items-center gap-4">
                  {result.threatLevel === 'Low' ? <UserCheck size={32} /> : 
                   result.threatLevel === 'Medium' ? <AlertCircle size={32} /> : <UserX size={32} />}
                  <div>
                    <h3 className="text-2xl font-black">
                      {result.recommendationAr}
                    </h3>
                    <p className="text-white/80 text-sm font-bold uppercase tracking-widest">Biometric Insight Result</p>
                  </div>
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-xl text-center">
                   <p className="text-[10px] font-black uppercase">مستوى الارتباك</p>
                   <p className="text-2xl font-black">{result.nervousnessLevel}%</p>
                </div>
              </div>

              <div className="p-8 space-y-8">
                {/* Nervousness Meter */}
                <div>
                   <div className="flex justify-between items-end mb-2">
                      <h4 className="text-xs font-black text-gray-400 uppercase">مؤشر التوتر النفسي</h4>
                      <span className="text-xs font-bold text-[#0B2C3D]">{result.nervousnessLevel}%</span>
                   </div>
                   <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-1000 ${
                          result.nervousnessLevel < 30 ? 'bg-green-500' : 
                          result.nervousnessLevel < 70 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${result.nervousnessLevel}%` }}
                      ></div>
                   </div>
                </div>

                {/* Signs Detected */}
                <div>
                  <h4 className="text-xs font-black text-gray-400 uppercase mb-4">العلامات المرصودة</h4>
                  <div className="flex flex-wrap gap-2">
                    {result.suspiciousSigns.map((sign, idx) => (
                      <span key={idx} className="bg-gray-100 text-[#0B2C3D] px-4 py-2 rounded-xl text-xs font-bold border border-gray-200">
                        {sign}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Detailed Analysis */}
                <div className="bg-blue-50/50 p-6 rounded-[1.5rem] border border-blue-100">
                  <h4 className="text-xs font-black text-[#1FA4A9] uppercase mb-3 flex items-center gap-2">
                    <CheckCircle2 size={16} />
                    تحليل لغة الجسد
                  </h4>
                  <p className="text-sm font-bold text-[#0B2C3D] leading-relaxed">
                    {result.detailedAnalysisAr}
                  </p>
                </div>

                {/* Advisory Notice */}
                <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 flex items-start gap-4">
                  <AlertCircle className="text-amber-600 shrink-0 mt-1" size={20} />
                  <p className="text-xs text-amber-800 font-bold leading-relaxed">
                    ملاحظة للمفتش: هذا النظام مصمم للمساعدة في اتخاذ القرار بناءً على خوارزميات الذكاء الاصطناعي. يجب دائماً استخدام الحس الأمني والخبرة الشخصية كمرجع أساسي.
                  </p>
                </div>

                {!isContinuous && (
                  <button 
                    onClick={() => setResult(null)}
                    className="w-full py-3 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 text-xs font-bold hover:border-[#1FA4A9] hover:text-[#1FA4A9] transition-all"
                  >
                    إعادة تعيين التحليل لمسافر جديد
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
