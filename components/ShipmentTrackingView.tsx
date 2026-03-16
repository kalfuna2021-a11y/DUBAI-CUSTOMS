
import React, { useState, useMemo } from 'react';
import { 
  Package, Search, Truck, MapPin, Calendar, Clock, 
  CheckCircle2, AlertCircle, Ship, Plane, Info, ShieldCheck, 
  ArrowLeft, Loader2, Sparkles, Navigation, Anchor,
  History, Database, ArrowRight, Activity, Zap, RefreshCw, X,
  Ship as VesselIcon, Globe, Map, Navigation2,
  ChevronLeft, FileCheck, FastForward, Bookmark, PlaneTakeoff, Waves, AlertTriangle, Share2
} from 'lucide-react';

interface TrackingStatus {
  step: string;
  location: string;
  date: string;
  time: string;
  completed: boolean;
  active: boolean;
  description: string;
}

interface ShipmentData {
  trackingId: string;
  status: 'In Transit' | 'Cleared' | 'In Inspection' | 'Released' | 'Pending';
  origin: string;
  destination: string;
  estimatedDelivery: string;
  currentLocation: string;
  type: 'Air' | 'Sea' | 'Land';
  weight: string;
  importer: string;
  timeline: TrackingStatus[];
  // Maritime specific data
  maritimeDetails?: {
    vesselName: string;
    imoNumber: string;
    shippingLine: string;
    containerNumber: string;
    voyageNumber: string;
    portOfLoading: string;
    portOfDischarge: string;
    berth?: string;
  };
}

export const ShipmentTrackingView: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [shipment, setShipment] = useState<ShipmentData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDelayed = useMemo(() => {
    if (!shipment) return false;
    const estimatedDate = new Date(shipment.estimatedDelivery);
    const currentDate = new Date('2026-02-24T07:49:15-08:00');
    return currentDate > estimatedDate;
  }, [shipment]);

  const mockShipments: Record<string, ShipmentData> = {
    'DXB-123456': {
      trackingId: 'DXB-123456',
      status: 'In Transit',
      origin: 'شنغهاي، الصين',
      destination: 'دبي، الإمارات',
      estimatedDelivery: '2025-02-28',
      currentLocation: 'في عرض البحر - المحيط الهندي',
      type: 'Sea',
      weight: '12,500 KG',
      importer: 'شركة الخليج للتجارة العامة',
      maritimeDetails: {
        vesselName: 'MSC AMELIA',
        imoNumber: '9839313',
        shippingLine: 'MSC Mediterranean Shipping',
        containerNumber: 'MSCU-992100-4',
        voyageNumber: 'FE344R',
        portOfLoading: 'Shanghai Terminal 4 (CNSHG)',
        portOfDischarge: 'Jebel Ali Terminal 3 (AEJEA)',
        berth: 'B12 (Planned)'
      },
      timeline: [
        { step: 'تم حجز الحاوية', location: 'شنغهاي، الصين', date: '2025-02-10', time: '10:00 AM', completed: true, active: false, description: 'تم استلام طلب الشحن وتجهيز الحاوية في الميناء.' },
        { step: 'مغادرة ميناء المصدر', location: 'ميناء شنغهاي الدولي', date: '2025-02-12', time: '02:30 PM', completed: true, active: false, description: 'غادرت السفينة ميناء شنغهاي بنجاح.' },
        { step: 'قيد الإبحار (في العبور)', location: 'المحيط الهندي', date: '2025-02-20', time: '08:00 AM', completed: false, active: true, description: 'الشحنة حالياً في طريقها إلى دبي، الموعد المتوقع للوصول هو نهاية الشهر.' },
        { step: 'وصول ميناء جبل علي', location: 'محطة الحاويات 3', date: '---', time: '---', completed: false, active: false, description: 'بانتظار الرسو وتفريغ الحمولة لبدء إجراءات التفتيش.' }
      ]
    },
    'AIR-882910': {
      trackingId: 'AIR-882910',
      status: 'Cleared',
      origin: 'لندن، المملكة المتحدة',
      destination: 'مطار دبي الدولي',
      estimatedDelivery: '2025-02-21',
      currentLocation: 'منطقة استلام البضائع - المبنى 2',
      type: 'Air',
      weight: '45 KG',
      importer: 'أحمد صالح الهاشمي',
      timeline: [
        { step: 'وصول الشحنة', location: 'مطار دبي الدولي', date: '2025-02-21', time: '04:30 AM', completed: true, active: false, description: 'وصلت الشحنة إلى منطقة تفريغ الحمولات الجوية.' },
        { step: 'التفتيش والمعاينة', location: 'جهاز الأشعة - مبنى 2', date: '2025-02-21', time: '09:00 AM', completed: true, active: false, description: 'تم فحص الشحنة واستيفاء شروط القيد الجمركية.' },
        { step: 'تم الفسح الجمركي', location: 'مركز الخدمة الموحد', date: '2025-02-21', time: '11:00 AM', completed: true, active: true, description: 'تم سداد الرسوم والفسح عن الشحنة، جاهزة للاستلام.' }
      ]
    }
  };

  const handleSearch = () => {
    if (!trackingNumber.trim()) return;
    setIsSearching(true);
    setError(null);
    setShipment(null);

    setTimeout(() => {
      const result = mockShipments[trackingNumber.toUpperCase()];
      if (result) {
        setShipment(result);
      } else {
        setError('عذراً، لم يتم العثور على شحنة بهذا الرقم. جرب DXB-123456');
      }
      setIsSearching(false);
    }, 1500);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Cleared': return 'bg-green-100 text-green-700 border-green-200';
      case 'In Transit': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'In Inspection': return 'bg-amber-100 text-amber-700 border-amber-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusAr = (status: string) => {
    switch (status) {
      case 'Cleared': return 'تم الفسح الجمركي';
      case 'In Transit': return 'قيد النقل والعبور';
      case 'In Inspection': return 'تحت المعاينة';
      case 'Released': return 'تم الإفراج';
      default: return 'قيد الانتظار';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Cleared': return <CheckCircle2 size={22} />;
      case 'In Transit': return <FastForward size={22} />;
      case 'In Inspection': return <Search size={22} />;
      case 'Released': return <FileCheck size={22} />;
      default: return <Clock size={22} />;
    }
  };

  const getTimelineIcon = (step: string) => {
    const s = step.toLowerCase();
    if (s.includes('حجز')) return <Bookmark size={20} />;
    if (s.includes('مغادرة')) return <PlaneTakeoff size={20} />;
    if (s.includes('إبحار') || s.includes('عبور')) return <Waves size={20} />;
    if (s.includes('وصول')) return <MapPin size={20} />;
    if (s.includes('تفتيش') || s.includes('معاينة')) return <Search size={20} />;
    if (s.includes('فسح') || s.includes('إفراج')) return <FileCheck size={20} />;
    return <Package size={20} />;
  };

  const handleShare = async () => {
    if (!shipment) return;
    
    const shareData = {
      title: `تتبع الشحنة: ${shipment.trackingId}`,
      text: `حالة الشحنة (${shipment.trackingId}): ${getStatusAr(shipment.status)}\nالموقع الحالي: ${shipment.currentLocation}\nالموعد المتوقع: ${shipment.estimatedDelivery}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that don't support Web Share API
        await navigator.clipboard.writeText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
        alert('تم نسخ تفاصيل الشحنة إلى الحافظة');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto animate-fade-in bg-[#F8FAFC] min-h-screen pb-32">
      <div className="mb-12 text-center relative">
        <div className="inline-flex items-center gap-3 mb-6 bg-[#1FA4A9]/10 px-8 py-3 rounded-full border border-[#1FA4A9]/20 shadow-sm backdrop-blur-sm">
          <Package className="text-[#1FA4A9]" size={24} />
          <span className="text-sm font-black text-[#0B2C3D] uppercase tracking-widest">منظومة المتابعة اللحظية للبضائع</span>
        </div>
        <h1 className="text-6xl font-black text-[#0B2C3D] mb-4 tracking-tighter">تتبع شحنتك بذكاء</h1>
        <p className="text-gray-500 text-2xl max-w-3xl mx-auto font-bold opacity-70">
          استعلم عن حالة البيان الجمركي ومسار الشحنة داخل المراكز الجمركية فورياً.
        </p>
      </div>

      <div className="max-w-3xl mx-auto mb-16 relative z-10">
        <div className="bg-white p-6 rounded-[3.5rem] shadow-[0_30px_100px_rgba(0,0,0,0.08)] border border-gray-100 flex flex-col md:flex-row items-stretch gap-4 group hover:shadow-2xl transition-all">
          <div className="relative flex-1">
            <Search className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 group-hover:text-[#1FA4A9] transition-colors" size={28} />
            <input 
              type="text"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="أدخل رقم البيان أو الحاوية..."
              className="w-full bg-[#F8FAFC] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2.5rem] pr-16 pl-8 py-6 outline-none font-black text-2xl text-[#0B2C3D] transition-all placeholder:text-gray-300"
            />
          </div>
          <button 
            onClick={handleSearch}
            disabled={isSearching || !trackingNumber.trim()}
            className="bg-[#0B2C3D] text-[#C9A24D] px-12 rounded-[2.2rem] font-black text-xl shadow-xl hover:bg-[#1a3d50] transition-all flex items-center justify-center gap-4 active:scale-95 disabled:opacity-50 border-b-8 border-[#C9A24D]"
          >
            {isSearching ? <Loader2 size={32} className="animate-spin" /> : "بحث وتتبع"}
          </button>
        </div>
        {error && (
          <div className="mt-8 flex items-center gap-4 px-8 py-5 bg-red-50 text-red-600 rounded-3xl border-2 border-red-100 font-bold text-lg animate-fade-in shadow-sm">
            <AlertCircle size={28} />
            {error}
          </div>
        )}
      </div>

      {shipment ? (
        <div className="animate-fade-in grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            {/* Main Info Box */}
            <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-3 h-full bg-[#1FA4A9]"></div>
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-3 py-1 rounded-lg border border-gray-100">Live Status Feed</span>
                    </div>
                     <h3 className="text-5xl font-black text-[#0B2C3D] tracking-tighter">{shipment.trackingId}</h3>
                  </div>
                  <div className="flex items-center gap-6">
                     <button 
                       onClick={handleShare}
                       className="w-14 h-14 bg-gray-50 rounded-[1.5rem] flex items-center justify-center text-gray-400 border border-gray-200 hover:bg-[#1FA4A9] hover:text-white hover:border-[#1FA4A9] transition-all shadow-sm active:scale-95"
                       title="مشاركة تفاصيل الشحنة"
                     >
                       <Share2 size={24} />
                     </button>
                     <div className={`px-10 py-4 rounded-[2rem] text-lg font-black shadow-lg border-2 ${getStatusColor(shipment.status)}`}>
                        <div className="flex items-center gap-3">
                           {getStatusIcon(shipment.status)}
                           {getStatusAr(shipment.status)}
                        </div>
                     </div>
                     <div className="w-20 h-20 bg-[#F8FAFC] rounded-[2rem] flex items-center justify-center text-[#0B2C3D] border-2 border-gray-100 shadow-inner group-hover:rotate-6 transition-transform">
                        {shipment.type === 'Sea' ? <Anchor size={40} /> : shipment.type === 'Air' ? <Plane size={40} /> : <Truck size={40} />}
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-10 border-t border-gray-100">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">الموقع الحالي</p>
                    <p className="text-lg font-black text-[#0B2C3D]">{shipment.currentLocation}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">الوجهة</p>
                    <p className="text-lg font-black text-[#0B2C3D]">{shipment.destination}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">الوزن</p>
                    <p className="text-lg font-black text-[#0B2C3D]">{shipment.weight}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">الموعد المتوقع</p>
                    <p className="text-lg font-black text-[#1FA4A9]">{shipment.estimatedDelivery}</p>
                  </div>
               </div>
            </div>

            {/* Tuning Alerts Section */}
            {isDelayed && (
              <div className="bg-red-50 rounded-[3rem] p-8 border-2 border-red-200 shadow-sm flex items-start gap-6">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600 shrink-0">
                  <AlertTriangle size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-red-700 mb-2">Tuning Alerts: تأخير متوقع</h3>
                  <p className="text-red-600 font-bold text-lg">
                    تجاوزت هذه الشحنة الموعد المتوقع للتسليم ({shipment.estimatedDelivery}). يرجى مراجعة الإجراءات أو التواصل مع قسم التخليص.
                  </p>
                </div>
              </div>
            )}

            {/* Maritime Intelligence Dashboard Section */}
            {shipment.type === 'Sea' && shipment.maritimeDetails && (
              <div className="bg-[#0B2C3D] rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(31,164,169,0.15),transparent)]"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-white/10 rounded-[2.5rem] flex items-center justify-center border border-white/20 shadow-inner group-hover:scale-110 transition-transform">
                        <VesselIcon size={48} className="text-[#C9A24D]" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-black tracking-tight">استخبارات الشحن البحري</h3>
                        <p className="text-blue-100/50 font-bold text-sm uppercase tracking-widest">Vessel & Port Intelligence Hub</p>
                      </div>
                    </div>
                    <div className="hidden md:flex items-center gap-4">
                      <div className="bg-white/10 px-6 py-2 rounded-2xl border border-white/10 flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                         <span className="text-[10px] font-black uppercase tracking-widest">Live AIS Feed</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2">اسم السفينة</p>
                      <p className="text-lg font-black text-white">{shipment.maritimeDetails.vesselName}</p>
                      <p className="text-[10px] text-[#C9A24D] mt-1 font-bold">IMO: {shipment.maritimeDetails.imoNumber}</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2">رقم الحاوية</p>
                      <p className="text-lg font-black text-white">{shipment.maritimeDetails.containerNumber}</p>
                      <p className="text-[10px] text-[#1FA4A9] mt-1 font-bold">Seal: Verified</p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
                      <p className="text-[10px] font-black text-gray-400 uppercase mb-2">خط الشحن</p>
                      <p className="text-lg font-black text-white truncate">{shipment.maritimeDetails.shippingLine}</p>
                      <p className="text-[10px] text-gray-500 mt-1 font-bold">Voyage: {shipment.maritimeDetails.voyageNumber}</p>
                    </div>
                    <div className="bg-[#C9A24D]/20 p-6 rounded-3xl border border-[#C9A24D]/30 hover:bg-[#C9A24D]/30 transition-colors">
                      <p className="text-[10px] font-black text-[#C9A24D] uppercase mb-2">رصيف الرسو</p>
                      <p className="text-lg font-black text-white">{shipment.maritimeDetails.berth}</p>
                      <p className="text-[10px] text-blue-200 mt-1 font-bold">ETA: {shipment.estimatedDelivery}</p>
                    </div>
                  </div>

                  <div className="mt-12 p-8 bg-black/30 rounded-[3rem] border border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                       <div className="flex items-center gap-6 flex-1">
                          <div className="text-right">
                             <p className="text-[10px] font-black text-gray-500 uppercase mb-1">ميناء الشحن (POL)</p>
                             <div className="flex items-center gap-2">
                                <Globe size={14} className="text-[#1FA4A9]" />
                                <span className="font-black text-sm">{shipment.maritimeDetails.portOfLoading}</span>
                             </div>
                          </div>
                          <div className="flex-1 h-px bg-white/10 relative mx-4">
                             <Navigation2 size={16} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90 text-[#C9A24D]" />
                          </div>
                          <div className="text-left">
                             <p className="text-[10px] font-black text-gray-500 uppercase mb-1 text-left">ميناء الوصول (POD)</p>
                             <div className="flex items-center gap-2 justify-end">
                                <span className="font-black text-sm">{shipment.maritimeDetails.portOfDischarge}</span>
                                <Map size={14} className="text-[#1FA4A9]" />
                             </div>
                          </div>
                       </div>
                       <button className="bg-[#1FA4A9] text-white px-8 py-4 rounded-2xl font-black text-xs flex items-center gap-2 shadow-xl hover:bg-white hover:text-[#0B2C3D] transition-all whitespace-nowrap">
                          <Activity size={16} /> تتبع حي للسفينة (Live Map)
                       </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Timeline */}
            <div className="bg-white rounded-[4rem] p-12 shadow-sm border border-gray-100">
               <div className="flex items-center gap-4 mb-16">
                  <div className="w-14 h-14 bg-[#C9A24D]/10 rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-inner">
                     <History size={32} />
                  </div>
                  <h3 className="text-3xl font-black text-[#0B2C3D] tracking-tight">سجل العمليات الميدانية</h3>
               </div>

               <div className="relative space-y-16 pr-10 border-r-4 border-gray-50 mr-2">
                 {shipment.timeline.map((step, idx) => (
                   <div key={idx} className="relative group/step">
                      <div className={`absolute -right-[46px] top-0 w-10 h-10 rounded-full border-4 border-white flex items-center justify-center shadow-xl transition-all duration-700 ${
                        step.completed ? 'bg-green-500 scale-110' : step.active ? 'bg-[#1FA4A9] animate-pulse scale-125' : 'bg-gray-200'
                      }`}>
                         {step.completed ? <CheckCircle2 size={24} className="text-white" /> : step.active ? <FastForward size={24} className="text-white" /> : <div className="w-3 h-3 bg-white rounded-full"></div>}
                      </div>
                      
                      <div className={`transition-all duration-700 ${step.active ? 'scale-105 opacity-100' : 'opacity-60'}`}>
                         <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                            <div className="flex items-center gap-4">
                               <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${step.active ? 'bg-[#1FA4A9] text-white shadow-lg' : 'bg-gray-100 text-gray-400'}`}>
                                  {getTimelineIcon(step.step)}
                               </div>
                               <h4 className={`text-2xl font-black ${step.active ? 'text-[#1FA4A9]' : 'text-[#0B2C3D]'}`}>{step.step}</h4>
                            </div>
                            <div className="flex items-center gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest bg-gray-50 px-5 py-2 rounded-xl border border-gray-100">
                               <span className="flex items-center gap-2"><Calendar size={14} className="text-[#C9A24D]"/> {step.date}</span>
                               <span className="flex items-center gap-2"><Clock size={14} className="text-[#C9A24D]"/> {step.time}</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-3 mb-4 text-[#1FA4A9]">
                            <MapPin size={18} />
                            <span className="text-sm font-black uppercase tracking-wider">{step.location}</span>
                         </div>
                         <div className="p-8 bg-[#F8FAFC] rounded-[2.5rem] border border-gray-100 group-hover/step:bg-white group-hover/step:shadow-md transition-all">
                            <p className="text-lg font-bold text-gray-600 leading-relaxed italic">
                              "{step.description}"
                            </p>
                         </div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Sidebar / Actions */}
          <div className="space-y-10">
            <div className="bg-[#0B2C3D] p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden border-b-[15px] border-[#C9A24D]">
               <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,#1FA4A9_0%,transparent_60%)] opacity-20"></div>
               <h3 className="text-2xl font-black mb-10 flex items-center gap-4 relative z-10">
                 <ShieldCheck className="text-[#C9A24D]" size={32} />
                 بيانات المستورد
               </h3>
               <div className="space-y-8 relative z-10">
                  <div className="bg-white/10 p-8 rounded-[2.5rem] border border-white/10 shadow-inner">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Enterprise Entity</p>
                     <p className="text-2xl font-black text-white leading-tight">{shipment.importer}</p>
                  </div>
                  
                  <div className="p-8 bg-[#C9A24D]/10 rounded-[2.5rem] border border-[#C9A24D]/20 group/tip">
                     <div className="flex items-center gap-3 mb-6 text-[#C9A24D]">
                        <Zap size={24} className="animate-pulse" />
                        <h4 className="text-xs font-black uppercase tracking-widest">توجيه المستشار الذكي</h4>
                     </div>
                     <p className="text-md font-bold text-blue-100/80 leading-relaxed italic text-justify">
                        {shipment.status === 'In Transit' 
                          ? "الشحنة حالياً في مسار 'العبور الآمن'. يرجى التأكد من سداد التأمينات الجمركية قبل وصولها للميناء لضمان الإفراج الفوري." 
                          : "تم الفسح الجمركي بنجاح. يرجى توجيه المخلص لاستلام إذن الخروج إلكترونياً عبر بوابة دبي التجارية."}
                     </p>
                  </div>
               </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-8 rounded-[3.5rem] shadow-sm border border-gray-100 space-y-4">
               <h4 className="text-[10px] font-black text-gray-400 uppercase mb-6 tracking-[0.3em] text-center">Operational Actions</h4>
               <div className="grid grid-cols-1 gap-3">
                  <button className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] hover:bg-[#1FA4A9] hover:text-white transition-all group/btn">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#0B2C3D] shadow-sm group-hover/btn:rotate-12 transition-transform">
                          <Calendar size={22} />
                       </div>
                       <span className="text-sm font-black">حجز موعد تفتيش</span>
                    </div>
                    <ChevronLeft size={20} className="opacity-0 group-hover/btn:opacity-100 group-hover/btn:-translate-x-2 transition-all" />
                  </button>
                  <button className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] hover:bg-[#1FA4A9] hover:text-white transition-all group/btn">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#0B2C3D] shadow-sm group-hover/btn:rotate-12 transition-transform">
                          <Navigation size={22} />
                       </div>
                       <span className="text-sm font-black">تتبع الموقع (GPS)</span>
                    </div>
                    <ChevronLeft size={20} className="opacity-0 group-hover/btn:opacity-100 group-hover/btn:-translate-x-2 transition-all" />
                  </button>
                  <button className="flex items-center justify-between p-6 bg-gray-50 rounded-[2rem] hover:bg-[#C9A24D] hover:text-[#0B2C3D] transition-all group/btn">
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#0B2C3D] shadow-sm group-hover/btn:rotate-12 transition-transform">
                          <Info size={22} />
                       </div>
                       <span className="text-sm font-black">طلب تصحيح بيان</span>
                    </div>
                    <ChevronLeft size={20} className="opacity-0 group-hover/btn:opacity-100 group-hover/btn:-translate-x-2 transition-all" />
                  </button>
               </div>
            </div>
            
            <div className="bg-white p-10 rounded-[3.5rem] border-2 border-dashed border-gray-200 text-center">
               <Database size={48} className="mx-auto text-gray-200 mb-4" />
               <p className="text-xs font-bold text-gray-400 leading-relaxed">
                 هذه البيانات مستمدة مباشرة من أنظمة جمارك دبي (مرسال 2) وتحدث كل 15 دقيقة لضمان أقصى درجات الدقة.
               </p>
            </div>
          </div>
        </div>
      ) : (
        !isSearching && (
          <div className="bg-white p-24 rounded-[5rem] text-center border-2 border-dashed border-gray-200 max-w-4xl mx-auto flex flex-col items-center group hover:border-[#1FA4A9]/40 transition-all">
             <div className="relative mb-12">
                <div className="absolute inset-0 bg-[#F8FAFC] rounded-full blur-3xl group-hover:blur-2xl transition-all"></div>
                <Truck size={120} className="text-gray-100 relative z-10 group-hover:scale-110 group-hover:text-[#1FA4A9]/20 transition-all duration-700" />
                <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-full shadow-2xl">
                   <Activity size={40} className="text-[#1FA4A9] animate-pulse" />
                </div>
             </div>
             <h3 className="text-4xl font-black text-[#0B2C3D]/30 mb-6 tracking-tight">بانتظار إشارة التتبع الجمركي...</h3>
             <p className="text-gray-400 font-bold text-xl max-w-lg leading-relaxed mb-12">
               أدخل رقم تتبع الشحنة المكون من بادئة (مثال: DXB) للحصول على التفاصيل اللحظية لمسارها داخل المراكز.
             </p>
             <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                {[
                  { id: 'DXB-123456', label: 'شحنة بحرية (مثال)' },
                  { id: 'AIR-882910', label: 'شحنة جوية (مثال)' }
                ].map(item => (
                  <button 
                    key={item.id} 
                    onClick={() => setTrackingNumber(item.id)}
                    className="p-6 bg-[#F8FAFC] rounded-[2rem] border border-gray-100 hover:border-[#1FA4A9] hover:bg-white hover:shadow-xl transition-all flex flex-col items-center gap-2"
                  >
                    <span className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest">{item.label}</span>
                    <span className="text-lg font-black text-[#0B2C3D]">{item.id}</span>
                  </button>
                ))}
             </div>
          </div>
        )
      )}

      {isSearching && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-10 bg-[#0B2C3D]/80 backdrop-blur-xl animate-fade-in">
           <div className="text-center space-y-10">
              <div className="relative">
                 <div className="w-40 h-40 border-[10px] border-white/5 border-t-[#C9A24D] rounded-full animate-spin mx-auto"></div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <RefreshCw size={56} className="text-[#C9A24D] animate-pulse" />
                 </div>
              </div>
              <div className="space-y-4">
                 <h3 className="text-4xl font-black text-white tracking-tight">جاري استرجاع سجلات المنافذ...</h3>
                 <p className="text-[#1FA4A9] font-black animate-pulse text-sm uppercase tracking-[0.4em]">Linking with Mirsal 2 Database</p>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
