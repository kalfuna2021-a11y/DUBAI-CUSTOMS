import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Shield, Timer, AlertTriangle, ChevronRight, CheckCircle2, 
  Search, FileText, Gavel, Users, Info, HelpCircle, 
  MapPin, Clock, ArrowLeftRight, ClipboardList, Gauge, Target, Zap, ShieldCheck, TrendingUp,
  User, Hash, Radar, AlertCircle, X, ArrowRight, UserCircle2,
  LayoutGrid, Activity, UserCheck, RefreshCw, Star, FileSearch
} from 'lucide-react';
import { PASSENGER_OPS_DATA, COLORS } from '../constants';

export const PassengerOpsView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'live_cases' | 'procedures' | 'kpis' | 'roles' | 'risks'>('live_cases');
  const [searchTerm, setSearchTerm] = useState('');
  const [caseSearchTerm, setCaseSearchTerm] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredCases = useMemo(() => {
    return PASSENGER_OPS_DATA.liveCases.filter(c => 
      c.name.includes(caseSearchTerm) || 
      c.id.toLowerCase().includes(caseSearchTerm.toLowerCase()) ||
      c.status.includes(caseSearchTerm)
    );
  }, [caseSearchTerm]);

  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Target': return <Target size={24} />;
      case 'Zap': return <Zap size={24} />;
      case 'ShieldCheck': return <ShieldCheck size={24} />;
      case 'Clock': return <Clock size={24} />;
      case 'Users': return <Users size={24} />;
      case 'Star': return <Star size={24} />;
      default: return <Gauge size={24} />;
    }
  };

  const getStatusBadgeColor = (status: string) => {
    if (status === 'اشتباه عالي') return 'bg-red-100 text-red-700 border-red-200';
    if (status.includes('تم') || status.includes('مكتمل')) return 'bg-green-100 text-green-700 border-green-200';
    if (status.includes('تفتيش') || status.includes('معاينة')) return 'bg-amber-100 text-amber-700 border-amber-200';
    return 'bg-blue-100 text-blue-700 border-blue-200';
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen">
      {/* Page Header */}
      <div className="mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#0B2C3D] rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[#1FA4A9] opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <Shield size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-black text-[#0B2C3D]">العمليات الميدانية للركاب</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] font-black bg-[#1FA4A9] text-white px-2 py-0.5 rounded-md uppercase tracking-wider shadow-sm">OPS_INTEL_PROTOCOL</span>
                <p className="text-gray-500 font-bold text-sm">{PASSENGER_OPS_DATA.version}</p>
              </div>
            </div>
          </div>
          
          <nav className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 overflow-x-auto no-scrollbar">
            {[
              { id: 'live_cases', label: 'الحالات النشطة', icon: Radar },
              { id: 'procedures', label: 'بروتوكولات التفتيش', icon: ClipboardList },
              { id: 'kpis', label: 'لوحة الأداء (KPIs)', icon: TrendingUp },
              { id: 'roles', label: 'الهيكل الوظيفي', icon: Users },
              { id: 'risks', label: 'إدارة المخاطر', icon: AlertTriangle }
            ].map((tab) => (
              <button 
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'bg-[#1FA4A9] text-white shadow-lg' 
                    : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'
                }`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {activeTab === 'live_cases' && (
        <div className="space-y-8 animate-fade-in">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100" ref={searchRef}>
             <div className="flex flex-col md:flex-row items-center gap-6 relative">
                <div className="relative flex-1 w-full">
                  <Search className={`absolute right-6 top-1/2 -translate-y-1/2 transition-colors ${isSearchFocused ? 'text-[#1FA4A9] scale-110' : 'text-gray-300'}`} size={24} />
                  <input 
                    type="text"
                    placeholder="ابحث عن مسافر بالاسم، الـ ID، أو الحالة..."
                    value={caseSearchTerm}
                    onFocus={() => setIsSearchFocused(true)}
                    onChange={(e) => setCaseSearchTerm(e.target.value)}
                    className="w-full pr-16 pl-14 py-6 rounded-[2rem] bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white outline-none font-black text-[#0B2C3D] shadow-inner transition-all text-xl placeholder:text-gray-300"
                  />
                </div>
                <div className="flex items-center gap-4 bg-[#0B2C3D] text-white px-10 py-6 rounded-[2rem] shadow-2xl shrink-0 border-b-4 border-[#C9A24D]">
                   <Radar size={24} className="text-[#C9A24D] animate-pulse" />
                   <div className="text-right">
                      <p className="text-[9px] font-black text-blue-100/40 uppercase tracking-[0.2em]">Live Monitoring</p>
                      <p className="text-sm font-black tracking-widest">{filteredCases.length} حالة نشطة</p>
                   </div>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((c) => (
              <div key={c.id} className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col hover:border-[#1FA4A9]/30">
                <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                <div className="flex items-center justify-between mb-8">
                   <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#0B2C3D] shadow-inner group-hover:bg-[#0B2C3D] group-hover:text-white transition-all">
                         <User size={28} />
                      </div>
                      <div>
                         <h3 className="font-black text-[#0B2C3D] text-xl group-hover:text-[#1FA4A9] transition-colors">{c.name}</h3>
                         <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1.5 mt-1">
                            <Hash size={12} className="text-[#1FA4A9]" /> {c.id}
                         </span>
                      </div>
                   </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-8">
                   <div className={`p-5 rounded-2xl border transition-all ${getStatusBadgeColor(c.status)}`}>
                      <p className="text-[9px] font-black opacity-60 uppercase mb-2 flex items-center gap-2"><Activity size={10} /> الحالة</p>
                      <p className="text-sm font-black">{c.status}</p>
                   </div>
                   <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 group-hover:bg-white transition-all">
                      <p className="text-[9px] font-black text-gray-400 uppercase mb-2 flex items-center gap-2"><MapPin size={10} /> الموقع</p>
                      <p className="text-sm font-black text-[#0B2C3D]">{c.gate}</p>
                   </div>
                </div>
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                   <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-xl">
                      <Clock size={14} className="text-gray-400" />
                      <span className="text-[10px] font-black text-gray-500">{c.time}</span>
                   </div>
                   <p className="text-[10px] font-black text-[#0B2C3D]">المفتش: {c.inspector}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'kpis' && (
        <div className="space-y-12 animate-fade-in">
          {/* Employee Individual Dashboard */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#1FA4A9]/10 rounded-2xl flex items-center justify-center text-[#1FA4A9]">
                <TrendingUp size={28} />
              </div>
              <h2 className="text-2xl font-black text-[#0B2C3D]">لوحة أداء المفتش الفردي</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {PASSENGER_OPS_DATA.employeeKPIs.map((kpi) => {
                const isSpeedMetric = kpi.id.startsWith('spd');
                const performanceRatio = isSpeedMetric 
                  ? Math.min((kpi.target / kpi.actual) * 100, 100) 
                  : Math.min((kpi.actual / kpi.target) * 100, 100);
                
                const isWarning = isSpeedMetric ? kpi.actual > kpi.target : kpi.actual < kpi.target * 0.9;
                
                return (
                  <div key={kpi.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 group relative overflow-hidden transition-all hover:scale-[1.02] border-b-8" style={{ borderBottomColor: kpi.color }}>
                    <div className="absolute top-0 right-0 w-24 h-24 opacity-5 -mr-12 -mt-12 rounded-full" style={{ backgroundColor: kpi.color }}></div>
                    
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg" style={{ backgroundColor: kpi.color, color: 'white' }}>
                        {getIcon(kpi.icon)}
                      </div>
                      {isWarning && (
                        <div className="bg-red-50 text-red-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <AlertTriangle size={12} />
                          <span className="text-[8px] font-black uppercase">تحسين مطلوب</span>
                        </div>
                      )}
                    </div>

                    <h4 className="text-xs font-black text-gray-400 mb-4 uppercase tracking-widest">{kpi.label}</h4>
                    
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-black text-[#0B2C3D]">{kpi.actual}{kpi.unit}</span>
                      <span className="text-[10px] font-bold text-gray-400">/ المستهدف {kpi.target}{kpi.unit}</span>
                    </div>

                    <div className="space-y-2">
                       <div className="flex justify-between text-[9px] font-black uppercase text-gray-400">
                          <span>مستوى الإنجاز</span>
                          <span style={{ color: isWarning ? '#EF4444' : kpi.color }}>{Math.round(performanceRatio)}%</span>
                       </div>
                       <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full transition-all duration-1000"
                            style={{ 
                              width: `${performanceRatio}%`,
                              backgroundColor: isWarning ? '#EF4444' : kpi.color 
                            }}
                          ></div>
                       </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Terminal Operational Targets */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D]">
                <Gauge size={28} />
              </div>
              <h2 className="text-2xl font-black text-[#0B2C3D]">مستهدفات المحطة التشغيلية</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PASSENGER_OPS_DATA.kpis.map((kpi, i) => (
                <div key={i} className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group relative overflow-hidden hover:border-[#1FA4A9] transition-all">
                  <div className="w-16 h-16 bg-[#F8FAFC] rounded-2xl flex items-center justify-center mb-6 text-[#1FA4A9] shadow-inner group-hover:bg-[#1FA4A9] group-hover:text-white transition-all">
                    <Timer size={32} />
                  </div>
                  <h3 className="text-xs font-black text-gray-400 mb-3 uppercase tracking-widest">{kpi.label}</h3>
                  <div className="text-5xl font-black text-[#0B2C3D] mb-4 tracking-tighter">{kpi.target}</div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-[#1FA4A9] bg-[#1FA4A9]/5 px-3 py-1 rounded-full border border-[#1FA4A9]/10">
                    <MapPin size={12} />
                    {kpi.building}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'procedures' && (
        <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
            {PASSENGER_OPS_DATA.processes.map((proc: any, i: number) => (
              <div key={i} className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-xl transition-all">
                <div className="p-8 border-b border-gray-50 bg-gradient-to-l from-gray-50 to-white flex justify-between items-center">
                  <h3 className="text-2xl font-black text-[#0B2C3D] leading-tight">{proc.title}</h3>
                  <span className="text-[9px] font-black text-[#1FA4A9] uppercase bg-[#1FA4A9]/10 px-3 py-1 rounded-lg">ID: {proc.id}</span>
                </div>
                <div className="p-8 space-y-4">
                  {proc.steps.map((step: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="w-6 h-6 bg-blue-50 text-[#0B2C3D] rounded-full flex items-center justify-center text-[10px] font-black shrink-0 mt-0.5 border border-blue-100">{idx + 1}</div>
                      <p className="text-sm text-gray-600 font-bold leading-relaxed">{step}</p>
                    </div>
                  ))}
                  <div className="mt-6 p-4 bg-gray-50 rounded-2xl border border-gray-100 italic text-xs text-gray-500">"{proc.details}"</div>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};
