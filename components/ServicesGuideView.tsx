
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutGrid, Clock, CreditCard, FileText, Search, ChevronLeft, Info, 
  ExternalLink, Briefcase, Building2, Layers, CheckCircle2, 
  MapPin, UserPlus, RefreshCw, FileCheck, Banknote, Award, 
  Truck, Activity, Scale, Globe, MessageSquare, Sparkles, Zap,
  X, MousePointer2, ShieldCheck, FileSearch, ArrowUpRight, Undo2,
  UserCog, ArrowLeftRight, ReceiptText, BarChart3, Gavel, ShieldAlert,
  ArrowDownRight, Calendar, ClipboardCheck, Binary, Type, AlignLeft,
  Users, Landmark, Handshake, Shield, UserMinus, FilePlus, FileX,
  Settings2, Wallet, Trash2, IdCard, UserCheck, Key, ShieldPlus,
  Plane, Ship, Box, Package, Database, FileDigit, Landmark as Bank,
  Contact, History, ClipboardList, PenTool, SearchCode, ChevronDown,
  Car, Gem, Coins, LogOut, ScanLine, Smartphone, PlaneTakeoff, 
  PlaneLanding, Anchor, Calculator, Shield as ShieldIcon,
  Ticket,
  Stethoscope,
  BadgeAlert,
  FileWarning,
  BadgeCheck
} from 'lucide-react';
import { SERVICES_DATA } from '../constants';
import { ServiceDetail } from '../types';

const ICON_COMPONENTS: Record<string, any> = {
  UserPlus, 
  RefreshCw, 
  UserCog,
  FileText,
  ArrowUpRight,
  Undo2,
  Banknote,
  ArrowLeftRight,
  ReceiptText,
  Award,
  BarChart3,
  Globe,
  Gavel,
  ShieldAlert,
  MessageSquare,
  ArrowDownRight,
  Calendar, 
  MapPin, 
  Briefcase, 
  ShieldCheck,
  ClipboardCheck,
  FileCheck,
  Activity,
  Building2,
  Truck,
  Users,
  Landmark,
  Handshake,
  Shield,
  UserMinus,
  FilePlus,
  FileX,
  CreditCard,
  Wallet,
  Trash2,
  IdCard,
  UserCheck,
  Key,
  ShieldPlus,
  Plane,
  Ship,
  Box,
  Package,
  Database,
  FileDigit,
  LandmarkIcon: Bank,
  Contact,
  History,
  ClipboardList,
  PenTool,
  SearchCode,
  Car,
  Gem,
  Coins,
  LogOut,
  ScanLine,
  Smartphone,
  Anchor,
  Calculator,
  PlaneLanding,
  PlaneTakeoff
};

const CATEGORY_ICONS: Record<string, any> = {
  'خدمات الأفراد': Users,
  'خدمات الشركات': Building2,
  'التخليص الجمركي': Truck
};

type SearchScope = 'all' | 'id' | 'name' | 'description' | 'documents';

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
          <mark key={i} className="bg-[#C9A24D]/40 text-[#0B2C3D] font-black rounded-sm px-0.5 border-b border-[#C9A24D]">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
};

export const ServicesGuideView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchScope, setSearchScope] = useState<SearchScope>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>(Object.keys(SERVICES_DATA)[0]);
  const [activeService, setActiveService] = useState<ServiceDetail | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('recent_service_searches');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  const categories = Object.keys(SERVICES_DATA);

  const normalizeText = (text: string) => {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652]/g, '')
      .trim();
  };

  const getServiceIcon = (service: ServiceDetail, size: number = 20) => {
    if (service.icon && ICON_COMPONENTS[service.icon]) {
      const IconComponent = ICON_COMPONENTS[service.icon];
      return <IconComponent size={size} />;
    }

    const content = normalizeText(`${service.name} ${service.description} ${service.functionAr || ''}`);
    
    if (content.includes('بطاقة') || content.includes('هوية') || content.includes('مندوب')) return <IdCard size={size} />;
    if (content.includes('تجديد') || content.includes('تحديث') || content.includes('تعديل')) return <RefreshCw size={size} />;
    if (content.includes('إلغاء') || content.includes('شطب') || content.includes('حذف') || content.includes('إغلاق')) return <FileX size={size} />;
    if (content.includes('تأمين') || content.includes('ضمان')) return <ShieldIcon size={size} />;
    if (content.includes('دفع') || content.includes('رسوم') || content.includes('مالي') || content.includes('تحصيل')) return <Banknote size={size} />;
    if (content.includes('تسجيل') || content.includes('فتح ملف') || content.includes('تأسيس')) return <FilePlus size={size} />;
    if (content.includes('بيان') || content.includes('تخليص') || content.includes('جمركي')) return <FileCheck size={size} />;
    if (content.includes('استرداد') || content.includes('استرجاع')) return <Undo2 size={size} />;
    if (content.includes('تفتيش') || content.includes('معاينة') || content.includes('فحص')) return <ScanLine size={size} />;
    if (content.includes('شركة') || content.includes('مؤسسة') || content.includes('تجاري')) return <Building2 size={size} />;
    if (content.includes('سيارة') || content.includes('مركبة')) return <Car size={size} />;
    if (content.includes('ذهب') || content.includes('معدن')) return <Gem size={size} />;
    if (content.includes('مخالفة') || content.includes('غرامة')) return <BadgeAlert size={size} />;
    
    const catIcon = CATEGORY_ICONS[(service as any).category || selectedCategory] || Briefcase;
    return React.createElement(catIcon, { size });
  };

  const allServices = useMemo(() => {
    return Object.entries(SERVICES_DATA).flatMap(([category, services]) => 
      services.map(s => ({ ...s, category }))
    );
  }, []);

  const globalSearchResults = useMemo(() => {
    const rawSearch = searchTerm.trim().toLowerCase();
    if (!rawSearch) return null;
    
    const searchTokens = rawSearch.split(/\s+/).filter(t => t.length > 0);
    const normalizedTokens = searchTokens.map(t => normalizeText(t));
    const strictSearchTerm = rawSearch.replace(/[\s\.\-\/]/g, '');

    return allServices
      .map(s => {
        const idTarget = s.id.toLowerCase();
        const idStrict = idTarget.replace(/[\s\.\-\/]/g, '');
        const nameTarget = normalizeText(s.name);
        const descTarget = normalizeText(s.description);
        const functionTarget = normalizeText(s.functionAr || '');
        const docsTarget = s.documents.map(d => normalizeText(d)).join(' ');

        let score = 0;
        
        const checkMatch = (token: string) => {
          const matchesId = idTarget.includes(token);
          const matchesName = nameTarget.includes(token);
          const matchesDescription = descTarget.includes(token) || functionTarget.includes(token);
          const matchesDocs = docsTarget.includes(token);

          if (searchScope === 'id') return matchesId;
          if (searchScope === 'name') return matchesName;
          if (searchScope === 'description') return matchesDescription;
          if (searchScope === 'documents') return matchesDocs;
          
          return matchesId || matchesName || matchesDescription || matchesDocs;
        };

        const allTokensMatched = normalizedTokens.every(token => checkMatch(token));

        if (allTokensMatched) {
          // Calculation of Relevance Score
          if (idStrict === strictSearchTerm) score += 2000;
          else if (idStrict.startsWith(strictSearchTerm)) score += 1500;
          else if (idTarget.includes(rawSearch)) score += 1000;

          if (nameTarget.includes(normalizeText(rawSearch))) score += 800;
          if (descTarget.includes(normalizeText(rawSearch))) score += 400;
          
          return { ...s, relevanceScore: score };
        }
        
        return null;
      })
      .filter((s): s is (ServiceDetail & { category: string; relevanceScore: number }) => s !== null)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);
  }, [searchTerm, searchScope, allServices]);

  const displayServices = (globalSearchResults !== null ? globalSearchResults : (SERVICES_DATA[selectedCategory] || [])) as ServiceDetail[];

  const handleSearchSubmit = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const updated = [clean, ...recentSearches.filter(s => s !== clean)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recent_service_searches', JSON.stringify(updated));
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setSearchScope('all');
  };

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden animate-fade-in font-tajawal">
      {/* Sidebar - Official Navy */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-sm z-20">
        <div className="p-8 border-b border-gray-100 bg-[#0B2C3D] text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1FA4A9] rounded-xl flex items-center justify-center text-white shadow-lg"><Layers size={22} /></div>
            <div>
              <h2 className="text-xl font-black">دليل الخدمات</h2>
              <p className="text-[8px] font-black text-[#C9A24D] uppercase tracking-widest opacity-60">Customs Service Portal</p>
            </div>
          </div>
          <div className="relative mb-4">
            <Search size={16} className={`absolute right-4 top-1/2 -translate-y-1/2 transition-colors ${searchTerm ? 'text-[#1FA4A9]' : 'text-white/40'}`} />
            <input 
              type="text" 
              placeholder="ابحث بالرمز، الاسم، أو الـوصف..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchSubmit(searchTerm)}
              className="w-full bg-white/10 border-none rounded-xl pr-12 pl-10 py-4 text-xs focus:ring-2 focus:ring-[#1FA4A9] outline-none font-bold text-white placeholder:text-white/30 transition-all" 
            />
            {searchTerm && (
              <button 
                onClick={handleClearSearch}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="flex bg-black/20 p-1 rounded-xl overflow-x-auto no-scrollbar">
             {[
               { id: 'all', label: 'الكل', icon: Sparkles },
               { id: 'id', label: 'رمز الخـدمة', icon: Binary },
               { id: 'name', label: 'الاسـم', icon: Type },
               { id: 'description', label: 'الـوصف', icon: AlignLeft }
             ].map(scope => (
               <button 
                 key={scope.id}
                 onClick={() => setSearchScope(scope.id as SearchScope)}
                 className={`flex-1 min-w-[55px] py-2 rounded-lg text-[8px] font-black transition-all flex flex-col items-center gap-1 ${searchScope === scope.id ? 'bg-[#1FA4A9] text-white shadow-md' : 'text-white/40 hover:text-white'}`}
               >
                 <scope.icon size={12} />
                 {scope.label}
               </button>
             ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-4">
          {!searchTerm && categories.map((cat) => {
            const CategoryIcon = CATEGORY_ICONS[cat] || Briefcase;
            const isCatActive = selectedCategory === cat;
            return (
              <div key={cat} className="space-y-1">
                <button 
                  onClick={() => { setSelectedCategory(cat); setActiveService(null); }} 
                  className={`w-full text-right p-4 rounded-2xl transition-all flex items-center justify-between group ${isCatActive ? 'bg-[#1FA4A9] text-white shadow-lg' : 'hover:bg-gray-50 text-gray-500 font-bold'}`}
                >
                  <div className="flex items-center gap-3">
                    <CategoryIcon size={18} className={`${isCatActive ? 'text-[#C9A24D]' : 'text-gray-300'} group-hover:scale-110 transition-transform`} />
                    <span className="text-sm">{cat}</span>
                  </div>
                  <ChevronDown size={14} className={`transition-transform duration-300 ${isCatActive ? 'rotate-180' : 'opacity-30'}`} />
                </button>
                
                {isCatActive && (
                  <div className="mr-4 pr-3 border-r-2 border-[#1FA4A9]/20 space-y-1 pt-1 animate-fade-in">
                    {SERVICES_DATA[cat].map(s => (
                      <button 
                        key={s.id}
                        onClick={() => setActiveService(s)}
                        className={`w-full text-right py-2.5 px-3 rounded-xl text-[10px] font-bold transition-all flex items-center gap-2 group/item ${activeService?.id === s.id ? 'text-[#1FA4A9] bg-[#1FA4A9]/5' : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'}`}
                      >
                        <div className={`shrink-0 ${activeService?.id === s.id ? 'text-[#C9A24D]' : 'text-gray-300 group-hover/item:text-[#1FA4A9]'}`}>
                          {getServiceIcon(s, 16)}
                        </div>
                        <span className="truncate">{s.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scroll p-8 md:p-12 bg-[#F8FAFB]">
        <div className="max-w-5xl mx-auto">
          {activeService ? (
            <div className="animate-fade-in">
              <button onClick={() => setActiveService(null)} className="flex items-center gap-2 text-[#0B2C3D] font-black mb-10 hover:text-[#1FA4A9] transition-colors group">
                <ChevronLeft className="rotate-180" size={20} />
                العودة للدليل
              </button>
              
              <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
                <div className="bg-[#0B2C3D] p-12 text-white relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                  <div className="relative z-10">
                    <span className="bg-[#C9A24D] text-[#0B2C3D] px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg mb-8 inline-block border border-white/10">{activeService.id}</span>
                    <div className="flex items-center gap-8">
                      <div className="w-24 h-24 bg-white/10 rounded-3xl flex items-center justify-center text-[#C9A24D] border-4 border-white/20 shadow-2xl backdrop-blur-md">
                        {getServiceIcon(activeService, 48)}
                      </div>
                      <h1 className="text-5xl font-black tracking-tight">{activeService.name}</h1>
                    </div>
                  </div>
                </div>
                
                <div className="p-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="flex items-center gap-6 p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm hover:bg-white transition-all">
                      <div className="w-16 h-16 bg-white text-[#1FA4A9] rounded-2xl flex items-center justify-center shadow-md border border-gray-100"><CreditCard size={32} /></div>
                      <div><h3 className="text-gray-400 text-[10px] font-black uppercase mb-1">رسوم الخدمة</h3><p className="text-3xl font-black text-[#0B2C3D]">{activeService.fee}</p></div>
                    </div>
                    <div className="flex items-center gap-6 p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 shadow-sm hover:bg-white transition-all">
                      <div className="w-16 h-16 bg-white text-[#1FA4A9] rounded-2xl flex items-center justify-center shadow-md border border-gray-100"><Clock size={32} /></div>
                      <div><h3 className="text-gray-400 text-[10px] font-black uppercase mb-1">وقت الإنجاز</h3><p className="text-3xl font-black text-[#0B2C3D]">{activeService.duration}</p></div>
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-12">
                    <section>
                      <h3 className="text-2xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4">
                        <FileSearch size={24} className="text-[#1FA4A9]" />
                        الوثائق والمستندات
                      </h3>
                      <div className="space-y-4">
                        {activeService.documents.map((doc, idx) => (
                          <div key={idx} className="flex items-start gap-5 p-6 bg-white rounded-2xl border border-gray-100 font-bold text-md text-gray-700 shadow-sm hover:border-[#1FA4A9]/30 transition-all">
                             <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={20} />
                             <span>{doc}</span>
                          </div>
                        ))}
                      </div>
                    </section>

                    <section className="space-y-8">
                      <div>
                        <h3 className="text-2xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4">
                          <MapPin size={24} className="text-[#C9A24D]" />
                          قنوات تقديم الخدمة
                        </h3>
                        <div className="flex flex-wrap gap-4">
                          {activeService.channels.map((ch, idx) => (
                            <span key={idx} className="px-8 py-4 bg-[#F2F4F6] text-[#0B2C3D] rounded-3xl text-sm font-black border border-gray-200 shadow-sm">{ch}</span>
                          ))}
                        </div>
                      </div>

                      <div className="p-8 bg-[#0B2C3D] rounded-[3rem] text-white shadow-xl relative overflow-hidden group/advice">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#1FA4A9] opacity-10 rounded-full blur-2xl -mr-16 -mt-16 group/advice:scale-150 transition-transform"></div>
                        <h4 className="text-xs font-black text-[#C9A24D] uppercase tracking-widest mb-4 flex items-center gap-3"><Zap size={18} className="animate-pulse" /> التوجيه الإجرائي</h4>
                        <p className="text-md font-bold text-blue-100/70 leading-relaxed italic">
                          "تأكد من مطابقة الوثائق المرفوعة في {activeService.channels[0]} مع المعايير الفنية لضمان سرعة إنجاز المعاملة."
                        </p>
                      </div>
                    </section>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in">
              <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <h2 className="text-6xl font-black text-[#0B2C3D] mb-2 tracking-tighter">{searchTerm ? 'نتائج البحث' : selectedCategory}</h2>
                  <p className="text-gray-500 font-bold text-xl opacity-70">
                    {searchTerm ? `تم العثور على ${displayServices.length} خدمة مرتبة حسب المطابقة` : 'استعرض كافة الخدمات المتاحة وإجراءاتها الرسمية المعتمدة.'}
                  </p>
                </div>
                {searchTerm && (
                  <button onClick={handleClearSearch} className="flex items-center gap-2 bg-white text-[#A11A1B] px-6 py-3 rounded-2xl font-black text-xs shadow-sm border border-gray-100 hover:bg-red-50 transition-all">
                    <X size={16} /> مسح نتائج البحث
                  </button>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {displayServices.map((service: any) => (
                  <button 
                    key={service.id} 
                    onClick={() => { setActiveService(service); handleSearchSubmit(searchTerm); }} 
                    className="bg-white p-10 rounded-[3.5rem] border-2 border-transparent hover:border-[#1FA4A9] text-right shadow-sm hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col items-start h-full"
                  >
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[#1FA4A9]/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-700"></div>
                    
                    <div className="flex items-center justify-between w-full mb-10 relative z-10">
                       <div className="w-16 h-16 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white transition-all shadow-inner">
                          {getServiceIcon(service, 32)}
                       </div>
                       <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-4 py-1.5 rounded-xl border border-gray-100 group-hover:bg-[#1FA4A9]/10 group-hover:text-[#1FA4A9] transition-all">
                         <HighlightMatch text={service.id} term={searchTerm} />
                       </span>
                    </div>

                    <h3 className="text-3xl font-black text-[#0B2C3D] mb-4 group-hover:text-[#1FA4A9] transition-colors leading-tight relative z-10 flex items-center gap-5">
                       <div className="shrink-0 text-[#C9A24D] group-hover:text-[#1FA4A9] transition-colors">
                          {getServiceIcon(service, 28)}
                       </div>
                       <HighlightMatch text={service.name} term={searchTerm} />
                    </h3>

                    <p className="text-lg text-gray-400 font-bold line-clamp-2 mb-8 leading-relaxed italic flex-1 text-right relative z-10">
                      <HighlightMatch text={service.description} term={searchTerm} />
                    </p>

                    <div className="flex items-center gap-6 pt-8 border-t border-gray-100 mt-auto w-full relative z-10">
                      <div className="flex items-center gap-2 text-[10px] font-black text-gray-500"><Clock size={16} className="text-[#1FA4A9]" />{service.duration}</div>
                      <div className="flex items-center gap-2 text-[10px] font-black text-gray-500"><CreditCard size={16} className="text-[#C9A24D]" />{service.fee}</div>
                    </div>
                  </button>
                ))}
              </div>

              {displayServices.length === 0 && (
                <div className="bg-white p-32 rounded-[5rem] text-center border-4 border-dashed border-gray-100 flex flex-col items-center group hover:border-[#1FA4A9]/30 transition-all">
                   <div className="relative mb-12">
                      <ShieldAlert size={120} className="text-gray-100 relative z-10 group-hover:scale-110 group-hover:text-red-100 transition-all duration-700" />
                   </div>
                   <h3 className="text-4xl font-black text-[#0B2C3D]/20 mb-4 uppercase tracking-tighter">لم نجد أي خدمة مطابقة لـ "{searchTerm}"</h3>
                   <button onClick={handleClearSearch} className="bg-[#0B2C3D] text-[#C9A24D] px-14 py-6 rounded-[2rem] font-black text-lg shadow-2xl hover:scale-105 active:scale-95 transition-all border-b-8 border-[#A68339]">عرض كافة الخدمات</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
