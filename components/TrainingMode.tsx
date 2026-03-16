
import React, { useState, useMemo } from 'react';
import { 
  BookOpen, Brain, Zap, Target, BarChart3, ChevronRight, 
  PlayCircle, ShieldAlert, Scan, Globe, Eye, Award, 
  CheckCircle2, AlertCircle, TrendingUp, Medal, MousePointer2, Info, Gavel,
  Smartphone, ShieldCheck, Crosshair, Thermometer, Layers, RefreshCw, ChevronLeft,
  Search, ShieldX, Ghost, Box, Briefcase, Play, HelpCircle, GraduationCap,
  ArrowRight
} from 'lucide-react';
import { TRAINING_CURRICULUM, ACADEMY_QUIZ } from '../constants';
import { TrainingModule } from '../types';

type Difficulty = 'Easy' | 'Medium' | 'Hard';

interface XRayScenario {
  id: number;
  moduleId: string; // Linked to curriculum
  image: string;
  description: string;
  difficulty: Difficulty;
  hotspot: { x: number, y: number, w: number, h: number };
  expertVerdictAr: string;
  technicalData: { density: string, atomicNumber: string, materialType: string };
  hintAr: string;
}

export const TrainingMode: React.FC = () => {
  const [view, setView] = useState<'hub' | 'module_detail' | 'quiz' | 'dashboard' | 'simulator'>('hub');
  const [activeModule, setActiveModule] = useState<TrainingModule | null>(null);
  const [moduleStep, setModuleStep] = useState<'learn' | 'practice' | 'test'>('learn');
  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  
  // Simulator State
  const [simDifficulty, setSimDifficulty] = useState<Difficulty>('Easy');
  const [currentSimIndex, setCurrentSimIndex] = useState(0);
  const [simPhase, setSimPhase] = useState<'idle' | 'analyzing' | 'comparison'>('idle');
  const [userSelection, setUserSelection] = useState<{ x: number, y: number } | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const xrayScenarios: XRayScenario[] = [
    {
      id: 1,
      moduleId: 'xray_mastery',
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=1000",
      description: "حقيبة سفر تحتوي على أجهزة إلكترونية. ركز على الإطار الخارجي والزوايا.",
      difficulty: 'Easy',
      hotspot: { x: 30, y: 35, w: 15, h: 15 },
      expertVerdictAr: "اشتباه: رصد كثافة زرقاء داكنة (معدن) تأخذ شكل مقبض مسدس مخبأ خلف بطانة الحقيبة الداخلية.",
      technicalData: { density: "7.8g/cm³", atomicNumber: "26 (Fe)", materialType: "Inorganic - Metal" },
      hintAr: "دقق في الزاوية العلوية اليسرى؛ الأجهزة الإلكترونية عادة ما تكون مسطحة."
    },
    {
      id: 2,
      moduleId: 'xray_mastery',
      image: "https://images.unsplash.com/photo-1521193089946-7aa29d1fe73a?auto=format&fit=crop&q=80&w=1000",
      description: "صندوق كرتوني عبر الشحن الجوي. لاحظ توزيع الألوان العضوية.",
      difficulty: 'Medium',
      hotspot: { x: 50, y: 25, w: 20, h: 30 },
      expertVerdictAr: "اشتباه: رصد مواد عضوية عالية الكثافة (لون برتقالي غامق) موزعة بشكل هندسي مريب داخل الجدران المزدوجة.",
      technicalData: { density: "1.2g/cm³", atomicNumber: "6 (C)", materialType: "Organic - Narcotic Potential" },
      hintAr: "اللون البرتقالي المتساوي جداً داخل جدار الصندوق لا يتوافق مع طبيعة الورق المقوى."
    }
  ];

  const filteredScenarios = useMemo(() => {
    if (activeModule) {
      return xrayScenarios.filter(s => s.moduleId === activeModule.id);
    }
    return xrayScenarios.filter(s => s.difficulty === simDifficulty);
  }, [simDifficulty, activeModule]);

  const currentScenario = filteredScenarios[currentSimIndex] || filteredScenarios[0];

  const filteredQuizzes = useMemo(() => {
    if (activeModule) {
      return ACADEMY_QUIZ.filter(q => q.category === activeModule.id);
    }
    return ACADEMY_QUIZ;
  }, [activeModule]);

  const handleSimClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (simPhase !== 'idle') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setUserSelection({ x, y });
    setSimPhase('analyzing');
    const h = currentScenario.hotspot;
    const padding = 5;
    const success = x >= h.x - padding && x <= h.x + h.w + padding && y >= h.y - padding && y <= h.y + h.h + padding;
    setTimeout(() => { setIsCorrect(success); setSimPhase('comparison'); }, 1500);
  };

  const nextScenario = () => {
    if (currentSimIndex < filteredScenarios.length - 1) {
      setCurrentSimIndex(prev => prev + 1);
    } else {
      if (activeModule) {
        setModuleStep('test');
        setView('module_detail');
      } else {
        setView('hub');
      }
    }
    setSimPhase('idle'); setUserSelection(null); setIsCorrect(null);
  };

  const renderModuleIcon = (iconName: string, size: number = 32) => {
    switch (iconName) {
      case 'Scan': return <Scan size={size} />;
      case 'ShieldAlert': return <ShieldAlert size={size} />;
      case 'Globe': return <Globe size={size} />;
      case 'Gavel': return <Gavel size={size} />;
      case 'ShieldCheck': return <ShieldCheck size={size} />;
      default: return <BookOpen size={size} />;
    }
  };

  const renderHub = () => (
    <div className="animate-fade-in max-w-7xl mx-auto p-6 md:p-12 pb-32">
      <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-2 mb-4 bg-[#C9A24D] bg-opacity-10 px-4 py-1.5 rounded-full border border-[#C9A24D] border-opacity-20">
             <GraduationCap size={18} className="text-[#C9A24D]" />
             <span className="text-[10px] font-black text-[#0B2C3D] uppercase tracking-widest">أكاديمية مرساة الجمركية</span>
          </div>
          <h1 className="text-5xl font-black text-[#0B2C3D] mb-2 tracking-tight">برنامج التطوير الميداني</h1>
          <p className="text-gray-500 font-bold text-lg">ارتقِ بمهاراتك الجمركية عبر وحداتنا التدريبية التفاعلية</p>
        </div>
        
        <div className="flex items-center gap-6 bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="text-right border-l border-gray-100 pl-6">
            <p className="text-[10px] font-black text-gray-400 uppercase mb-1">التقدم العام</p>
            <div className="flex items-center gap-3">
               <p className="text-2xl font-black text-[#1FA4A9]">72%</p>
               <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-[#1FA4A9]" style={{ width: '72%' }}></div>
               </div>
            </div>
          </div>
          <div className="w-14 h-14 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-lg">
             <Award size={32} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {TRAINING_CURRICULUM.map((mod) => (
          <button 
            key={mod.id}
            onClick={() => { setActiveModule(mod); setModuleStep('learn'); setView('module_detail'); }}
            className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-xl hover:border-[#1FA4A9]/30 transition-all group relative overflow-hidden h-full"
          >
            <div className={`w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-[#1FA4A9] group-hover:bg-[#1FA4A9] group-hover:text-white transition-all shadow-inner`}>
               {renderModuleIcon(mod.icon)}
            </div>
            <h3 className="text-xl font-black text-[#0B2C3D] mb-3 leading-tight min-h-[3.5rem] flex items-center justify-center gap-2">
               <span className="opacity-0 group-hover:opacity-40 -translate-x-2 group-hover:translate-x-0 transition-all duration-500 shrink-0">
                  {renderModuleIcon(mod.icon, 18)}
               </span>
               {mod.title}
            </h3>
            <p className="text-xs text-gray-400 font-bold leading-relaxed mb-8 flex-1">{mod.description}</p>
            <div className="mt-auto flex items-center gap-2 text-[#1FA4A9] font-black text-[10px] group-hover:gap-4 transition-all uppercase tracking-widest">
              ابدأ المسار التفاعلي <ChevronRight size={14} />
            </div>
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#0B2C3D] rounded-[4rem] p-12 text-white relative overflow-hidden shadow-2xl group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A24D] opacity-10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
               <div className="w-16 h-16 bg-white/10 rounded-3xl flex items-center justify-center text-[#C9A24D] shadow-inner">
                  <Play size={32} fill="currentColor" />
               </div>
               <h2 className="text-3xl font-black">محاكي الأشعة (X-Ray Simulator)</h2>
            </div>
            <p className="text-blue-100/60 font-bold text-lg leading-relaxed mb-12 max-w-xl">
              ادخل في بيئة تفتيش افتراضية لاختبار قدرتك على رصد الممنوعات عبر الأشعة. يتم تحديث السيناريوهات بناءً على آخر أساليب التهريب المرصودة.
            </p>
            <div className="flex gap-4">
               <button 
                onClick={() => { setActiveModule(null); setView('simulator'); }}
                className="bg-[#C9A24D] text-[#0B2C3D] px-12 py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-white hover:scale-105 transition-all active:scale-95"
               >
                 دخول المحاكي
               </button>
               <button onClick={() => setView('dashboard')} className="bg-white/10 text-white px-8 py-5 rounded-2xl font-black hover:bg-white/20 transition-all">سجل المحاكاة</button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100 flex flex-col items-center text-center justify-between group">
           <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-[#1FA4A9] mb-8 shadow-inner group-hover:scale-110 transition-transform">
              <Brain size={48} />
           </div>
           <div>
              <h3 className="text-2xl font-black text-[#0B2C3D] mb-4">بنك الاختبارات الموحد</h3>
              <p className="text-gray-400 font-bold text-sm leading-relaxed mb-10 px-4">
                 أكثر من 500 سؤال في التشريعات، السياسات، وفنون التعامل مع المتعاملين.
              </p>
           </div>
           <button 
             onClick={() => { setActiveModule(null); setQuizStep(0); setView('quiz'); }}
             className="w-full bg-[#1FA4A9] text-white py-5 rounded-2xl font-black text-sm shadow-lg hover:shadow-xl transition-all"
           >
              بدء اختبار عشوائي
           </button>
        </div>
      </div>
    </div>
  );

  const renderModuleDetail = () => {
    if (!activeModule) return null;
    
    return (
      <div className="animate-fade-in max-w-5xl mx-auto p-6 md:p-12 pb-32">
        <button onClick={() => setView('hub')} className="flex items-center gap-2 text-[#0B2C3D] font-black mb-10 hover:gap-4 transition-all">
          <ArrowRight size={24} /> العودة للمنهج الدراسي
        </button>

        <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
           <div className="p-12 bg-[#0B2C3D] text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-5 -mr-32 -mt-32 rounded-full blur-3xl"></div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                 <div className="flex items-center gap-8">
                    <div className="w-20 h-20 bg-white/10 rounded-[2.5rem] flex items-center justify-center text-[#C9A24D] shadow-inner border border-white/10">
                       {renderModuleIcon(activeModule.icon, 48)}
                    </div>
                    <div>
                       <span className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.4em] mb-2 block">Interactive Learning Path</span>
                       <h1 className="text-4xl font-black">{activeModule.title}</h1>
                    </div>
                 </div>
                 <div className="flex bg-black/30 p-2 rounded-2xl border border-white/10">
                    {[
                      { id: 'learn', label: '1. تعلم', icon: BookOpen },
                      { id: 'practice', label: '2. تدرب', icon: Target },
                      { id: 'test', label: '3. اختبر', icon: Award }
                    ].map(step => (
                      <button 
                        key={step.id} 
                        onClick={() => setModuleStep(step.id as any)}
                        className={`px-6 py-3 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${moduleStep === step.id ? 'bg-[#1FA4A9] text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                      >
                         <step.icon size={16} />
                         {step.label}
                      </button>
                    ))}
                 </div>
              </div>
           </div>

           <div className="p-12 bg-[#F8FAFB]">
              {moduleStep === 'learn' && (
                <div className="animate-fade-in space-y-10">
                   <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100">
                      <h3 className="text-xl font-black text-[#0B2C3D] mb-8 flex items-center gap-3">
                         <Info size={24} className="text-[#1FA4A9]" />
                         محتوى الدورة المعرفي
                      </h3>
                      <p className="text-lg text-gray-700 font-bold leading-[2] whitespace-pre-line text-justify">
                         {activeModule.content}
                      </p>
                   </div>
                   <div className="flex justify-end">
                      <button 
                        onClick={() => setModuleStep('practice')}
                        className="bg-[#0B2C3D] text-white px-10 py-5 rounded-[2rem] font-black text-lg shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                      >
                        الانتقال للتطبيق العملي <ChevronRight size={24} className="rotate-180" />
                      </button>
                   </div>
                </div>
              )}

              {moduleStep === 'practice' && (
                <div className="animate-fade-in space-y-10">
                   <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 flex items-start gap-6">
                      <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0">
                         <Zap size={28} />
                      </div>
                      <div>
                         <h4 className="text-xl font-black text-amber-900 mb-2">المحاكاة الميدانية</h4>
                         <p className="text-sm text-amber-800 font-bold leading-relaxed">
                            طبق ما تعلمته في هذا السيناريو العملي المستوحى من ضبطيات حقيقية لجمارك دبي.
                         </p>
                      </div>
                   </div>
                   <div className="bg-white p-4 rounded-[4rem] shadow-xl border border-gray-100 overflow-hidden">
                      {/* Using the simulator UI here but locked to current module scenarios */}
                      {renderSimulator()}
                   </div>
                </div>
              )}

              {moduleStep === 'test' && (
                <div className="animate-fade-in space-y-10">
                   <div className="text-center max-w-2xl mx-auto py-20">
                      <div className="w-24 h-24 bg-[#1FA4A9]/10 rounded-full flex items-center justify-center text-[#1FA4A9] mx-auto mb-8">
                         <HelpCircle size={64} />
                      </div>
                      <h3 className="text-3xl font-black text-[#0B2C3D] mb-4">اختبار الكفاءة النهائي</h3>
                      <p className="text-gray-400 font-bold text-lg mb-12">
                         هل أنت مستعد لاختبار معلوماتك في "{activeModule.title}"؟ اجتياز هذا الاختبار بنسبة 80% مطلوب لإكمال الوحدة.
                      </p>
                      <button 
                        onClick={() => { setQuizStep(0); setScore(0); setView('quiz'); }}
                        className="bg-[#1FA4A9] text-white px-12 py-5 rounded-[2rem] font-black text-xl shadow-xl hover:scale-110 active:scale-95 transition-all"
                      >
                         ابدأ الاختبار الآن
                      </button>
                   </div>
                </div>
              )}
           </div>
        </div>
      </div>
    );
  };

  const renderSimulator = () => (
    <div className="animate-fade-in">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-black rounded-[3.5rem] p-1 shadow-2xl border-4 border-[#0B2C3D] relative overflow-hidden group h-[500px]">
              <div 
                className={`relative w-full h-full rounded-[3rem] overflow-hidden cursor-crosshair transition-all duration-700 ${simPhase === 'comparison' ? 'grayscale-[0.5]' : ''}`}
                onClick={handleSimClick}
              >
                 <img src={currentScenario.image} alt="X-Ray" className="w-full h-full object-cover filter contrast-125 brightness-75 mix-blend-screen" />
                 
                 {simPhase === 'comparison' && (
                   <div className="absolute border-4 border-[#C9A24D] rounded-2xl animate-pulse shadow-[0_0_30px_#C9A24D] z-10"
                        style={{ left: `${currentScenario.hotspot.x}%`, top: `${currentScenario.hotspot.y}%`, width: `${currentScenario.hotspot.w}%`, height: `${currentScenario.hotspot.h}%` }}>
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#C9A24D] text-[#0B2C3D] px-3 py-1 rounded-lg text-[10px] font-black uppercase whitespace-nowrap">رصد الخبير</div>
                   </div>
                 )}

                 {userSelection && (
                   <div className={`absolute w-12 h-12 border-4 rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-30 ${isCorrect === true ? 'border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]' : isCorrect === false ? 'border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'border-white animate-ping'}`}
                        style={{ left: `${userSelection.x}%`, top: `${userSelection.y}%` }}>
                      <Crosshair size={24} className={isCorrect === true ? 'text-green-500' : isCorrect === false ? 'text-red-500' : 'text-white'} />
                   </div>
                 )}
              </div>
           </div>
           <div className="bg-[#0B2C3D] p-6 rounded-[2.5rem] text-white flex items-center justify-between border-r-[10px] border-r-[#C9A24D]">
              <div className="flex items-center gap-5">
                 <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-[#C9A24D]"><Ghost size={28} /></div>
                 <div>
                    <h4 className="text-xs font-black uppercase tracking-widest text-[#C9A24D] mb-1">تعليمات المهمة</h4>
                    <p className="text-sm font-bold text-blue-100/80 leading-relaxed">{currentScenario.description}</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6">
           {simPhase === 'idle' && (
             <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center text-center">
                <MousePointer2 size={48} className="text-[#1FA4A9] mb-6 animate-bounce" />
                <h3 className="text-xl font-black text-[#0B2C3D] mb-4">بانتظار رصدك</h3>
                <p className="text-gray-400 font-bold leading-relaxed mb-10 italic">"حدد المنطقة التي تعتقد أنها تحتوي على مهربات أو كثافة غير طبيعية."</p>
                <div className="w-full p-6 bg-amber-50 rounded-[2rem] border border-amber-100 text-right">
                   <p className="text-[10px] font-black text-amber-800 uppercase mb-1 tracking-widest">تلميح تكتيكي</p>
                   <p className="text-xs font-bold text-amber-700">{currentScenario.hintAr}</p>
                </div>
             </div>
           )}

           {simPhase === 'comparison' && (
             <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gray-100 animate-fade-in flex flex-col gap-8">
                <div className={`p-6 rounded-[2rem] flex flex-col items-center text-center gap-4 ${isCorrect ? 'bg-green-50 text-green-800 border-green-100' : 'bg-red-50 text-red-800 border-red-100'}`}>
                   <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                      {isCorrect ? <ShieldCheck size={32} /> : <ShieldX size={32} />}
                   </div>
                   <h3 className="text-2xl font-black">{isCorrect ? 'رصد ناجح!' : 'رصد غير دقيق'}</h3>
                </div>
                <div className="space-y-4">
                   <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <Gavel size={16} className="text-[#C9A24D]" /> حكم الخبير
                   </h4>
                   <p className="text-sm font-bold text-gray-600 leading-relaxed italic bg-[#F2F4F6] p-6 rounded-2xl">"{currentScenario.expertVerdictAr}"</p>
                </div>
                <button onClick={nextScenario} className="w-full bg-[#0B2C3D] text-white py-5 rounded-[1.8rem] font-black text-lg shadow-xl hover:bg-[#1a3d50] transition-all flex items-center justify-center gap-4">
                  التالي <RefreshCw size={20} />
                </button>
             </div>
           )}
        </div>
      </div>
    </div>
  );

  const renderQuiz = () => {
    const currentQ = filteredQuizzes[quizStep];
    const options = currentQ ? [
      currentQ.answer,
      "تجاهل الحالة ومتابعة مرور المسافرين لمنع الازدحام.",
      "سؤال المسافر بشكل مباشر وصريح عما إذا كان يهرب شيئاً.",
      "تحويل الحالة للمفتش الزميل دون اتخاذ أي إجراء."
    ].sort(() => 0.5 - Math.random()) : [];

    if (!currentQ || quizStep >= filteredQuizzes.length) {
      return (
        <div className="animate-fade-in max-w-2xl mx-auto mt-20 p-12 bg-white rounded-[3.5rem] shadow-2xl text-center border-4 border-[#C9A24D] relative">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#C9A24D] text-[#0B2C3D] rounded-full flex items-center justify-center shadow-2xl border-8 border-[#F2F4F6]">
              <Medal size={48} />
           </div>
           <div className="mt-8">
              <h2 className="text-4xl font-black text-[#0B2C3D] mb-4">تم اجتياز الاختبار!</h2>
              <p className="text-gray-500 text-xl font-bold mb-10 leading-relaxed">
                لقد حصلت على {score} من {filteredQuizzes.length}. <br/> تمت إضافة نقاط كفاءة لملفك الوظيفي.
              </p>
              <div className="flex gap-4 justify-center">
                <button onClick={() => setView('hub')} className="bg-gray-100 text-[#0B2C3D] px-8 py-4 rounded-2xl font-black hover:bg-gray-200 transition-all">العودة للأكاديمية</button>
                <button onClick={() => setView('dashboard')} className="bg-[#0B2C3D] text-white px-8 py-4 rounded-2xl font-black shadow-xl">لوحة الإنجازات</button>
              </div>
           </div>
        </div>
      );
    }

    return (
      <div className="animate-fade-in max-w-3xl mx-auto p-6 md:p-12 pb-32">
        <div className="mb-10 flex items-center justify-between">
           <div>
             <h2 className="text-2xl font-black text-[#0B2C3D]">اختبار الكفاءة المعرفية</h2>
             <span className="text-sm font-bold text-gray-400">سؤال {quizStep + 1} من {filteredQuizzes.length}</span>
           </div>
           <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-gray-100 text-[#1FA4A9] font-black text-xs uppercase">Level: {currentQ.difficulty}</div>
        </div>
        <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100 mb-8 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
           <div className="bg-blue-50 inline-block px-4 py-1.5 rounded-full text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest mb-8">الفئة: {currentQ.category.replace('_', ' ')}</div>
           <h3 className="text-3xl font-black text-[#0B2C3D] leading-relaxed mb-12">{currentQ.question}</h3>
           <div className="space-y-4">
             {options.map((opt, idx) => (
               <button
                 key={idx}
                 disabled={selectedAnswer !== null}
                 onClick={() => {
                   setSelectedAnswer(idx);
                   if (opt === currentQ.answer) setScore(s => s + 1);
                   setTimeout(() => { setQuizStep(prev => prev + 1); setSelectedAnswer(null); }, 2000);
                 }}
                 className={`w-full text-right p-8 rounded-3xl border-2 transition-all flex items-center justify-between gap-6 font-bold text-lg ${
                   selectedAnswer === idx 
                    ? (opt === currentQ.answer ? 'border-green-500 bg-green-50 text-green-800 scale-[0.98]' : 'border-red-500 bg-red-50 text-red-800 scale-[0.98]') 
                    : 'border-gray-50 bg-gray-50 hover:border-[#1FA4A9] hover:bg-white hover:shadow-md'
                 }`}
               >
                 <span className="leading-relaxed flex-1">{opt}</span>
                 {selectedAnswer === idx && (opt === currentQ.answer ? <CheckCircle2 size={28} className="text-green-500 shrink-0" /> : <AlertCircle size={28} className="text-red-500 shrink-0" />)}
               </button>
             ))}
           </div>
        </div>
      </div>
    );
  };

  const renderDashboard = () => (
    <div className="animate-fade-in max-w-6xl mx-auto p-6 md:p-12 pb-32">
      <div className="mb-12 flex items-center justify-between">
        <button onClick={() => setView('hub')} className="flex items-center gap-2 text-[#1FA4A9] font-black hover:gap-4 transition-all">
          <ArrowRight size={24} /> العودة للأكاديمية
        </button>
        <div className="bg-white px-8 py-3 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
           <Smartphone className="text-gray-400" size={20} />
           <span className="text-xs font-black text-gray-400 uppercase tracking-widest">تزامن حي مع الموارد البشرية</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center relative overflow-hidden group">
           <div className="relative w-40 h-40 mb-8">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="80" cy="80" r="75" stroke="#F2F4F6" strokeWidth="10" fill="transparent" />
                <circle cx="80" cy="80" r="75" stroke="#1FA4A9" strokeWidth="10" fill="transparent" strokeDasharray="471" strokeDashoffset={471 - (471 * 72) / 100} className="transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="font-black text-4xl text-[#0B2C3D]">72%</span>
                 <span className="text-[9px] font-black text-gray-400 uppercase">التقدم العام</span>
              </div>
           </div>
           <h3 className="font-black text-xl text-[#0B2C3D]">مستوى الكفاءة الفنية</h3>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group">
           <div className="w-24 h-24 bg-green-50 rounded-[2rem] flex items-center justify-center mb-8 text-green-600 group-hover:rotate-12 transition-transform shadow-inner">
             <TrendingUp size={48} />
           </div>
           <div className="text-5xl font-black text-[#0B2C3D] mb-2">94%</div>
           <h3 className="font-black text-xl text-[#0B2C3D]">دقة التحليل الأمني</h3>
        </div>

        <div className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group">
           <div className="w-24 h-24 bg-blue-50 rounded-[2rem] flex items-center justify-center mb-8 text-blue-600 group-hover:scale-110 transition-transform shadow-inner">
             <BookOpen size={48} />
           </div>
           <div className="text-5xl font-black text-[#0B2C3D] mb-2">3/5</div>
           <h3 className="font-black text-xl text-[#0B2C3D]">المساقات المكتملة</h3>
        </div>
      </div>

      <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-10">
         <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-[#C9A24D] rounded-[2rem] flex items-center justify-center text-[#0B2C3D] shadow-xl">
               <Award size={40} />
            </div>
            <div>
               <h4 className="text-2xl font-black mb-1 text-[#C9A24D]">ترقية قريبة!</h4>
               <p className="text-gray-400 font-bold">باقي لك 250 نقطة XP للحصول على رتبة "مدرب معتمد"</p>
            </div>
         </div>
         <button className="bg-white text-[#0B2C3D] px-12 py-4 rounded-2xl font-black hover:bg-[#C9A24D] transition-all active:scale-95 shadow-lg">تحميل شهادة الكفاءة الرقمية</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F2F4F6] pb-20 overflow-x-hidden">
      {view === 'hub' && renderHub()}
      {view === 'module_detail' && renderModuleDetail()}
      {view === 'quiz' && renderQuiz()}
      {view === 'dashboard' && renderDashboard()}
      {view === 'simulator' && renderSimulator()}
    </div>
  );
};
