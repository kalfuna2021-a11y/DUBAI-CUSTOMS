
import React, { useState } from 'react';
import { 
  Globe, Plane, Ship, Warehouse, Terminal, 
  ChevronRight, ArrowLeft, Zap, ShieldCheck, 
  MapPin, Activity, Info, Sparkles, Box,
  Cpu, Radar, Crosshair, Navigation,
  Clock, X as XIcon, PlaneLanding, PlaneTakeoff, TowerControl
} from 'lucide-react';

interface Zone {
  id: string;
  name: string;
  description: string;
  icon: any;
  coordinates: { x: number, y: number };
  status: 'Operational' | 'Alert' | 'Training';
  color: string;
  stats: {
    suspicionRate: string;
    clearanceTime: string;
  };
}

export const VirtualWorldView: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'perspective'>('perspective');

  const zones: Zone[] = [
    { 
      id: 'dxb-t1', 
      name: 'مطار دبي الدولي (T1)', 
      description: 'منفذ الرحلات الدولية الرئيسية. يركز التدقيق هنا على أنظمة الكشف عن الممنوعات والتعاون مع شركات الطيران العالمية.', 
      icon: PlaneLanding, 
      coordinates: { x: 15, y: 35 }, 
      status: 'Operational',
      color: '#1FA4A9',
      stats: { suspicionRate: '3.1%', clearanceTime: '4.5m' }
    },
    { 
      id: 'dxb-t2', 
      name: 'مطار دبي الدولي (T2)', 
      description: 'مركز عمليات فلاي دبي والشحن الجوي الإقليمي. محاكاة إجراءات التفتيش السريع للمسافرين والبضائع.', 
      icon: PlaneTakeoff, 
      coordinates: { x: 45, y: 20 }, 
      status: 'Training',
      color: '#0B2C3D',
      stats: { suspicionRate: '2.8%', clearanceTime: '3.2m' }
    },
    { 
      id: 'dxb-t3', 
      name: 'مطار دبي الدولي (T3)', 
      description: 'أكبر محطة طيران في العالم. مركز عمليات "طيران الإمارات" للتدقيق على الأمتعة الذكية وتدفقات المسافرين الضخمة.', 
      icon: TowerControl, 
      coordinates: { x: 35, y: 60 }, 
      status: 'Operational',
      color: '#C9A24D',
      stats: { suspicionRate: '1.9%', clearanceTime: '3.8m' }
    },
    { 
      id: 'dwc', 
      name: 'مطار آل مكتوم (DWC)', 
      description: 'بوابة دبي المستقبلية واللوجستية. محاكاة العمليات الجمركية المتطورة في "دبي ورلد سنترال" لدعم التجارة العالمية.', 
      icon: Plane, 
      coordinates: { x: 80, y: 75 }, 
      status: 'Alert',
      color: '#A11A1B',
      stats: { suspicionRate: '4.2%', clearanceTime: '5.1m' }
    }
  ];

  return (
    <div className="h-[calc(100vh-64px)] bg-[#0B2C3D] overflow-hidden flex flex-col font-tajawal relative text-white">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(31,164,169,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(31,164,169,0.1)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Header HUD */}
      <div className="p-8 flex items-center justify-between z-30 relative bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-6">
           <div className="w-14 h-14 bg-[#1FA4A9]/20 rounded-2xl flex items-center justify-center border border-[#1FA4A9]/30 shadow-[0_0_20px_rgba(31,164,169,0.3)] animate-pulse">
              <Globe size={32} className="text-[#1FA4A9]" />
           </div>
           <div>
              <h2 className="text-3xl font-black tracking-tighter">الخريطة الجوية الافتراضية</h2>
              <p className="text-[10px] font-black text-[#C9A24D] uppercase tracking-[0.4em]">SAND AI AIRPORT METAVERSE</p>
           </div>
        </div>
        <div className="flex gap-4">
           <div className="bg-black/40 backdrop-blur-md px-6 py-2 rounded-2xl border border-white/5 flex items-center gap-4">
              <Activity size={18} className="text-green-500 animate-pulse" />
              <span className="text-xs font-black">AI_CORE_LINK: ACTIVE</span>
           </div>
           <button 
             onClick={() => setViewMode(viewMode === 'map' ? 'perspective' : 'map')}
             className="bg-[#1FA4A9] text-white px-8 py-3 rounded-2xl font-black text-xs shadow-xl active:scale-95 transition-all flex items-center gap-2"
           >
              <Navigation size={18} />
              {viewMode === 'map' ? 'عرض ثلاثي الأبعاد' : 'خريطة المنافذ'}
           </button>
        </div>
      </div>

      {/* Metaverse Environment */}
      <div className="flex-1 relative flex items-center justify-center perspective-1000">
        
        {/* 3D Animated Grid / Floor */}
        <div className={`absolute bottom-0 w-[200%] h-[100%] bg-gradient-to-t from-[#1FA4A9]/5 to-transparent transition-all duration-1000 origin-bottom ${viewMode === 'perspective' ? 'rotate-x-60 translate-y-32' : 'rotate-x-0'}`}>
           <div className="w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
        </div>

        {/* Zones / Buildings */}
        <div className={`relative w-full max-w-5xl h-full transition-all duration-1000 ${viewMode === 'perspective' ? 'scale-110' : 'scale-100'}`}>
          {zones.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(zone)}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-700 hover:scale-125 z-20 group"
              style={{ left: `${zone.coordinates.x}%`, top: `${zone.coordinates.y}%` }}
            >
              {/* Zone Marker HUD */}
              <div className="relative flex flex-col items-center">
                 {/* Selection Ring */}
                 <div className="absolute -inset-4 border-2 rounded-full border-dashed animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity" style={{ borderColor: zone.color }}></div>
                 
                 {/* Icon Base */}
                 <div className="w-16 h-16 bg-black/60 backdrop-blur-xl rounded-2xl flex items-center justify-center border-2 border-white/20 shadow-2xl relative overflow-hidden group-hover:border-[#C9A24D]">
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity" style={{ backgroundColor: zone.color }}></div>
                    <zone.icon size={32} style={{ color: zone.color }} />
                 </div>
                 
                 {/* Label */}
                 <div className="mt-4 bg-black/80 px-4 py-1.5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 shadow-2xl">
                    <span className="text-[10px] font-black uppercase whitespace-nowrap tracking-widest">{zone.name}</span>
                 </div>

                 {/* Status Indicator */}
                 <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-black shadow-lg ${zone.status === 'Operational' ? 'bg-green-500' : zone.status === 'Alert' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'}`}></div>
              </div>
            </button>
          ))}

          {/* Connection Lines (Simulated Neural Path linking airports) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <path d="M 15 35 Q 45 20 45 20" stroke="#1FA4A9" strokeWidth="1" fill="none" className="animate-dash" />
             <path d="M 45 20 Q 35 60 35 60" stroke="#C9A24D" strokeWidth="1" fill="none" className="animate-dash" />
             <path d="M 35 60 Q 80 75 80 75" stroke="#A11A1B" strokeWidth="1" fill="none" className="animate-dash" />
          </svg>
        </div>

        {/* Selected Zone Side Panel */}
        {selectedZone && (
          <div className="absolute left-8 top-1/2 -translate-y-1/2 w-96 bg-black/80 backdrop-blur-3xl rounded-[3.5rem] border-4 border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.5)] p-10 animate-fade-in z-50">
             <button onClick={() => setSelectedZone(null)} className="absolute top-8 left-8 text-gray-500 hover:text-white transition-colors">
                <XIcon size={24} />
             </button>
             
             <div className="flex items-center gap-6 mb-10">
                <div className="w-16 h-16 rounded-[1.5rem] flex items-center justify-center shadow-inner" style={{ backgroundColor: `${selectedZone.color}20`, color: selectedZone.color }}>
                   <selectedZone.icon size={36} />
                </div>
                <div>
                   <h3 className="text-2xl font-black">{selectedZone.name}</h3>
                   <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md ${selectedZone.status === 'Operational' ? 'bg-green-500/20 text-green-500' : selectedZone.status === 'Alert' ? 'bg-red-500/20 text-red-500' : 'bg-amber-500/20 text-amber-500'}`}>
                      {selectedZone.status}
                   </span>
                </div>
             </div>

             <p className="text-gray-400 font-bold leading-relaxed mb-10 italic">
               "{selectedZone.description}"
             </p>

             <div className="space-y-4 mb-10">
                <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                   <div className="flex items-center gap-3">
                      <Radar size={18} className="text-[#1FA4A9]" />
                      <span className="text-[10px] font-black uppercase tracking-widest">معدل الاشتباه</span>
                   </div>
                   <span className="text-lg font-black">{selectedZone.stats.suspicionRate}</span>
                </div>
                <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                   <div className="flex items-center gap-3">
                      <Clock size={18} className="text-[#C9A24D]" />
                      <span className="text-[10px] font-black uppercase tracking-widest">زمن التخليص الميداني</span>
                   </div>
                   <span className="text-lg font-black">{selectedZone.stats.clearanceTime}</span>
                </div>
             </div>

             <button className="w-full bg-[#1FA4A9] text-white py-6 rounded-2xl font-black text-xl shadow-2xl flex items-center justify-center gap-4 hover:scale-105 active:scale-95 transition-all">
                <Sparkles size={24} />
                محاكاة تفتيش المنفذ
             </button>
          </div>
        )}
      </div>

      {/* Footer System HUD */}
      <div className="p-8 bg-black/40 backdrop-blur-xl border-t border-white/5 flex items-center justify-between z-40">
         <div className="flex gap-12">
            <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Active Airport Hubs</span>
               <div className="flex -space-x-3 rtl:space-x-reverse">
                  {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0B2C3D] bg-gray-700 flex items-center justify-center text-[10px] font-black">{i}</div>)}
                  <div className="w-8 h-8 rounded-full border-2 border-[#0B2C3D] bg-[#1FA4A9] flex items-center justify-center text-[10px] font-black">+4</div>
               </div>
            </div>
            <div className="flex flex-col gap-1">
               <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Digital Traffic Entropy</span>
               <div className="flex gap-1 items-end h-8">
                  {[20, 60, 40, 80, 50, 95, 30].map((h, i) => <div key={i} className="w-1 bg-[#1FA4A9]" style={{ height: `${h}%` }}></div>)}
               </div>
            </div>
         </div>

         <div className="text-right">
            <p className="text-[9px] font-black text-blue-100/40 uppercase tracking-[0.3em]">Sector AIR - Secure Portal</p>
            <p className="text-xs font-bold text-gray-500">تم التشفير باستخدام بروتوكول SAND_AIRPORTS_V2</p>
         </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .rotate-x-60 { transform: rotateX(60deg); }
        .animate-spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-dash {
          stroke-dasharray: 10;
          animation: dash 30s linear infinite;
        }
        @keyframes dash {
          to { stroke-dashoffset: -100; }
        }
      `}</style>
    </div>
  );
};
