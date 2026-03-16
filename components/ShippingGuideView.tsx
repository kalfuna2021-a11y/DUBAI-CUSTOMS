
import React, { useState } from 'react';
import { Truck, Package, Apple, Skull, Gem, Car, Pill, Dog, Info, FileText, CheckCircle2, Search, ArrowLeftRight, ChevronLeft, ShieldCheck, Activity, ExternalLink, Zap } from 'lucide-react';
import { SHIPPING_GUIDE_DATA } from '../constants';

const ICON_MAP: Record<string, any> = {
  Package,
  Apple,
  Skull,
  Gem,
  Car,
  Pill,
  Dog
};

export const ShippingGuideView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredData = SHIPPING_GUIDE_DATA.filter(item => 
    item.title.includes(searchTerm) || item.description.includes(searchTerm)
  );

  const handleOpenMarsal = () => {
    // رابط تخيلي لنظام مرسال 2
    window.open('https://www.dubaitrade.ae/ar/mirsal-2', '_blank');
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-[#0B2C3D] rounded-[1.5rem] flex items-center justify-center text-[#C9A24D] shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-[#1FA4A9] opacity-0 group-hover:opacity-20 transition-opacity"></div>
            <Truck size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-black text-[#0B2C3D]">دليل شحن البضائع</h1>
            <p className="text-gray-500 font-bold text-lg">المرجع التنظيمي الشامل لمناولة الشحنات في منافذ دبي.</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative max-w-md w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث في أنواع البضائع..."
              className="w-full bg-white border-2 border-transparent focus:border-[#1FA4A9] rounded-2xl pr-12 pl-6 py-4 outline-none font-bold text-[#0B2C3D] shadow-sm transition-all"
            />
          </div>
          <button 
            onClick={handleOpenMarsal}
            className="bg-[#1FA4A9] text-white px-6 py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-[#188b8f] transition-all shadow-lg active:scale-95 whitespace-nowrap"
          >
            <Zap size={20} />
            نظام مرسال 2
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredData.map((item) => {
          const IconComponent = ICON_MAP[item.icon] || Package;
          const isSelected = selectedId === item.id;
          
          return (
            <div 
              key={item.id} 
              className={`bg-white rounded-[2.5rem] p-8 shadow-sm border-2 transition-all group flex flex-col relative overflow-hidden cursor-pointer ${isSelected ? 'border-[#1FA4A9] ring-4 ring-[#1FA4A9]/5' : 'border-transparent hover:shadow-xl'}`}
              onClick={() => setSelectedId(isSelected ? null : item.id)}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#1FA4A9] opacity-5 -mr-12 -mt-12 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div className="w-16 h-16 bg-[#F2F4F6] rounded-2xl flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white transition-all shadow-inner">
                  <IconComponent size={32} />
                </div>
                <div className="bg-gray-50 px-3 py-1 rounded-xl border border-gray-100 text-[10px] font-black text-gray-400 uppercase tracking-widest">Cargo Type: {item.id}</div>
              </div>

              <h3 className="text-2xl font-black text-[#0B2C3D] leading-tight mb-4">{item.title}</h3>
              <p className="text-gray-500 font-bold mb-8 leading-relaxed text-sm h-12 line-clamp-2">
                {item.description}
              </p>

              <div className="space-y-6 flex-1">
                <div>
                  <h4 className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Info size={14} />
                    أبرز الضوابط الميدانية
                  </h4>
                  <ul className="space-y-3">
                    {item.regulations.slice(0, 2).map((reg, idx) => (
                      <li key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                        <CheckCircle2 size={16} className="text-green-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-600 font-bold leading-relaxed">{reg}</p>
                      </li>
                    ))}
                    {item.regulations.length > 2 && !isSelected && (
                      <li className="text-[10px] text-[#1FA4A9] font-black text-center pt-1">+ {item.regulations.length - 2} ضوابط إضافية</li>
                    )}
                  </ul>
                </div>

                {isSelected && (
                  <div className="animate-fade-in pt-6 border-t border-gray-50 space-y-6">
                    <div>
                      <h4 className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Activity size={14} />
                        مسار التخليص الجمركي
                      </h4>
                      <div className="flex items-center gap-2">
                        {item.flow.map((step, idx) => (
                          <React.Fragment key={idx}>
                            <div className="flex flex-col items-center gap-1 flex-1">
                              <div className="w-6 h-6 rounded-full bg-[#0B2C3D] text-white text-[10px] flex items-center justify-center font-black">{idx + 1}</div>
                              <span className="text-[8px] font-black text-gray-400 text-center leading-tight">{step}</span>
                            </div>
                            {idx < item.flow.length - 1 && <ChevronLeft size={12} className="text-gray-200 mt-[-10px]" />}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black text-[#C9A24D] uppercase tracking-widest mb-4 flex items-center gap-2">
                        <FileText size={14} />
                        المستندات المطلوبة
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.requirements.map((req, idx) => (
                          <span key={idx} className="px-3 py-1.5 bg-white border-2 border-[#F2F4F6] text-[#0B2C3D] rounded-xl text-[9px] font-black shadow-sm">
                            {req}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button 
                      onClick={(e) => { e.stopPropagation(); handleOpenMarsal(); }}
                      className="w-full mt-4 bg-[#0B2C3D] text-white py-4 rounded-2xl text-xs font-black flex items-center justify-center gap-3 hover:bg-[#1a3d50] transition-all shadow-lg group/btn"
                    >
                      <ExternalLink size={16} />
                      بدء التخليص في مرسال 2
                    </button>
                  </div>
                )}
              </div>

              {!isSelected && (
                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-center">
                  <button className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all">
                    عرض الدليل التفصيلي
                    <ChevronLeft size={14} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredData.length === 0 && (
        <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-gray-200">
           <Search size={80} className="mx-auto text-gray-100 mb-8" />
           <h3 className="text-3xl font-black text-gray-300">لا توجد نتائج تطابق بحثك</h3>
        </div>
      )}

      {/* Summary Footer */}
      <div className="mt-12 bg-[#0B2C3D] rounded-[3rem] p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#1FA4A9_0%,transparent_70%)] opacity-20"></div>
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
            <ShieldCheck size={32} className="text-[#C9A24D]" />
          </div>
          <div>
            <h4 className="text-xl font-black mb-1">الربط المباشر مع "مرسال 2"</h4>
            <p className="text-blue-100/60 text-sm font-bold max-w-xl">يمكنك الانتقال الآن لتقديم البيان الجمركي آلياً بناءً على ضوابط الفئة المختارة.</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 relative z-10">
          <button 
            onClick={handleOpenMarsal}
            className="bg-[#C9A24D] text-[#0B2C3D] px-10 py-4 rounded-2xl font-black hover:bg-white transition-all active:scale-95 shadow-xl whitespace-nowrap flex items-center gap-2"
          >
            <ExternalLink size={20} />
            فتح نظام مرسال 2
          </button>
          <button className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black hover:bg-white/20 transition-all active:scale-95 whitespace-nowrap">
            طلب تحديث إجراء
          </button>
        </div>
      </div>
    </div>
  );
};
