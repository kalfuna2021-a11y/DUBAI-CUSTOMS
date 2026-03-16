
import React, { useState, useRef, useEffect } from 'react';
import { 
  ShieldCheck, MessageSquare, Gavel, 
  Bell, Building2, Zap, BookOpen,
  X, Clock, AlertTriangle, ChevronLeft,
  Library, Layers, Banknote, LogOut, Bug,
  PlaneTakeoff, BookOpenCheck, Activity,
  FileCheck, Radar, FileText, Fingerprint,
  Search, Sparkles, ArrowUpRight, Circle,
  Globe
} from 'lucide-react';
import { APP_NAME, APP_NAME_EN, TRANSLATIONS } from '../constants';
import { AppState, AppNotification, Language } from '../types';
import { AppLogo } from './AppLogo';
import { BugReportModal } from './BugReportModal';

interface HeaderProps {
  onNavigate: (state: AppState | 'GCC_GUIDE' | 'UNIFIED_LAW') => void;
  activeState: AppState | 'GCC_GUIDE' | 'UNIFIED_LAW';
  notifications: AppNotification[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onNavigate, 
  activeState, 
  notifications,
  markAsRead,
  markAllAsRead,
  lang,
  onLanguageChange
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showBugModal, setShowBugModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const unreadCount = notifications.filter(n => !n.isRead).length;
  const dropdownRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang];
  const isEn = lang === Language.EN;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { id: AppState.CHAT, label: isEn ? "Advisor" : "المساعد الذكي", icon: MessageSquare, accent: 'text-[#1FA4A9]' },
    { id: AppState.DOCUMENT_ANALYSIS, label: isEn ? "Audit" : "التحليل المالي", icon: FileCheck, accent: 'text-green-400' },
    { id: AppState.SHIPMENT_TRACKING, label: isEn ? "Radar" : "تتبع الشحنات", icon: Radar, accent: 'text-amber-400' },
    { id: AppState.PASSENGER_PROCEDURES, label: isEn ? "Travelers" : "إجراءات الركاب", icon: Fingerprint, accent: 'text-blue-400' }, // Added
    { id: AppState.LEGISLATIVE_HUB, label: isEn ? "Library" : "التشريعات", icon: Library, accent: 'text-orange-400' },
    { id: AppState.CUSTOMS_POLICIES, label: isEn ? "Policies" : "السياسات", icon: ShieldCheck, accent: 'text-purple-400' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[1000] h-20 bg-[#0B2C3D] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] border-b border-white/5 backdrop-blur-2xl">
        <div className="max-w-[1920px] mx-auto px-8 h-full flex items-center justify-between gap-6">
          
          <div className="flex items-center gap-6 shrink-0">
            <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onNavigate(AppState.SPLASH)}>
              <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center shadow-2xl overflow-hidden group-hover:scale-110 transition-all duration-500 border border-white/20">
                <AppLogo size={36} />
              </div>
              <div className="flex flex-col hidden lg:flex">
                <span className="text-2xl font-black tracking-widest text-white group-hover:text-[#C9A24D] transition-colors leading-none">
                  {lang === Language.AR ? APP_NAME : APP_NAME_EN}
                </span>
                <span className="text-[10px] font-bold text-[#C9A24D] tracking-[0.3em] uppercase mt-1 opacity-80">Dubai Customs</span>
              </div>
            </div>

            <div className="h-10 w-px bg-white/10 hidden sm:block"></div>

            <div className="relative w-48 md:w-64 lg:w-96 hidden md:block">
              <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input 
                type="text"
                placeholder={t.searchHint}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl pr-12 pl-6 py-2.5 text-[11px] font-bold text-white placeholder:text-white/30 outline-none transition-all focus:border-[#1FA4A9]/50 focus:bg-white/10"
              />
            </div>
          </div>

          <nav className="hidden xl:flex items-center gap-2 h-full">
            {navLinks.map((link) => {
              const isActive = activeState === link.id;
              return (
                <button 
                  key={link.id} 
                  onClick={() => onNavigate(link.id as any)} 
                  className={`flex items-center gap-3 px-5 py-2.5 rounded-2xl transition-all relative group h-12 ${isActive ? 'bg-[#1FA4A9] text-white shadow-[0_10px_20px_-5px_rgba(31,164,169,0.4)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                  <link.icon size={18} className={isActive ? 'animate-pulse' : link.accent} />
                  <span className="text-[13px] font-black uppercase tracking-widest">{link.label}</span>
                  {isActive && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#C9A24D] rounded-full"></div>}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button 
              onClick={() => onLanguageChange(lang === Language.AR ? Language.EN : Language.AR)}
              className="flex items-center gap-2 px-4 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#C9A24D] transition-all"
            >
              <Globe size={14} />
              {t.switchLanguage}
            </button>

            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-all ${showNotifications ? 'bg-[#1FA4A9] border-[#1FA4A9] text-white' : 'bg-white/5 border-white/10 text-gray-400'}`}
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A24D] text-[#0B2C3D] text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#0B2C3D]">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>
            
            <button 
              onClick={() => onNavigate(AppState.SPLASH)}
              className="flex items-center gap-2 bg-white/5 hover:bg-red-600/20 text-gray-400 hover:text-red-400 px-3 py-1.5 rounded-xl transition-all border border-white/5"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      <BugReportModal isOpen={showBugModal} onClose={() => setShowBugModal(false)} />
    </>
  );
};
