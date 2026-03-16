import React from 'react';
import { Plane, Gift, Wallet, Beer, Cigarette, AlertCircle, Ban, ShieldCheck, Search, Info } from 'lucide-react';
import { TRAVELER_GUIDE_DATA } from '../constants';

export const TravelerGuideView: React.FC = () => {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen font-tajawal">
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-3 mb-4 bg-[#1FA4A9] bg-opacity-10 px-6 py-2 rounded-full border border-[#1FA4A9] border-opacity-20 shadow-sm">
          <Plane className="text-[#1FA4A9]" size={20} />
          <span className="text-sm font-black text-[#1FA4A9] uppercase tracking-widest">{TRAVELER_GUIDE_DATA.version}</span>
        </div>
        <h1 className="text-5xl font-black text-[#0B2C3D] mb-4 tracking-tighter">الدليل الجمركي للمسافرين</h1>
        <p className="text-gray-500 text-xl max-w-3xl mx-auto font-medium leading-relaxed opacity-80">
          المرجع الرسمي الموحد لموظفي الجمارك حول حدود الإعفاءات، المواد المحظورة، والمواد المقيدة بصحبة المسافرين.
        </p>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {TRAVELER_GUIDE_DATA.allowances.map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-2xl transition-all relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#1FA4A9] opacity-0 group-hover:opacity-[0.03] -mr-12 -mt-12 rounded-full transition-all duration-700"></div>
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-[#1FA4A9] group-hover:bg-[#0B2C3D] group-hover:text-[#C9A24D] transition-all shadow-inner">
              {item.label === "الهدايا" && <Gift size={32} />}
              {item.label === "السجائر" && <Cigarette size={32} />}
              {item.label === "المشروبات" && <Beer size={32} />}
              {item.label === "الإفصاح النقدي" && <Wallet size={32} />}
            </div>
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">{item.label}</h3>
            <div className="text-3xl font-black text-[#0B2C3D] mb-3 tracking-tight">{item.limit}</div>
            <p className="text-xs text-gray-400 font-bold leading-relaxed px-4 italic">"{item.detail}"</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Prohibited Items Section */}
        <div className="bg-white rounded-[3.5rem] shadow-sm border border-red-100 overflow-hidden relative group hover:shadow-2xl transition-all">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#A11A1B] opacity-40 group-hover:opacity-100 transition-opacity"></div>
          <div className="p-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 bg-red-50 text-[#A11A1B] rounded-[1.5rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <Ban size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-[#0B2C3D]">المواد الممنوعة</h2>
                <p className="text-sm text-red-600/60 font-bold uppercase tracking-widest mt-1">Prohibited & Banned Goods</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {TRAVELER_GUIDE_DATA.sections[0].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-5 bg-red-50/30 rounded-2xl border border-red-100 hover:bg-white hover:shadow-md transition-all group/item">
                  <div className="w-2 h-2 rounded-full bg-[#A11A1B] group-hover/item:scale-150 transition-transform"></div>
                  <span className="text-md font-black text-red-900 opacity-80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Restricted Items Section - Updated Icon to AlertCircle */}
        <div className="bg-white rounded-[3.5rem] shadow-sm border border-amber-100 overflow-hidden relative group hover:shadow-2xl transition-all">
          <div className="absolute top-0 right-0 w-2 h-full bg-[#C9A24D] opacity-40 group-hover:opacity-100 transition-opacity"></div>
          <div className="p-10">
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 bg-amber-50 text-[#C9A24D] rounded-[1.5rem] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
                <AlertCircle size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-[#0B2C3D]">المواد المقيدة</h2>
                <p className="text-sm text-amber-600/60 font-bold uppercase tracking-widest mt-1">Restricted - Permit Required</p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {TRAVELER_GUIDE_DATA.sections[1].items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 p-5 bg-amber-50/30 rounded-2xl border border-amber-100 hover:bg-white hover:shadow-md transition-all group/item">
                  <div className="w-2 h-2 rounded-full bg-[#C9A24D] group-hover/item:scale-150 transition-transform"></div>
                  <span className="text-md font-black text-amber-900 opacity-80">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Advisory Information Bar */}
      <div className="mt-16 bg-[#0B2C3D] rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden border-b-[15px] border-[#C9A24D]">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-3xl text-center md:text-right">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-4 justify-center md:justify-start text-[#C9A24D]">
              <ShieldCheck size={40} />
              موجهات المفتش الميداني
            </h2>
            <ul className="space-y-5 text-blue-100/70 font-bold text-lg leading-relaxed">
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1FA4A9] mt-2.5 shrink-0"></div>
                <p>الإعفاءات مخصصة للأمتعة ذات الطابع الشخصي فقط؛ الكميات التجارية تخضع لرسوم التعريفة الموحدة (5%).</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#1FA4A9] mt-2.5 shrink-0"></div>
                <p>تأكد من مطابقة الوصفات الطبية للأدوية المقيدة مع هوية المسافر والكميات المصرح بها.</p>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-1.5 h-1.5 rounded-full bg-[#C9A24D] mt-2.5 shrink-0"></div>
                <p>الإفصاح النقدي فوق 60,000 درهم إلزامي؛ وجه المسافر لاستخدام تطبيق "إفصاح" فوراً في حال المخالفة.</p>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4 shrink-0 w-full md:w-auto">
            <button className="bg-[#1FA4A9] text-white px-12 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3">
              <Search size={24} />
              بحث إجرائي عميق
            </button>
            <button className="bg-white/10 border border-white/20 text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-3">
              <Info size={24} />
              الحالات الاستثنائية
            </button>
          </div>
        </div>
      </div>
      
      {/* Footer Identity */}
      <div className="mt-16 flex flex-col items-center opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <div className="w-24 h-24 border-8 border-double border-gray-400 rounded-[2.5rem] flex items-center justify-center mb-4">
            <ShieldCheck size={48} className="text-gray-500" />
         </div>
         <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-500">Government of Dubai Official Field Guide</p>
      </div>
    </div>
  );
};