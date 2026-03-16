
import React, { useState, useEffect, useRef } from 'react';
import { 
  Box, Search, ShieldCheck, Zap, Activity, Radar, 
  Target, Crosshair, Cpu, Maximize2, X, RefreshCw, 
  Camera, ArrowRight, Layers, LayoutGrid, Info, 
  AlertCircle, ShieldAlert, MousePointer2, Settings, 
  Orbit, Container, Package, Scan, Eye, Thermometer,
  Ghost, Droplets, Binary, Terminal, Radio,
  Loader2, ScanEye, Microscope, AlertOctagon,
  ShieldX, Gavel, Flame, Bomb, Trophy, CheckCircle2,
  ChevronLeft, AlertTriangle, ShieldCheck as ShieldIcon,
  Microchip, Focus, MapPin, Gauge, User, UserX, HeartPulse,
  Brain, Waves, Fingerprint, Smile, EyeOff,
  Sparkles,
  Volume2,
  Play,
  Pause
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { analyzeVirtualInspection, generateSpeech, decode, decodeAudioData } from '../geminiService';
import { PersonaType } from '../types';

interface Threat {
  x: number;
  y: number;
  type: string;
  description: string;
  densityAr: string;
  behavioralIndicatorAr?: string;
}

interface ExamScenario {
  id: string;
  type: 'Container' | 'Vehicle' | 'Suitcase' | 'Suspect';
  title: string;
  category: 'Narcotics' | 'Weapons' | 'Explosives' | 'Behavioral';
  image: string;
  threats: {
    Easy: Threat[];
    Medium: Threat[];
    Expert: Threat[];
  };
}

export const VirtualInspectionView: React.FC = () => {
  const [examStatus, setExamStatus] = useState<'intro' | 'scanning' | 'verdict' | 'result'>('intro');
  const [activeScenario, setActiveScenario] = useState<ExamScenario | null>(null);
  const [viewMode, setViewMode] = useState<'3D' | 'XRAY' | 'THERMAL' | 'NEURAL'>('3D');
  const [userMarks, setUserMarks] = useState<{ x: number, y: number }[]>([]);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [examScore, setExamScore] = useState(0);
  const [aiFeedback, setAiFeedback] = useState<any>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showAutoHighlights, setShowAutoHighlights] = useState(false);
  
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Easy' | 'Medium' | 'Expert'>('Medium');
  
  // Carousel State
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const scenarios: ExamScenario[] = [
    {
      id: 'EX-BEH-001',
      title: 'تحليل سلوك مسافر - صالة الوصول',
      type: 'Suspect',
      category: 'Behavioral',
      image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&q=80&w=1000',
      threats: {
        Easy: [
          { x: 45, y: 25, type: 'Anxiety', description: 'تعرق ملحوظ في منطقة الجبين.', densityAr: 'مؤشر توتر عالي', behavioralIndicatorAr: 'تعرق' }
        ],
        Medium: [
          { x: 45, y: 25, type: 'Anxiety', description: 'تعرق ملحوظ في منطقة الجبين.', densityAr: 'مؤشر توتر عالي', behavioralIndicatorAr: 'تعرق' },
          { x: 50, y: 60, type: 'Fidgeting', description: 'اضطراب حركي في اليدين.', densityAr: 'مؤشر ارتباك', behavioralIndicatorAr: 'حركة اليدين' }
        ],
        Expert: [
          { x: 45, y: 25, type: 'Anxiety', description: 'تجنب حاد للتواصل البصري مع المفتش وتعرق ملحوظ في منطقة الجبين.', densityAr: 'مؤشر توتر عالي (Behavioral Risk)', behavioralIndicatorAr: 'اضطراب حركي في اليدين (Fidgeting)' },
          { x: 50, y: 60, type: 'Fidgeting', description: 'اضطراب حركي في اليدين.', densityAr: 'مؤشر ارتباك', behavioralIndicatorAr: 'حركة اليدين' },
          { x: 35, y: 40, type: 'Posture', description: 'تصلب في الكتفين.', densityAr: 'مؤشر دفاعي', behavioralIndicatorAr: 'تصلب الكتفين' }
        ]
      }
    },
    {
      id: 'EX-BEH-003',
      title: 'رصد تعبيرات الوجه الدقيقة (Micro-expressions)',
      type: 'Suspect',
      category: 'Behavioral',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000',
      threats: {
        Easy: [
          { x: 50, y: 30, type: 'Contempt', description: 'ظهور علامات الازدراء.', densityAr: 'مؤشر كذب', behavioralIndicatorAr: 'شد في عضلة الخد' }
        ],
        Medium: [
          { x: 50, y: 30, type: 'Contempt', description: 'ظهور علامات الازدراء.', densityAr: 'مؤشر كذب', behavioralIndicatorAr: 'شد في عضلة الخد' },
          { x: 45, y: 25, type: 'Eye Movement', description: 'حركة سريعة للعينين.', densityAr: 'مؤشر قلق', behavioralIndicatorAr: 'حركة العين' }
        ],
        Expert: [
          { x: 50, y: 30, type: 'Contempt', description: 'ظهور علامات الازدراء وعدم الارتياح عند السؤال عن ملكية الأمتعة.', densityAr: 'مؤشر كذب (Deception Trigger)', behavioralIndicatorAr: 'شد في عضلة الخد اليسرى' },
          { x: 45, y: 25, type: 'Eye Movement', description: 'حركة سريعة للعينين.', densityAr: 'مؤشر قلق', behavioralIndicatorAr: 'حركة العين' },
          { x: 55, y: 45, type: 'Swallowing', description: 'ابتلاع ريق متكرر.', densityAr: 'مؤشر توتر', behavioralIndicatorAr: 'ابتلاع الريق' }
        ]
      }
    },
    {
      id: 'EX-NAR-991',
      title: 'تدقيق شحنة حاوية - جدار مزدوج',
      type: 'Container',
      category: 'Narcotics',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1000',
      threats: {
        Easy: [
          { x: 30, y: 40, type: 'Narcotics', description: 'كبتاجون مخبأ في الجدار المزدوج للحاوية', densityAr: 'كثافة عضوية (برتقالي غامق)' }
        ],
        Medium: [
          { x: 30, y: 40, type: 'Narcotics', description: 'كبتاجون مخبأ في الجدار المزدوج للحاوية', densityAr: 'كثافة عضوية (برتقالي غامق)' },
          { x: 70, y: 60, type: 'Anomaly', description: 'تغيير في سماكة الجدار', densityAr: 'اختلاف كثافة' }
        ],
        Expert: [
          { x: 30, y: 40, type: 'Narcotics', description: 'كبتاجون مخبأ في الجدار المزدوج للحاوية', densityAr: 'كثافة عضوية (برتقالي غامق)' },
          { x: 70, y: 60, type: 'Anomaly', description: 'تغيير في سماكة الجدار', densityAr: 'اختلاف كثافة' },
          { x: 50, y: 80, type: 'Concealment', description: 'مواد عازلة للتمويه', densityAr: 'كثافة عالية' }
        ]
      }
    },
    {
      id: 'EX-BEH-004',
      title: 'محاكاة شاملة لتحليل لغة الجسد',
      type: 'Suspect',
      category: 'Behavioral',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000',
      threats: {
        Easy: [
          { x: 45, y: 20, type: 'Eye Contact', description: 'تجنب التواصل البصري.', densityAr: 'مؤشر توتر عالي', behavioralIndicatorAr: 'تجنب بصري' }
        ],
        Medium: [
          { x: 45, y: 20, type: 'Eye Contact', description: 'تجنب التواصل البصري وحركة سريعة للعينين.', densityAr: 'مؤشر توتر عالي', behavioralIndicatorAr: 'تجنب بصري' },
          { x: 30, y: 60, type: 'Fidgeting', description: 'حركة مستمرة في اليدين.', densityAr: 'مؤشر ارتباك', behavioralIndicatorAr: 'حركة اليدين' }
        ],
        Expert: [
          { x: 45, y: 20, type: 'Eye Contact', description: 'تجنب التواصل البصري وحركة سريعة للعينين.', densityAr: 'مؤشر توتر عالي', behavioralIndicatorAr: 'تجنب بصري' },
          { x: 50, y: 40, type: 'Micro-expression', description: 'زم الشفاه بشكل متكرر يدل على القلق.', densityAr: 'مؤشر قلق', behavioralIndicatorAr: 'زم الشفاه' },
          { x: 30, y: 60, type: 'Fidgeting', description: 'حركة مستمرة في اليدين ومحاولة إخفاء شيء.', densityAr: 'مؤشر ارتباك', behavioralIndicatorAr: 'حركة اليدين' },
          { x: 60, y: 70, type: 'Stance', description: 'وقفة غير متوازنة.', densityAr: 'مؤشر استعداد للهروب', behavioralIndicatorAr: 'وقفة غير متوازنة' }
        ]
      }
    }
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlay && examStatus === 'intro') {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % scenarios.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlay, examStatus, scenarios.length]);

  const paginate = (newDirection: number) => {
    setCurrentIndex((prev) => (prev + newDirection + scenarios.length) % scenarios.length);
  };

  const stopAudio = () => {
    if (currentSourceRef.current) {
      try { currentSourceRef.current.stop(); } catch (e) {}
      currentSourceRef.current = null;
    }
    setIsSpeaking(false);
  };

  const speakFeedback = async (text: string) => {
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

  const startExam = (scenario: ExamScenario) => {
    setActiveScenario(scenario);
    setUserMarks([]);
    setExamStatus('scanning');
    setAiFeedback(null);
    setShowAutoHighlights(false);
    setViewMode(scenario.type === 'Suspect' ? 'NEURAL' : '3D');
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (examStatus !== 'scanning') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setUserMarks(prev => [...prev, { x, y }]);
  };

  const submitVerdict = async () => {
    if (userMarks.length === 0 || !activeScenario) return;
    setIsAiAnalyzing(true);
    setExamStatus('verdict');

    try {
      const result = await analyzeVirtualInspection(activeScenario.image, activeScenario.type);
      
      const currentThreats = activeScenario.threats[selectedDifficulty];
      
      let totalScore = 0;
      let foundThreats = 0;

      currentThreats.forEach(hit => {
        // Check if any user mark is close to this threat
        const isFound = userMarks.some(mark => {
          const dist = Math.sqrt(Math.pow(mark.x - hit.x, 2) + Math.pow(mark.y - hit.y, 2));
          return dist < 15;
        });
        if (isFound) {
          foundThreats++;
          totalScore += 100;
        }
      });

      const score = currentThreats.length > 0 ? (totalScore / currentThreats.length) : 0;
      
      const feedbackText = score >= 60 
        ? `أحسنت يا زميلي، رصدك لهذه المؤشرات يدل على حس أمني رفيع. تم رصد ${foundThreats} من أصل ${currentThreats.length} مؤشرات.`
        : `ركز أكثر يا زميلي، المسافر المرتبك دائماً ما يترك إشارات لا إرادية. تم رصد ${foundThreats} من أصل ${currentThreats.length} مؤشرات.`;

      setExamScore(score);
      setAiFeedback({...result, saifDialectAdviceAr: feedbackText});
      setExamStatus('result');
      
      // Auto-speak feedback from Saif
      speakFeedback(feedbackText);
    } catch (e: any) {
      console.error(e);
      alert(e.message || "حدث خطأ أثناء تحليل الفحص الافتراضي.");
      setExamStatus('scanning');
    } finally {
      setIsAiAnalyzing(false);
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-[#0B2C3D] overflow-hidden flex flex-col font-tajawal relative text-white">
      {/* Background HUD */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(31,164,169,0.2)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border-[2px] border-white/10 rounded-full animate-spin-slow"></div>
      </div>

      {/* Header HUD */}
      <div className="p-8 flex items-center justify-between z-30 bg-black/40 backdrop-blur-md border-b border-white/5 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="w-14 h-14 bg-[#C9A24D]/20 rounded-2xl flex items-center justify-center border border-[#C9A24D]/30 shadow-[0_0_40px_rgba(201,162,77,0.2)]">
            <Gavel size={32} className="text-[#C9A24D] animate-pulse" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tighter uppercase">منصة التدريب السلوكي المتقدم (Meta-Behavioral)</h2>
            <p className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-[0.4em]">AI-Driven Suspect Detection Training</p>
          </div>
        </div>
        
        {examStatus !== 'intro' && (
          <div className="flex items-center gap-8">
             <div className="flex flex-col items-end">
                <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Training Session</span>
                <span className="text-xl font-black text-[#C9A24D]">{activeScenario?.id}</span>
             </div>
             <button 
              onClick={() => {stopAudio(); setExamStatus('intro');}}
              className="bg-red-500/10 text-red-500 px-6 py-2 rounded-xl border border-red-500/20 text-xs font-black hover:bg-red-600 hover:text-white transition-all shadow-lg active:scale-95"
             >
               إنهاء التدريب
             </button>
          </div>
        )}
      </div>

      <div className="flex-1 flex overflow-hidden">
        {examStatus === 'intro' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-20 animate-fade-in relative overflow-y-auto custom-scroll">
             <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-16 relative z-10">
                <div className="space-y-10">
                   <div className="bg-white/5 p-12 rounded-[3.5rem] border border-white/10 shadow-2xl backdrop-blur-xl group hover:border-[#1FA4A9]/30 transition-all">
                      <Brain size={64} className="text-[#1FA4A9] mb-8 group-hover:scale-110 transition-transform" />
                      <h3 className="text-4xl font-black mb-6">ميدان الرصد السلوكي</h3>
                      <p className="text-gray-400 font-bold leading-relaxed text-xl text-justify">
                        يا زميلي، التفتيش الناجح يبدأ برصد "العنصر البشري". في هذه الوحدة ستتعلم رصد لغة الجسد والمؤشرات النفسية التي تسبق الضبطيات الكبرى.
                      </p>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center gap-4 group hover:bg-white/10 transition-all">
                         <div className="w-12 h-12 bg-[#1FA4A9]/20 rounded-xl flex items-center justify-center text-[#1FA4A9]"><HeartPulse size={24} /></div>
                         <div>
                            <p className="text-[10px] font-black uppercase tracking-widest">تتبع النبض</p>
                            <p className="text-xs font-bold text-gray-400">تقدير التوتر الحيوي</p>
                         </div>
                      </div>
                      <div className="bg-white/5 p-6 rounded-[2rem] border border-white/5 flex items-center gap-4 group hover:bg-white/10 transition-all">
                         <div className="w-12 h-12 bg-[#C9A24D]/20 rounded-xl flex items-center justify-center text-[#C9A24D]"><Eye size={24} /></div>
                         <div>
                            <p className="text-[10px] font-black uppercase tracking-widest">تتبع النظرة</p>
                            <p className="text-xs font-bold text-gray-400">كشف تجنب التواصل</p>
                         </div>
                      </div>
                   </div>
                </div>
                
                <div className="bg-[#0B2C3D] rounded-[4rem] border-4 border-white/10 p-12 flex flex-col shadow-2xl relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                   <div className="flex items-center justify-between mb-10 relative z-10">
                     <h4 className="text-xs font-black uppercase tracking-[0.3em] text-[#C9A24D] flex items-center gap-3">
                       <Binary size={16} /> قائمة المهمات المتاحة:
                     </h4>
                     
                     <div className="flex bg-white/10 rounded-xl p-1">
                       {['Easy', 'Medium', 'Expert'].map(level => (
                         <button 
                           key={level}
                           onClick={() => setSelectedDifficulty(level as any)}
                           className={`px-4 py-1.5 text-[10px] font-black uppercase rounded-lg transition-all ${selectedDifficulty === level ? 'bg-[#C9A24D] text-[#0B2C3D] shadow-md' : 'text-gray-400 hover:text-white'}`}
                         >
                           {level === 'Easy' ? 'سهل' : level === 'Medium' ? 'متوسط' : 'خبير'}
                         </button>
                       ))}
                     </div>

                     <button 
                       onClick={() => setIsAutoPlay(!isAutoPlay)}
                       className={`p-2 rounded-full transition-colors ${isAutoPlay ? 'bg-[#1FA4A9]/20 text-[#1FA4A9]' : 'bg-white/5 text-gray-500'}`}
                       title={isAutoPlay ? "إيقاف التمرير التلقائي" : "تشغيل التمرير التلقائي"}
                     >
                       {isAutoPlay ? <Pause size={16} /> : <Play size={16} />}
                     </button>
                   </div>
                   
                   <div className="relative flex-1 min-h-[250px] flex items-center justify-center">
                     <AnimatePresence mode="wait">
                       <motion.div
                         key={currentIndex}
                         initial={{ opacity: 0, x: 50 }}
                         animate={{ opacity: 1, x: 0 }}
                         exit={{ opacity: 0, x: -50 }}
                         transition={{ duration: 0.3 }}
                         drag="x"
                         dragConstraints={{ left: 0, right: 0 }}
                         dragElastic={1}
                         onDragEnd={(e, { offset, velocity }) => {
                           const swipe = Math.abs(offset.x) * velocity.x;
                           if (swipe < -10000 || offset.x < -50) {
                             paginate(1);
                           } else if (swipe > 10000 || offset.x > 50) {
                             paginate(-1);
                           }
                         }}
                         className="absolute inset-0 w-full h-full"
                       >
                          <button 
                            onClick={() => startExam(scenarios[currentIndex])}
                            className={`w-full h-full text-right p-8 bg-white/5 border-2 rounded-[2.5rem] transition-all group flex flex-col gap-3 relative overflow-hidden ${scenarios[currentIndex].category === 'Behavioral' ? 'border-[#C9A24D]/30 hover:border-[#C9A24D]' : 'border-white/5 hover:border-[#1FA4A9]'}`}
                          >
                             <div className="flex justify-between items-center relative z-10 w-full">
                                <div className="flex items-center gap-2">
                                   {scenarios[currentIndex].category === 'Behavioral' && <Sparkles size={14} className="text-[#C9A24D] animate-pulse" />}
                                   <span className="text-[10px] font-black uppercase text-[#C9A24D] group-hover:text-white">
                                     {selectedDifficulty === 'Easy' ? 'سهل' : selectedDifficulty === 'Medium' ? 'متوسط' : 'خبير'}
                                   </span>
                                </div>
                                <div className="bg-white/10 px-3 py-1 rounded-lg text-[9px] font-mono group-hover:bg-white/20">TASK_{scenarios[currentIndex].id}</div>
                             </div>
                             <h5 className="text-2xl font-black group-hover:translate-x-2 transition-transform relative z-10 mt-4">{scenarios[currentIndex].title}</h5>
                             
                             <div className="mt-auto relative z-10 flex items-center justify-between w-full">
                               <span className="text-xs text-gray-400">انقر للبدء</span>
                               <ArrowRight size={20} className="text-white/50 group-hover:text-white group-hover:-translate-x-2 transition-all" />
                             </div>
                             
                             {/* Background Image Hint */}
                             <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity grayscale mix-blend-overlay">
                               <img src={scenarios[currentIndex].image} alt="" className="w-full h-full object-cover" />
                             </div>
                          </button>
                       </motion.div>
                     </AnimatePresence>
                   </div>
                   
                   {/* Carousel Indicators */}
                   <div className="flex items-center justify-center gap-2 mt-6 relative z-10">
                     {scenarios.map((_, idx) => (
                       <button
                         key={idx}
                         onClick={() => setCurrentIndex(idx)}
                         className={`h-2 rounded-full transition-all ${idx === currentIndex ? 'w-8 bg-[#C9A24D]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                       />
                     ))}
                   </div>
                </div>
             </div>
          </div>
        ) : (
          <>
            {/* Visual Workspace - Neural/X-Ray Scan */}
            <div className="flex-1 relative flex items-center justify-center p-12 bg-black/40 overflow-hidden">
               {/* Visualizer HUD Tools */}
               <div className="absolute top-10 right-10 z-40 bg-black/40 backdrop-blur-2xl border border-white/10 p-3 rounded-[2.5rem] shadow-2xl flex flex-col gap-3">
                  {[
                    { id: '3D', icon: Orbit, label: 'Normal' },
                    { id: 'XRAY', icon: Scan, label: 'X-Ray' },
                    { id: 'THERMAL', icon: Thermometer, label: 'Thermal' },
                    { id: 'NEURAL', icon: Brain, label: 'Neural' }
                  ].filter(t => activeScenario?.type === 'Suspect' ? t.id !== 'XRAY' : t.id !== 'NEURAL').map(tool => (
                    <button 
                      key={tool.id}
                      onClick={() => setViewMode(tool.id as any)}
                      className={`w-16 h-16 rounded-[1.5rem] flex flex-col items-center justify-center gap-1.5 transition-all duration-300 border-2 relative group ${viewMode === tool.id ? 'bg-[#C9A24D] border-[#C9A24D] text-[#0B2C3D] shadow-[0_0_20px_rgba(201,162,77,0.5)] scale-105' : 'bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white'}`}
                    >
                      <tool.icon size={22} className={viewMode === tool.id ? 'animate-pulse' : 'group-hover:scale-110 transition-transform'} />
                      <span className="text-[7px] font-black uppercase tracking-widest">{tool.label}</span>
                      
                      {/* Tooltip */}
                      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-black/80 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap border border-white/10 backdrop-blur-md">
                        {tool.label} Mode
                      </div>
                    </button>
                  ))}
               </div>

               {/* Target Canvas Container */}
               <div className="w-full h-full relative flex items-center justify-center perspective-2000">
                  <div className={`relative w-[850px] h-[520px] rounded-[5rem] border-8 transition-all duration-700 shadow-2xl overflow-hidden cursor-crosshair ${
                     viewMode === 'XRAY' ? 'bg-[#0B2C3D]/95 border-[#1FA4A9] shadow-[0_0_60px_rgba(31,164,169,0.2)]' : 
                     viewMode === 'THERMAL' ? 'bg-gradient-to-br from-indigo-950 via-red-950 to-orange-950 border-orange-600' : 
                     viewMode === 'NEURAL' ? 'bg-black border-[#C9A24D] shadow-[0_0_60px_rgba(201,162,77,0.2)]' :
                     'bg-gray-800 border-white/10'
                  }`} onClick={handleImageClick}>
                     
                     {/* Image Layer */}
                     <img 
                      src={activeScenario?.image} 
                      className={`w-full h-full object-cover transition-all duration-700 ${
                        viewMode === 'XRAY' ? 'opacity-20 grayscale invert brightness-125 contrast-125' : 
                        viewMode === 'THERMAL' ? 'opacity-30 blur-sm contrast-200' : 
                        viewMode === 'NEURAL' ? 'opacity-50 contrast-125' :
                        'opacity-80'
                      }`} 
                     />
                     
                     {/* Scanning Animation */}
                     <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
                        <div className={`absolute left-0 right-0 h-1 shadow-[0_0_30px_currentcolor] animate-scan-y opacity-60 ${viewMode === 'NEURAL' ? 'bg-[#C9A24D]' : 'bg-[#1FA4A9]'}`}></div>
                        <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]"></div>
                     </div>

                     {/* Biometric Grid Overlay for Suspects */}
                     {viewMode === 'NEURAL' && activeScenario?.type === 'Suspect' && (
                       <div className="absolute inset-0 pointer-events-none z-10 opacity-40">
                         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#C9A24D" strokeWidth="0.5" opacity="0.3"/>
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                         </svg>
                         <div className="absolute top-[20%] left-[40%] w-[20%] h-[30%] border border-[#C9A24D]/50 rounded-[40%] animate-pulse"></div>
                       </div>
                     )}

                     {/* Hotspot Hints (Visible in NEURAL mode or when Auto-Highlights are enabled in XRAY) */}
                     {examStatus === 'scanning' && (viewMode === 'NEURAL' || (viewMode === 'XRAY' && showAutoHighlights)) && activeScenario?.threats[selectedDifficulty].map((threat, i) => (
                       <div 
                         key={`hint-${i}`}
                         className={`absolute w-32 h-32 -translate-x-1/2 -translate-y-1/2 border-2 border-dashed rounded-full animate-pulse z-20 opacity-40 pointer-events-none flex items-center justify-center ${viewMode === 'XRAY' ? 'border-red-500' : 'border-[#C9A24D]'}`}
                         style={{ left: `${threat.x}%`, top: `${threat.y}%` }}
                       >
                         <div className={`w-2 h-2 rounded-full ${viewMode === 'XRAY' ? 'bg-red-500' : 'bg-[#C9A24D]'}`}></div>
                         <div className={`absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] font-mono bg-black/60 px-2 py-1 rounded border whitespace-nowrap ${viewMode === 'XRAY' ? 'text-red-500 border-red-500/30' : 'text-[#C9A24D] border-[#C9A24D]/30'}`}>
                           {threat.type.toUpperCase()}_DETECTED
                         </div>
                       </div>
                     ))}

                     {/* Inspector Markers */}
                     {userMarks.map((mark, i) => (
                       <div 
                        key={i} 
                        className={`absolute w-24 h-24 -translate-x-1/2 -translate-y-1/2 border-4 rounded-full flex items-center justify-center animate-pulse z-40 bg-white/5 shadow-[0_0_40px_rgba(255,255,255,0.3)] ${viewMode === 'NEURAL' ? 'border-[#C9A24D]' : 'border-[#1FA4A9]'}`}
                        style={{ left: `${mark.x}%`, top: `${mark.y}%` }}
                       >
                          <Focus size={40} className={viewMode === 'NEURAL' ? 'text-[#C9A24D]' : 'text-[#1FA4A9]'} />
                          <div className={`absolute -top-10 left-1/2 -translate-x-1/2 px-4 py-1 rounded-xl text-[9px] font-black uppercase whitespace-nowrap shadow-xl ${viewMode === 'NEURAL' ? 'bg-[#C9A24D] text-[#0B2C3D]' : 'bg-[#1FA4A9] text-white'}`}>
                             {activeScenario?.type === 'Suspect' ? 'رصد مؤشر سلوكي' : 'موقع اشتباه'}
                          </div>
                       </div>
                     ))}

                     {/* Result Indicator (Revealed after submission) */}
                     {examStatus === 'result' && activeScenario?.threats[selectedDifficulty].map((threat, i) => {
                       const isFound = userMarks.some(mark => {
                         const dist = Math.sqrt(Math.pow(mark.x - threat.x, 2) + Math.pow(mark.y - threat.y, 2));
                         return dist < 15;
                       });
                       
                       return (
                         <motion.div 
                          key={i} 
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', damping: 15, stiffness: 200, delay: i * 0.2 }}
                          className={`absolute w-28 h-28 -translate-x-1/2 -translate-y-1/2 border-4 rounded-[2.5rem] flex items-center justify-center z-50 shadow-[0_0_50px_currentcolor] ${isFound ? 'border-green-500 bg-green-500/20 text-green-500' : 'border-red-500 bg-red-500/20 text-red-500'}`}
                          style={{ left: `${threat.x}%`, top: `${threat.y}%` }}
                         >
                            {isFound ? <CheckCircle2 size={48} /> : <X size={48} />}
                            <div className={`absolute -bottom-14 left-1/2 -translate-x-1/2 text-white px-5 py-2 rounded-2xl text-[10px] font-black whitespace-nowrap uppercase shadow-2xl border-2 border-white/20 ${isFound ? 'bg-green-600' : 'bg-red-600'}`}>
                               {activeScenario?.type === 'Suspect' ? threat.behavioralIndicatorAr : `تم كشف: ${threat.type}`}
                            </div>
                            {!isFound && (
                              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-red-600 text-white px-3 py-1 rounded-xl text-[8px] font-black whitespace-nowrap uppercase">
                                لم يتم الرصد
                              </div>
                            )}
                         </motion.div>
                       );
                     })}
                  </div>
               </div>
            </div>

            {/* Right Sidebar - Behavioral HUD & Data */}
            <div className="w-[480px] bg-black/40 backdrop-blur-3xl border-l border-white/10 flex flex-col p-12 z-20 shadow-[0_0_100px_rgba(0,0,0,0.5)] overflow-y-auto custom-scroll">
               {examStatus === 'scanning' ? (
                 <div className="space-y-12 flex flex-col h-full animate-fade-in">
                    <div className="p-8 bg-white/5 rounded-[3rem] border border-white/10 relative overflow-hidden group">
                       <div className="absolute top-0 right-0 w-2 h-full bg-[#C9A24D]"></div>
                       <h3 className="text-2xl font-black text-[#C9A24D] mb-6 flex items-center gap-3">
                          {activeScenario?.type === 'Suspect' ? <Brain size={24} /> : <Terminal size={24} />}
                          توجيه الميدان
                       </h3>
                       <p className="text-xl font-bold leading-relaxed text-gray-300 italic text-justify">
                         {activeScenario?.type === 'Suspect' 
                           ? "يا زميلي، حلل لغة جسد هذا المسافر بعناية. ابحث عن حركات الأيدي المتكررة، تجنب التواصل البصري، أو تعابير الوجه التي توحي بالارتباك. حدد المنطقة التي تظهر فيها العلامة الأبرز."
                           : "يا زميلي، أمامك هدف تفتيش. قم باستخدام أنماط الأشعة والحرارة لرصد أي كتل مريبة أو أجسام معدنية غير معتادة."}
                       </p>
                    </div>

                    <div className="space-y-8">
                       <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-3 px-2">
                          <Activity size={16} className="text-[#1FA4A9]" /> 
                          {activeScenario?.type === 'Suspect' ? 'المؤشرات الحيوية المرصودة' : 'تحليل الإشارات الميدانية'}
                       </h4>
                       <div className="grid grid-cols-1 gap-4">
                          {activeScenario?.type === 'Suspect' ? (
                            <>
                               <div className="p-6 bg-white/5 rounded-2xl border border-white/5 flex flex-col gap-4">
                                  <div className="flex justify-between items-center">
                                     <span className="text-xs font-black text-gray-400">مستوى الأدرينالين (تقديري)</span>
                                     <span className="text-xs font-black text-red-500 animate-pulse">HIGH</span>
                                  </div>
                                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                     <div className="h-full bg-red-500 w-[82%] shadow-[0_0_10px_#ef4444]"></div>
                                  </div>
                               </div>
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 group">
                                  <span className="text-xs font-black text-gray-400">ثبات بؤرة العين</span>
                                  <span className="text-xs font-black text-amber-500">UNSTABLE</span>
                               </div>
                               <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 group">
                                  <span className="text-xs font-black text-gray-400">تزامن الحديث</span>
                                  <span className="text-xs font-black text-green-500">SYNCED</span>
                               </div>
                            </>
                          ) : (
                            <>
                              {[
                                { label: 'دقة المطابقة البصرية', value: 'SYNCED', color: 'text-green-500' },
                                { label: 'كثافة المسح الجزيئي', value: '88.4%', color: 'text-[#C9A24D]' },
                                { label: 'تزامن الأبعاد الثلاثية', value: 'ACTIVE', color: 'text-[#1FA4A9]' }
                              ].map((s, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors group">
                                   <span className="text-xs font-black text-gray-400 group-hover:text-white transition-colors">{s.label}</span>
                                   <span className={`text-xs font-black ${s.color} animate-pulse`}>{s.value}</span>
                                </div>
                              ))}
                              
                              {viewMode === 'XRAY' && (
                                <button 
                                  onClick={() => setShowAutoHighlights(!showAutoHighlights)}
                                  className={`mt-4 w-full py-4 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-3 border ${showAutoHighlights ? 'bg-red-500/20 text-red-500 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]' : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'}`}
                                >
                                  <ScanEye size={20} />
                                  {showAutoHighlights ? 'إخفاء التحليل الذكي (AI)' : 'تفعيل التحليل الذكي (AI)'}
                                </button>
                              )}
                            </>
                          )}
                       </div>
                    </div>

                    <div className="mt-auto space-y-6">
                       <button 
                        onClick={submitVerdict}
                        disabled={userMarks.length === 0}
                        className="w-full bg-white text-[#0B2C3D] py-8 rounded-[2.5rem] font-black text-2xl shadow-[0_20px_50px_rgba(255,255,255,0.1)] flex items-center justify-center gap-5 hover:scale-[1.03] active:scale-95 transition-all disabled:opacity-20 border-b-[10px] border-gray-300"
                       >
                         <Radar size={32} className="text-[#1FA4A9] animate-pulse" />
                         {activeScenario?.type === 'Suspect' ? 'تأكيد الاشتباه السلوكي' : 'اعتماد قرار الضبط'}
                       </button>
                    </div>
                 </div>
               ) : (
                 <div className="space-y-10 animate-fade-in">
                    <div className="flex items-center gap-6 mb-10">
                       <div className="w-20 h-20 bg-[#1FA4A9]/10 rounded-[2rem] flex items-center justify-center text-[#1FA4A9] shadow-inner border border-[#1FA4A9]/20">
                          <ScanEye size={48} />
                       </div>
                       <div>
                          <h4 className="text-3xl font-black">تقرير التحليل الاستخباري</h4>
                          <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.4em] mt-1">Post-Operational Debrief</p>
                       </div>
                    </div>

                    {isAiAnalyzing ? (
                      <div className="py-24 flex flex-col items-center gap-8">
                         <Loader2 size={80} className="animate-spin text-[#C9A24D]" />
                         <p className="text-2xl font-black text-white animate-pulse text-center px-10">جاري مطابقة رصدك مع بصمة السلوك الإجرامي...</p>
                      </div>
                    ) : (
                      <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="space-y-10"
                      >
                         <div className="p-10 bg-[#0B2C3D] rounded-[3.5rem] border-r-[15px] border-r-[#C9A24D] text-white shadow-2xl relative overflow-hidden group/advice">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-5 rounded-full blur-3xl group-hover/advice:scale-150 transition-transform duration-1000"></div>
                            <div className="flex items-center gap-4 mb-8 text-[#C9A24D]">
                               <Volume2 size={32} className={isSpeaking ? "animate-bounce" : ""} />
                               <h4 className="text-xs font-black uppercase tracking-[0.3em]">توجيه سيف التقييمي (صوتي):</h4>
                            </div>
                            <p className="text-2xl font-bold leading-relaxed italic text-blue-100/90 leading-[2.4] text-justify">
                               "{aiFeedback?.saifDialectAdviceAr}"
                            </p>
                            <div className="mt-8 flex gap-4">
                               <button onClick={() => speakFeedback(aiFeedback?.saifDialectAdviceAr)} className="text-xs font-black text-[#C9A24D] hover:underline flex items-center gap-2">
                                  إعادة الاستماع <RefreshCw size={14} />
                               </button>
                            </div>
                         </div>

                         <div className="bg-white/5 rounded-[3rem] p-10 space-y-8 border border-white/10 shadow-inner">
                            <h5 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em] flex items-center gap-3">
                               <Microscope size={18} className="text-[#1FA4A9]" /> تفاصيل الحالة المرصودة
                            </h5>
                            <div className="space-y-6">
                               <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                  <span className="text-gray-500 font-bold text-sm">نوع الاشتباه:</span>
                                  <span className={`font-black uppercase text-lg ${activeScenario?.type === 'Suspect' ? 'text-[#C9A24D]' : 'text-blue-400'}`}>
                                     {activeScenario?.type === 'Suspect' ? 'BEHAVIORAL_RISK' : activeScenario?.category}
                                  </span>
                               </div>
                               {activeScenario?.type === 'Suspect' && (
                                 <div className="flex items-center justify-between border-b border-white/5 pb-4">
                                    <span className="text-gray-500 font-bold text-sm">المؤشرات السلوكية:</span>
                                    <div className="flex flex-col items-end gap-1">
                                      {activeScenario.hiddenThreats.map((threat, i) => (
                                        <span key={i} className="text-[#1FA4A9] font-black text-sm">{threat.behavioralIndicatorAr}</span>
                                      ))}
                                    </div>
                                 </div>
                               )}
                               <div className="space-y-2">
                                  <span className="text-gray-500 font-bold text-sm">التبرير التقني للرصد:</span>
                                  <div className="space-y-2">
                                    {activeScenario?.hiddenThreats.map((threat, i) => (
                                      <p key={i} className="text-white font-bold bg-white/5 p-4 rounded-2xl text-sm leading-relaxed border border-white/5 italic">
                                         "{threat.description}"
                                      </p>
                                    ))}
                                  </div>
                               </div>
                            </div>
                         </div>

                         <div className="pt-10 flex gap-4">
                            <button 
                              onClick={() => startExam(activeScenario!)}
                              className="flex-1 bg-white/10 border border-white/20 text-white py-5 rounded-2xl font-black text-sm hover:bg-white hover:text-[#0B2C3D] transition-all flex items-center justify-center gap-3 active:scale-95"
                            >
                               <RefreshCw size={20} /> إعادة التدريب
                            </button>
                            <button 
                              onClick={() => {
                                const nextIndex = (scenarios.findIndex(s => s.id === activeScenario?.id) + 1) % scenarios.length;
                                startExam(scenarios[nextIndex]);
                              }}
                              className="flex-1 bg-[#C9A24D] text-[#0B2C3D] py-5 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all"
                            >
                               المهمة التالية <ArrowRight size={20} />
                            </button>
                            <button 
                              onClick={() => {stopAudio(); setExamStatus('intro');}}
                              className="flex-1 bg-[#1FA4A9] text-white py-5 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all"
                            >
                               <LayoutGrid size={20} /> قائمة المهمات
                            </button>
                         </div>
                      </motion.div>
                    )}
                 </div>
               )}
            </div>
          </>
        )}
      </div>

      <style>{`
        .perspective-2000 { perspective: 2000px; }
        .animate-spin-slow { animation: spin 25s linear infinite; }
        @keyframes scan-y { 
          0%, 100% { top: 0; opacity: 0.8; }
          50% { top: 100%; opacity: 0.2; }
        }
        .animate-scan-y { animation: scan-y 3.5s ease-in-out infinite; }
        @keyframes bounce-in {
          0% { transform: scale(0.3); opacity: 0; }
          50% { transform: scale(1.05); opacity: 1; }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        .animate-bounce-in { animation: bounce-in 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards; }
      `}</style>
    </div>
  );
};
