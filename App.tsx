
import React, { useState, useEffect } from 'react';
import { AppState, PersonaType, AppNotification, Language } from './types';
import { PERSONAS, APP_NAME, APP_NAME_EN, TRANSLATIONS } from './constants';
import { Header } from './components/Header';
import { ChatInterface } from './components/ChatInterface';
import { VoiceCallUI } from './components/VoiceCallUI';
import { DocumentAnalysisView } from './components/DocumentAnalysisView';
import { ShipmentTrackingView } from './components/ShipmentTrackingView';
import { LegislativeHubView } from './components/LegislativeHubView';
import { CustomsPoliciesView } from './components/CustomsPoliciesView';
import { KnowledgeBaseView } from './components/KnowledgeBaseView';
import { UnifiedCustomsLawView } from './components/UnifiedCustomsLawView';
import { TariffView } from './components/TariffView';
import { PassengerProceduresView } from './components/PassengerProceduresView';
import { CreativeVisionView } from './components/CreativeVisionView';
import { DashboardView } from './components/DashboardView';
import { VirtualInspectionView } from './components/VirtualInspectionView';
import { AppLogo } from './components/AppLogo';
import { PersonaAvatar } from './components/PersonaAvatar';
import { 
  ShieldCheck, Activity, Target, Sparkles, MessageSquare, 
  PhoneCall, Anchor, ArrowRight, FileCheck, Radar, Library, 
  Database, Globe, Gavel, BookOpen, Fingerprint, Eye, LayoutDashboard, Brain, Upload
} from 'lucide-react';

const App: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [appState, setAppState] = useState<AppState | 'GCC_GUIDE' | 'UNIFIED_LAW'>(AppState.SPLASH);
  const [selectedPersonaId, setSelectedPersonaId] = useState<PersonaType>(PersonaType.SAIF);
  const [lang, setLang] = useState<Language>(Language.AR);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [uploadedImage, setUploadedImage] = useState<string | null>(() => {
    return localStorage.getItem('hq_uploaded_image') || null;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUploadedImage(base64String);
        try {
          localStorage.setItem('hq_uploaded_image', base64String);
        } catch (error) {
          console.error("Failed to save image to localStorage", error);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'n1',
      title: 'تحديث ضريبة القيمة المضافة',
      description: 'دليل جديد حول آلية احتساب ضريبة القيمة المضافة 5% في الإمارات و15% في السعودية.',
      type: 'policy',
      timestamp: new Date(),
      isRead: false,
      targetState: AppState.VAT_GUIDE
    }
  ]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 60;
    const y = (clientY - window.innerHeight / 2) / 60;
    setMousePos({ x, y });
  };

  const selectedPersona = PERSONAS[selectedPersonaId];
  const t = TRANSLATIONS[lang];
  const isEn = lang === Language.EN;

  useEffect(() => {
    document.documentElement.dir = lang === Language.AR ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsBooting(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSwitchPersona = (type: PersonaType) => {
    setSelectedPersonaId(type);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.SPLASH:
        return (
          <div className="min-h-screen flex flex-col items-center justify-start bg-[#050505] text-white relative overflow-x-hidden" onMouseMove={handleMouseMove}>
            {/* Immersive Dark Background */}
            <div className="absolute inset-0 z-0 overflow-hidden">
               <img 
                 src="https://picsum.photos/seed/architecture-modern-glass/1920/1080?blur=4" 
                 alt="Dubai Customs HQ Concept" 
                 className="w-full h-full object-cover opacity-20 scale-110 grayscale"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/60 to-[#050505]"></div>
               
               {/* HUD Elements */}
               <div className="absolute inset-0 pointer-events-none opacity-30">
                  <div className="absolute top-10 left-10 w-40 h-40 border-t-2 border-l-2 border-[#C9A24D] rounded-tl-3xl"></div>
                  <div className="absolute top-10 right-10 w-40 h-40 border-t-2 border-r-2 border-[#C9A24D] rounded-tr-3xl"></div>
                  <div className="absolute bottom-10 left-10 w-40 h-40 border-b-2 border-l-2 border-[#C9A24D] rounded-bl-3xl"></div>
                  <div className="absolute bottom-10 right-10 w-40 h-40 border-b-2 border-r-2 border-[#C9A24D] rounded-br-3xl"></div>
                  
                  {/* Scanning Line */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#C9A24D]/30 to-transparent animate-scan"></div>
               </div>
               
               {/* Animated Light Rays */}
               <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C9A24D]/20 to-transparent animate-pulse"></div>
               <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#C9A24D]/20 to-transparent animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            <div className="w-full max-w-7xl flex flex-col items-center z-10 pt-12 pb-32 px-6">
              {/* Top Branding Bar */}
              <div className="w-full flex justify-between items-center mb-16 bg-white/5 backdrop-blur-2xl border border-white/10 px-8 py-4 rounded-full shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#C9A24D] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(201,162,77,0.4)]">
                    <AppLogo size={24} className="text-[#050505]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-black text-white tracking-widest uppercase">Dubai Customs</span>
                    <span className="text-[10px] font-bold text-[#C9A24D] tracking-[0.3em] uppercase">جمارك دبي</span>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="hidden md:flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">System Status</span>
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></div>
                        Operational
                      </span>
                    </div>
                  </div>
                  <div className="h-8 w-px bg-white/10"></div>
                  <button onClick={() => setLang(lang === Language.AR ? Language.EN : Language.AR)} className="text-[11px] font-black text-white hover:text-[#C9A24D] transition-colors uppercase tracking-widest bg-white/5 px-6 py-2 rounded-full border border-white/10">
                    {lang === Language.AR ? 'English' : 'العربية'}
                  </button>
                </div>
              </div>

              {/* Hero Section with Building Visual */}
              <div className="relative mb-24 transition-transform duration-1000 ease-out flex flex-col items-center" style={{ transform: `perspective(2000px) rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)` }}>
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#C9A24D] text-[#050505] px-12 py-4 rounded-full shadow-[0_0_40px_rgba(201,162,77,0.4)] z-50 whitespace-nowrap">
                   <div className="flex items-center gap-4">
                      <ShieldCheck size={20} />
                      <span className="text-[12px] font-black uppercase tracking-[0.4em]">{isEn ? "Dubai Unified Protection System" : "نظام حماية واقتصاد دبي الموحد"}</span>
                   </div>
                </div>
                
                <div className="relative group">
                  {/* Building Silhouette / Frame */}
                  <div className="absolute inset-0 bg-[#C9A24D]/10 rounded-full blur-[100px] -z-10 opacity-50"></div>
                  
                  <div className="w-80 h-80 md:w-[550px] md:h-[550px] bg-[#0A0A0A] rounded-full flex items-center justify-center shadow-[0_0_100px_rgba(0,0,0,0.8)] border-[2px] border-white/10 p-20 relative overflow-hidden">
                      {/* Background Building Image inside the frame */}
                      <div className="absolute inset-0 opacity-20 mix-blend-overlay">
                        <img 
                          src="https://picsum.photos/seed/dubai-skyline/800/800" 
                          alt="Dubai Skyline" 
                          className="w-full h-full object-cover grayscale"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      
                      <AppLogo size={450} className="text-[#C9A24D] filter drop-shadow-[0_0_30px_rgba(201,162,77,0.3)] transform group-hover:scale-110 transition-transform duration-1000 z-10" />
                      
                      {/* Floating HQ Badge with Image Upload */}
                      <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-[#050505] rounded-full flex flex-col items-center justify-center shadow-2xl border-[2px] border-white/10 animate-float z-20 overflow-hidden group cursor-pointer" onClick={() => document.getElementById('hq-image-upload')?.click()}>
                         {uploadedImage ? (
                           <img src={uploadedImage} alt="HQ" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                         ) : (
                           <>
                             <Upload size={50} className="text-[#C9A24D] mb-2 group-hover:scale-110 transition-transform" />
                             <span className="text-[9px] font-black text-white/60 uppercase tracking-[0.3em]">Upload Image</span>
                           </>
                         )}
                         <input type="file" id="hq-image-upload" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </div>
                  </div>
                </div>
              </div>

              <div className="text-center space-y-10 max-w-5xl mb-32 relative">
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-40 h-40 bg-[#C9A24D]/20 blur-[100px] -z-10"></div>
                <div className="inline-block px-8 py-3 bg-white/5 border border-white/10 text-[#C9A24D] rounded-full mb-6 shadow-xl backdrop-blur-md">
                  <span className="text-[11px] font-black uppercase tracking-[0.6em]">{isEn ? "Sovereign Intelligence" : "الذكاء السيادي الموحد"}</span>
                </div>
                <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8 drop-shadow-2xl">
                  {isEn ? APP_NAME_EN : APP_NAME} <span className="text-[#C9A24D]">.</span>
                </h1>
                <p className="text-2xl md:text-4xl text-white/50 font-medium max-w-4xl mx-auto leading-relaxed italic font-serif">
                   {t.aiSovereign}
                </p>
              </div>

              {/* Persona Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-6xl px-4 mb-40">
                 {[PersonaType.SAIF, PersonaType.SARA].map(pType => {
                   const p = PERSONAS[pType];
                   const isSaif = pType === PersonaType.SAIF;
                   return (
                     <div key={pType} className="group bg-[#0A0A0A] p-16 rounded-[4rem] shadow-2xl border border-white/5 hover:border-[#C9A24D]/30 flex flex-col items-center gap-14 transition-all duration-700 hover:-translate-y-6 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="relative z-10">
                          <div className="w-64 h-64 rounded-full overflow-hidden border-[4px] border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] bg-[#050505] flex items-center justify-center p-10 group-hover:scale-105 group-hover:border-[#C9A24D]/50 transition-all duration-700">
                             <PersonaAvatar type={pType} className="w-full h-full" imgClassName="w-full h-full object-contain" />
                          </div>
                          <div className={`absolute -bottom-6 -right-6 w-20 h-20 rounded-full flex items-center justify-center text-[#050505] shadow-[0_0_30px_rgba(201,162,77,0.4)] bg-[#C9A24D] transform group-hover:rotate-12 transition-transform`}>
                             {isSaif ? <Target size={36} /> : <Sparkles size={36} />}
                          </div>
                        </div>
                        <div className="text-center z-10">
                           <h3 className="text-6xl font-black text-white mb-4">{isEn ? p.name === 'سيف' ? 'Saif' : 'Sara' : p.name}</h3>
                           <p className="text-sm font-black text-[#C9A24D] uppercase tracking-[0.4em] mb-6">{isEn ? p.titleEn : p.title}</p>
                           
                           {/* Biometric Cue */}
                           <div className="flex items-center justify-center gap-3 py-3 px-6 bg-white/5 rounded-full border border-white/10 mb-8 backdrop-blur-md">
                             <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                             <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Identity Verified</span>
                           </div>
                        </div>
                        <button 
                          onClick={() => { setSelectedPersonaId(pType); setAppState(AppState.CHAT); }}
                          className={`w-full py-8 rounded-full font-black text-xl flex items-center justify-center gap-6 transition-all shadow-2xl active:scale-95 z-10 border border-white/10 bg-white/5 text-white hover:bg-[#C9A24D] hover:text-[#050505] hover:border-[#C9A24D]`}
                        >
                          <MessageSquare size={30} /> {isEn ? "Consult Now" : "دخول جلسة الاستشارة"}
                        </button>
                     </div>
                   );
                 })}
              </div>

              {/* Quick Access */}
              <div className="w-full max-w-7xl px-8">
                 <div className="flex items-center gap-8 mb-20">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/20"></div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-[0.3em]">{t.quickAccess}</h2>
                    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/20"></div>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-10">
                   {[
                     { state: AppState.DOCUMENT_ANALYSIS, label: isEn ? 'Audit' : 'التحليل المالي', icon: FileCheck },
                     { state: AppState.SHIPMENT_TRACKING, label: isEn ? 'Radar' : 'تتبع الشحنات', icon: Radar },
                     { state: AppState.KNOWLEDGE_BASE, label: isEn ? 'Consult' : 'مركز الاستشارات', icon: BookOpen },
                     { state: AppState.PASSENGER_PROCEDURES, label: isEn ? 'Travelers' : 'إجراءات الركاب', icon: Fingerprint },
                     { state: AppState.LEGISLATIVE_HUB, label: isEn ? 'Library' : 'المكتبة التشريعية', icon: Library },
                     { state: AppState.TARIFF, label: isEn ? 'Tariff' : 'التعريفة الجمركية', icon: Database },
                     { state: 'UNIFIED_LAW', label: isEn ? 'Law' : 'القانون الموحد', icon: Gavel },
                     { state: AppState.XRAY_SIMULATOR, label: isEn ? 'Training' : 'التدريب الافتراضي', icon: Brain }
                   ].map((item, idx) => (
                     <button key={idx} onClick={() => setAppState(item.state as any)} className="group bg-[#0A0A0A] p-10 rounded-[3rem] border border-white/5 hover:border-[#C9A24D]/50 hover:bg-white/5 transition-all flex flex-col items-center">
                        <div className={`w-20 h-20 bg-white/5 text-white/70 group-hover:bg-[#C9A24D] group-hover:text-[#050505] rounded-full flex items-center justify-center mb-6 transition-all duration-500 shadow-inner`}>
                          <item.icon size={36}/>
                        </div>
                        <span className="font-black text-[13px] uppercase tracking-widest text-white/70 text-center group-hover:text-white transition-colors">{item.label}</span>
                     </button>
                   ))}
                 </div>
              </div>
            </div>

            {/* Footer */}
            <div className="w-full bg-[#050505] py-32 px-12 flex flex-col items-center text-white border-t-[1px] border-white/10 relative overflow-hidden mt-40">
               <div className="absolute inset-0 opacity-5 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
               </div>
               <AppLogo size={180} className="mb-12 opacity-20 grayscale" />
               <div className="flex flex-col items-center gap-4 text-center z-10">
                  <h4 className="text-2xl font-black tracking-[0.5em] uppercase text-[#C9A24D]">Dubai Customs</h4>
                  <p className="text-sm font-bold text-white/30 max-w-md uppercase tracking-widest mb-8">{t.rightsReserved}</p>
                  
                  <div className="flex flex-wrap justify-center gap-4">
                    <button 
                      onClick={() => setAppState(AppState.CREATIVE_VISION)}
                      className="flex items-center gap-3 px-8 py-4 bg-white/5 hover:bg-[#C9A24D] hover:text-[#050505] rounded-full border border-white/10 transition-all group"
                    >
                      <Eye size={18} className="group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em]">{isEn ? "Creative Vision" : "الرؤية الإبداعية"}</span>
                    </button>

                    <button 
                      onClick={() => setAppState(AppState.DASHBOARD)}
                      className="flex items-center gap-3 px-8 py-4 bg-[#C9A24D] text-[#050505] hover:bg-white hover:text-[#050505] rounded-full border border-[#C9A24D] transition-all group shadow-[0_0_30px_rgba(201,162,77,0.3)]"
                    >
                      <LayoutDashboard size={18} className="group-hover:rotate-12 transition-transform" />
                      <span className="text-[10px] font-black uppercase tracking-[0.3em]">{isEn ? "Golden Dashboard" : "لوحة التحكم الذهبية"}</span>
                    </button>
                  </div>
               </div>
            </div>
          </div>
        );

      case AppState.CHAT: return <ChatInterface persona={selectedPersona} onNavigate={setAppState} onSwitchPersona={handleSwitchPersona} lang={lang} />;
      case AppState.DOCUMENT_ANALYSIS: return <DocumentAnalysisView lang={lang} />;
      case AppState.SHIPMENT_TRACKING: return <ShipmentTrackingView lang={lang} />;
      case AppState.LEGISLATIVE_HUB: return <LegislativeHubView lang={lang} />;
      case AppState.KNOWLEDGE_BASE: return <KnowledgeBaseView />;
      case 'UNIFIED_LAW': return <UnifiedCustomsLawView />;
      case AppState.TARIFF: return <TariffView />;
      case AppState.PASSENGER_PROCEDURES: return <PassengerProceduresView />;
      case AppState.XRAY_SIMULATOR: return <VirtualInspectionView />;
      case AppState.CREATIVE_VISION: return <CreativeVisionView onBack={() => setAppState(AppState.SPLASH)} lang={lang} />;
      case AppState.DASHBOARD: return <DashboardView onNavigate={(s) => setAppState(s)} lang={lang} />;
      default: return <div className="p-20 text-center text-4xl font-black text-[#0B2C3D]">Loading...</div>;
    }
  };

  if (isBooting) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden font-sans">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        
        {/* Ambient Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A24D]/10 blur-[120px] rounded-full animate-pulse"></div>
        
        <div className="relative z-10 flex flex-col items-center animate-fade-in">
          <div className="relative mb-12">
             <div className="absolute inset-0 bg-[#C9A24D] blur-[60px] opacity-20 rounded-full animate-pulse"></div>
             <AppLogo size={180} className="text-[#C9A24D] relative z-10 drop-shadow-[0_0_30px_rgba(201,162,77,0.6)]" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-[0.3em] uppercase mb-6 text-center drop-shadow-2xl">
            Dubai Customs
          </h1>
          <h2 className="text-2xl md:text-3xl font-bold text-[#C9A24D] tracking-[0.5em] uppercase text-center drop-shadow-lg">
            جمارك دبي
          </h2>
          
          <div className="mt-32 flex flex-col items-center w-72 md:w-96">
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
              <div className="absolute top-0 left-0 h-full bg-[#C9A24D] shadow-[0_0_20px_#C9A24D] animate-boot-load"></div>
            </div>
            <div className="mt-8 flex items-center gap-4">
               <Activity size={16} className="text-[#C9A24D] animate-pulse" />
               <p className="text-xs font-black text-white/50 uppercase tracking-[0.4em] animate-pulse">Initializing System...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {appState !== AppState.SPLASH && appState !== AppState.VOICE_CALL && (
        <Header onNavigate={setAppState} activeState={appState} notifications={notifications} markAsRead={() => {}} markAllAsRead={() => {}} lang={lang} onLanguageChange={setLang} />
      )}
      <main className={appState !== AppState.SPLASH && appState !== AppState.VOICE_CALL ? "pt-16" : ""}>
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
