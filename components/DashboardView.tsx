
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, Search, User, Star, TrendingUp, Zap, 
  ShieldCheck, Activity, Ship, Plane, Box, 
  Maximize2, Camera, PenTool, Bot, Globe, 
  Home, FileText, Gavel, Award, ChevronRight,
  Volume2, Sparkles, Anchor, MapPin, Loader2, ShieldCheck as ShieldIcon
} from 'lucide-react';
import { AppLogo } from './AppLogo';
import { GoldPriceTicker } from './GoldPriceTicker';
import { generateSpeech, decode, decodeAudioData } from '../geminiService';
import { PersonaType } from '../types';

interface DashboardViewProps {
  lang: 'ar' | 'en';
  onNavigate: (state: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ lang, onNavigate }) => {
  const isEn = lang === 'en';
  const [showNotification, setShowNotification] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(() => {
    return localStorage.getItem('hq_uploaded_image') || null;
  });
  const audioContextRef = React.useRef<AudioContext | null>(null);

  useEffect(() => {
    const handleStorageChange = () => {
      setUploadedImage(localStorage.getItem('hq_uploaded_image'));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const speakGreeting = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      const text = "أهلاً بك في جمارك دبي - بوابتك للعالم";
      const base64Audio = await generateSpeech(text, PersonaType.SAIF);
      if (base64Audio) {
        const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
      } else {
        setIsSpeaking(false);
      }
    } catch (e) {
      console.error("Speech error:", e);
      setIsSpeaking(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowNotification(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const stats = [
    { label: isEn ? "Port Traffic" : "حركة الموانئ", value: "125", unit: isEn ? "Trucks" : "شاحنة", icon: Ship, color: "#1FA4A9" },
    { label: isEn ? "Airport Traffic" : "حركة المطارات", value: "78", unit: isEn ? "Packages" : "طرد", icon: Plane, color: "#C9A24D" },
    { label: isEn ? "Transactions" : "المعاملات", value: "1,245", unit: "", icon: Box, color: "#10b981" },
  ];

  const services = [
    { name: isEn ? "Smart Scan" : "مسح ذكي", icon: Search },
    { name: isEn ? "Instant Doc" : "توثيق لحظي", icon: Camera },
    { name: isEn ? "E-Signature" : "توقيع إلكتروني", icon: PenTool },
    { name: isEn ? "Instant Clearance" : "تخليص فوري", icon: Zap },
    { name: isEn ? "Smart Assistant" : "مساعد ذكي", icon: Bot },
    { name: isEn ? "World Gateway" : "بوابة العالم", icon: Globe },
  ];

  return (
    <div className="min-h-screen bg-[#0A1747] text-white font-tajawal relative overflow-hidden pb-24">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1747] via-[#1E3A6F] to-[#4B7B9C] opacity-90"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]"></div>
        
        {/* Shooting Stars Effect */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ top: -10, left: `${Math.random() * 100}%`, opacity: 0 }}
            animate={{ top: '100%', left: `${Math.random() * 100}%`, opacity: [0, 1, 0] }}
            transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 5 }}
            className="absolute w-px h-20 bg-gradient-to-b from-[#C9A24D] to-transparent z-0"
          />
        ))}
      </div>

      {/* Top Bar */}
      <header className="relative z-20 px-6 py-6 flex items-center justify-between backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-4">
          <span className="text-lg font-black tracking-widest font-mono">10:25 AM</span>
          <div className="h-4 w-px bg-white/20"></div>
          <div className="flex items-center gap-2 text-[#C9A24D]">
            <MapPin size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Dubai HQ</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button className="relative p-2 hover:bg-white/10 rounded-xl transition-all">
            <Bell size={20} />
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0A1747]"></div>
          </button>
          <button className="p-2 hover:bg-white/10 rounded-xl transition-all"><Search size={20} /></button>
          <button className="flex items-center gap-3 pl-2 pr-4 py-2 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/20 transition-all">
            <div className="w-8 h-8 bg-[#C9A24D] rounded-full flex items-center justify-center text-[#0A1747]">
              <User size={18} />
            </div>
            <span className="text-xs font-black uppercase tracking-widest">Ahmed A.</span>
          </button>
        </div>
      </header>

      <GoldPriceTicker isEn={isEn} />

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-10 space-y-12">
        {/* Hero Section */}
        <section className="relative rounded-[4rem] overflow-hidden shadow-2xl border border-white/10 group">
          <div className="absolute inset-0">
            <img 
              src="https://picsum.photos/seed/dubai-port/1920/1080?blur=1" 
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-10000"
              alt="Rashid Port"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1747] via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-[#0A1747]/40"></div>
          </div>
          
          <div className="relative p-16 flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-8"
            >
              <AppLogo size={120} className="drop-shadow-[0_0_30px_rgba(201,162,77,0.5)]" />
            </motion.div>
            
            <h1 className="text-6xl font-black tracking-tighter mb-4">
              {isEn ? "Dubai Customs" : "جمـــارك دبـــي"}
            </h1>
            <p className="text-2xl font-medium text-[#C9A24D] tracking-[0.3em] uppercase mb-12">
              {isEn ? "The Golden Gate" : "بوابتكم الذهبية للعالم"}
            </p>

            <div className="flex gap-4">
              <div className="px-8 py-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 flex items-center gap-4">
                <div className="w-12 h-12 bg-[#C9A24D]/20 rounded-2xl flex items-center justify-center text-[#C9A24D] overflow-hidden">
                  {uploadedImage ? (
                    <img src={uploadedImage} alt="HQ" className="w-full h-full object-cover" />
                  ) : (
                    <ShieldCheck size={24} />
                  )}
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase">Rashid Port Live</p>
                  <p className="text-sm font-black">MSC Dubai (30m)</p>
                </div>
              </div>
              <button className="w-16 h-16 bg-[#C9A24D] text-[#0A1747] rounded-3xl flex items-center justify-center shadow-2xl hover:scale-110 transition-all">
                <Maximize2 size={24} />
              </button>
            </div>
          </div>

          {/* Animated Scanning Line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A24D] to-transparent animate-scan opacity-30"></div>
        </section>

        {/* User Welcome & Achievements */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 glass-card p-10 rounded-[3.5rem] border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-[#C9A24D] to-[#A68339] rounded-[2rem] flex items-center justify-center text-[#0A1747] shadow-2xl">
                  <User size={48} />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 p-2 rounded-xl border-4 border-[#0A1747]">
                  <ShieldCheck size={16} className="text-white" />
                </div>
              </div>
              <div>
                <h2 className="text-4xl font-black mb-2">{isEn ? "Welcome back," : "مرحباً بك مجدداً،"}</h2>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-[#C9A24D]">Ahmed Abdullah</span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-[#C9A24D] text-[#C9A24D]" />)}
                  </div>
                </div>
                <p className="text-sm font-bold text-blue-100/40 mt-2 uppercase tracking-widest">
                  {isEn ? "5-Star Excellence Officer" : "موظف التخليص المتميز - 5 نجوم"}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/5 px-8 py-4 rounded-3xl border border-white/10">
                <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Monthly Goal</p>
                <p className="text-3xl font-black text-emerald-400">450 / 500</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#C9A24D] to-[#A68339] p-10 rounded-[3.5rem] text-[#0A1747] shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
              <TrendingUp size={120} />
            </div>
            <h3 className="text-xl font-black mb-6 flex items-center gap-3">
              <Activity size={24} /> {isEn ? "Active Tasks" : "المهام النشطة"}
            </h3>
            <div className="text-6xl font-black mb-2">05</div>
            <p className="text-sm font-bold uppercase tracking-widest opacity-60">
              {isEn ? "Transactions in progress" : "معاملات قيد الإنجاز"}
            </p>
            <button className="mt-8 w-full bg-[#0A1747] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all">
              {isEn ? "View All" : "عرض الكل"}
            </button>
          </div>
        </div>

        {/* Smart Procedures */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-black flex items-center gap-4">
              <Sparkles className="text-[#C9A24D]" />
              {isEn ? "Smart Suggested Procedures" : "الإجراءات الذكية المقترحة"}
            </h2>
            <span className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.4em]">AI Powered</span>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: isEn ? "Instant Clearance" : "إجراء التخليص الفوري", desc: isEn ? "Most used - 150 times this week" : "الأكثر استخداماً - 150 مرة هذا الأسبوع", icon: Zap, badge: "Popular" },
              { title: isEn ? "Smart Audit" : "إجراء التدقيق الذكي", desc: isEn ? "New - AI Forensic Analysis" : "جديد - مدعوم بالذكاء الاصطناعي", icon: ShieldCheck, badge: "New" },
            ].map((proc, i) => (
              <div key={i} className="glass-card p-10 rounded-[3.5rem] border border-white/10 hover:border-[#C9A24D]/30 transition-all group">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-[#C9A24D] group-hover:bg-[#C9A24D] group-hover:text-[#0A1747] transition-all">
                    <proc.icon size={32} />
                  </div>
                  <span className="px-4 py-1.5 bg-[#C9A24D]/10 text-[#C9A24D] rounded-xl text-[10px] font-black uppercase tracking-widest">{proc.badge}</span>
                </div>
                <h3 className="text-2xl font-black mb-2">{proc.title}</h3>
                <p className="text-blue-100/40 text-sm font-medium mb-8">{proc.desc}</p>
                <div className="flex gap-4">
                  <button className="flex-1 bg-[#C9A24D] text-[#0A1747] py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all">
                    {isEn ? "Run" : "تشغيل"}
                  </button>
                  <button className="px-8 bg-white/5 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                    {isEn ? "Details" : "تفاصيل"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Performance Indicators */}
        <section className="glass-card p-12 rounded-[4rem] border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A24D]/20 to-transparent"></div>
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-black flex items-center gap-4">
              <Activity className="text-[#1FA4A9]" />
              {isEn ? "Dubai Digital Footprint" : "بصمة دبي الرقمية"}
            </h2>
            <button className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest hover:underline">View Full Dashboard</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-3xl flex items-center justify-center shadow-xl" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                  <stat.icon size={32} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black">{stat.value}</span>
                    <span className="text-xs font-bold opacity-40">{stat.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Grid */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {services.map((service, i) => (
            <button key={i} className="glass-card p-8 rounded-[2.5rem] border border-white/10 flex flex-col items-center text-center group hover:bg-[#C9A24D] transition-all duration-500">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-[#C9A24D] mb-4 group-hover:bg-[#0A1747] group-hover:text-white transition-all">
                <service.icon size={28} />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-[#0A1747]">{service.name}</span>
            </button>
          ))}
        </section>

        {/* Legacy & Future */}
        <section className="relative h-[500px] rounded-[5rem] overflow-hidden shadow-2xl border border-white/10 group">
          <img 
            src="https://picsum.photos/seed/dubai-skyline/1920/1080?blur=1" 
            className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-10000"
            alt="Dubai Skyline"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A1747] via-transparent to-transparent"></div>
          
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="mb-10"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#C9A24D] blur-[60px] opacity-20 animate-pulse"></div>
                <img 
                  src="https://picsum.photos/seed/falcon/400/400" 
                  className={`w-48 h-48 object-contain rounded-full border-4 border-[#C9A24D] shadow-2xl relative z-10 cursor-pointer transition-all ${isSpeaking ? 'ring-4 ring-[#C9A24D] animate-pulse' : 'hover:scale-110'}`}
                  alt="Golden Falcon"
                  referrerPolicy="no-referrer"
                  onClick={speakGreeting}
                />
                {isSpeaking && (
                  <div className="absolute -top-4 -right-4 bg-[#C9A24D] text-[#0A1747] p-2 rounded-full z-20 animate-bounce">
                    <Volume2 size={20} />
                  </div>
                )}
              </div>
            </motion.div>
            <h2 className="text-4xl font-black mb-4 uppercase tracking-widest">
              {isEn ? "Heritage & Future" : "الإرث والمستقبل"}
            </h2>
            <p className="text-xl font-serif italic text-blue-100/60 max-w-2xl">
              {isEn ? "\"Towards Secure, Easy, and Happy\"" : "\"نحو آمنين.. وسهلين.. وسعيدين\""}
            </p>
            <div className="mt-8 h-px w-40 bg-gradient-to-r from-transparent via-[#C9A24D] to-transparent"></div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#0A1747]/80 backdrop-blur-2xl px-10 py-5 rounded-[3rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-12">
        {[
          { id: 'home', icon: Home, label: isEn ? "Home" : "الرئيسية" },
          { id: 'proc', icon: FileText, label: isEn ? "Procedures" : "الإجراءات" },
          { id: 'law', icon: Gavel, label: isEn ? "Law" : "القانون" },
          { id: 'iso', icon: Award, label: isEn ? "ISO" : "الأيزو" },
          { id: 'profile', icon: User, label: isEn ? "Profile" : "ملفي" },
        ].map((item, i) => (
          <button key={i} className="flex flex-col items-center gap-1 group">
            <div className={`p-3 rounded-2xl transition-all group-hover:bg-[#C9A24D] group-hover:text-[#0A1747] ${i === 0 ? 'bg-[#C9A24D] text-[#0A1747]' : 'text-gray-400'}`}>
              <item.icon size={24} />
            </div>
            <span className={`text-[11px] font-black uppercase tracking-widest ${i === 0 ? 'text-[#C9A24D]' : 'text-gray-500'}`}>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Stunning Notification */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed top-24 right-8 z-[100] w-96 glass-card p-8 rounded-[3rem] border-2 border-[#C9A24D] shadow-[0_30px_60px_rgba(201,162,77,0.3)] overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-[#C9A24D]"></div>
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0A1747] shrink-0">
                <Award size={32} />
              </div>
              <div>
                <h4 className="text-xl font-black text-[#C9A24D] mb-2">{isEn ? "Golden Achievement" : "إنجاز ذهبي"}</h4>
                <p className="text-sm font-bold text-white/80 leading-relaxed mb-6">
                  {isEn ? "Congratulations! You completed 500 transactions this month. You earned the Golden Excellence Medal." : "تهانينا! أنجزت 500 معاملة هذا الشهر. حصلت على وسام التميز الذهبي."}
                </p>
                <div className="flex gap-3">
                  <button className="flex-1 bg-[#C9A24D] text-[#0A1747] py-3 rounded-xl font-black text-[10px] uppercase tracking-widest">Claim</button>
                  <button onClick={() => setShowNotification(false)} className="px-4 bg-white/5 text-white py-3 rounded-xl border border-white/10"><Maximize2 size={14}/></button>
                </div>
              </div>
            </div>
            
            {/* Sparkles */}
            <div className="absolute top-4 right-4 text-[#C9A24D] animate-pulse"><Sparkles size={16}/></div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(500px); opacity: 0; }
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
        @keyframes reverse-spin {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        .animate-reverse-spin {
          animation: reverse-spin 15s linear infinite;
        }
      `}</style>
    </div>
  );
};
