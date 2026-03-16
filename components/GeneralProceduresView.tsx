
import React, { useState, useMemo } from 'react';
import { 
  ClipboardList, Search, ChevronLeft, ShieldCheck, Info, FileText, 
  CheckCircle2, Truck, Package, Anchor, Clock, Building2, ExternalLink, 
  ArrowRight, Gavel, CalendarCheck, Zap, Shield, 
  CircleCheck, Layers, Fingerprint, X, LayoutGrid, Activity
} from 'lucide-react';
import { GENERAL_PROCEDURES_DATA } from '../constants';

const ICON_MAP: Record<string, any> = {
  Truck,
  Package,
  Anchor,
  Clock,
  Building2
};

// مكون شعار المسار الإجرائي الذكي
const ProceduralFlowLogo: React.FC<{ category: string }> = ({ category }) => (
  <div className="flex items-center gap-2 bg-[#0B2C3D]/5 p-4 rounded-3xl border border-[#0B2C3D]/10 mb-6 group/flow shadow-inner">
    <div className="flex flex-col items-center gap-1 flex-1">
      <div className="w-10 h-10 rounded-xl bg-[#0B2C3D] text-white flex items-center justify-center shadow-lg group-hover/flow:scale-110 transition-transform">
        <Package size={20} />
      </div>
      <span className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">وصول / إقرار</span>
    </div>
    <div className="flex-1 h-px bg-dashed border-t-2 border-gray-200 relative mx-1">
       <ArrowRight size={12} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#1FA4A9]" />
    </div>
    <div className="flex flex-col items-center gap-1 flex-1">
      <div className="w-10 h-10 rounded-xl bg-[#1FA4A9] text-white flex items-center justify-center shadow-lg group-hover/flow:scale-110 transition-transform">
        <Shield size={20} />
      </div>
      <span className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">تدقيق أمني</span>
    </div>
    <div className="flex-1 h-px bg-dashed border-t-2 border-gray-200 relative mx-1">
       <ArrowRight size={12} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#C9A24D]" />
    </div>
    <div className="flex flex-col items-center gap-1 flex-1">
      <div className="w-10 h-10 rounded-xl bg-[#C9A24D] text-[#0B2C3D] flex items-center justify-center shadow-lg group-hover/flow:scale-110 transition-transform">
        <CircleCheck size={20} />
      </div>
      <span className="text-[8px] font-black text-gray-400 uppercase tracking-tighter">قرار الفسح</span>
    </div>
  </div>
);

export const GeneralProceduresView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(GENERAL_PROCEDURES_DATA.map(p => p.category)));
    return ['الكل', ...unique];
  }, []);

  const filteredProcedures = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return GENERAL_PROCEDURES_DATA.filter(p => {
      const matchesSearch = !term || 
        p.title.toLowerCase().includes(term) || 
        p.description.toLowerCase().includes(term) ||
        p.id.toLowerCase().includes(term);
      const matchesCategory = selectedCategory === 'الكل' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleClearSearch = () => setSearchTerm('');

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden animate-fade-in font-tajawal">
      {/* Sidebar Navigation */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-sm z-20">
        <div className="p-8 border-b border-gray-100 bg-[#0B2C3D] text-white">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1FA4A9] rounded-xl flex items-center justify-center text-white shadow-lg">
               <ClipboardList size={22} />
            </div>
            <h2 className="text-xl font-black">إجراءات العمل</h2>
          </div>
          <div className="relative">
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="بحث سريع..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border-none rounded-xl pr-12 pl-4 py-3 text-xs focus:ring-2 focus:ring-[#1FA4A9] outline-none font-bold text-white placeholder:text-white/30"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full text-right p-4 rounded-2xl transition-all flex items-center justify-between group ${
                selectedCategory === cat 
                  ? 'bg-[#1FA4A9] text-white shadow-xl scale-[1.02]' 
                  : 'hover:bg-gray-50 text-gray-500 font-bold'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${selectedCategory === cat ? 'bg-[#C9A24D]' : 'bg-gray-200'}`}></div>
                <span className="text-sm">{cat}</span>
              </div>
              <ChevronLeft size={16} className={selectedCategory === cat ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto custom-scroll p-10 bg-[#F8FAFB]">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-black text-[#0B2C3D] mb-3">دليل الإجراءات الجمركية الموحد</h1>
              <p className="text-gray-400 font-bold text-lg">المرجع الميداني المحدث لتنظيم حركة البضائع عبر منافذ دبي.</p>
            </div>
            <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 shrink-0 flex items-center gap-3">
               <ShieldCheck className="text-green-500" size={24} />
               <div className="text-right">
                  <p className="text-[10px] font-black text-gray-400 uppercase">حالة الامتثال</p>
                  <p className="text-xs font-black text-[#0B2C3D]">إصدار معتمد 2025</p>
               </div>
            </div>
          </div>

          {/* New Prominent Search Bar */}
          <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 mb-10 flex items-center gap-6 group/search">
             <div className="relative flex-1 w-full">
                <Search size={24} className={`absolute right-6 top-1/2 -translate-y-1/2 transition-colors ${searchTerm ? 'text-[#1FA4A9]' : 'text-gray-300'}`} />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="ابحث في العنوان، الوصف أو رمز الإجراء (مثل: GP-01)..."
                  className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-[2rem] pr-16 pl-14 py-5 text-lg outline-none font-bold text-[#0B2C3D] transition-all shadow-inner placeholder:text-gray-300"
                />
                {searchTerm && (
                  <button 
                    onClick={handleClearSearch}
                    className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-red-500 hover:text-white transition-all active:scale-90"
                  >
                    <X size={20} />
                  </button>
                )}
             </div>
             <div className="bg-[#1FA4A9]/10 px-6 py-5 rounded-[1.8rem] border border-[#1FA4A9]/20 hidden lg:flex flex-col items-center">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">النتائج</span>
                <span className="text-xl font-black text-[#1FA4A9]">{filteredProcedures.length}</span>
             </div>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {filteredProcedures.map((proc) => {
              const IconComp = ICON_MAP[proc.icon] || ClipboardList;
              return (
                <div key={proc.id} className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden flex flex-col group hover:shadow-2xl transition-all hover:border-[#1FA4A9]/30 relative">
                  
                  {/* Digital Trust Badge */}
                  <div className="absolute top-10 left-10 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                     <Fingerprint size={120} className="text-[#0B2C3D]" />
                  </div>

                  <div className="p-10 border-b border-gray-50 bg-gradient-to-l from-gray-50/50 to-white flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 bg-[#0B2C3D] rounded-3xl flex items-center justify-center text-[#C9A24D] shadow-xl group-hover:scale-110 transition-transform border-4 border-white">
                        <IconComp size={40} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[11px] font-black text-[#1FA4A9] uppercase tracking-widest bg-[#1FA4A9]/10 px-3 py-1 rounded-lg">{proc.id}</span>
                          <span className="text-[11px] font-black text-gray-300 uppercase tracking-widest">• {proc.category}</span>
                        </div>
                        <h3 className="text-3xl font-black text-[#0B2C3D] leading-tight">{proc.title}</h3>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                       <div className="flex items-center gap-2 text-[#C9A24D] bg-[#0B2C3D] px-6 py-2.5 rounded-2xl text-xs font-black shadow-lg">
                         <Gavel size={18} />
                         {proc.lawReference}
                       </div>
                       <span className="bg-green-50 text-green-700 text-[10px] font-black px-4 py-1.5 rounded-full border border-green-200 shadow-sm flex items-center gap-2">
                          <CalendarCheck size={12} />
                          تم التحديث: 2025
                       </span>
                    </div>
                  </div>

                  <div className="p-12 grid lg:grid-cols-2 gap-16 relative z-10">
                    <div className="space-y-8">
                      <div>
                        <h4 className="text-[12px] font-black text-[#1FA4A9] uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                           <LayoutGrid size={18} className="text-[#C9A24D]" />
                           خريطة المسار الإجرائي (Roadmap)
                        </h4>
                        
                        <ProceduralFlowLogo category={proc.category} />

                        <div className="space-y-4">
                          {proc.steps.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-5 p-6 bg-gray-50 rounded-3xl border border-gray-100 group/step hover:bg-white hover:shadow-md transition-all">
                               <div className="w-10 h-10 rounded-2xl bg-[#0B2C3D] text-white flex items-center justify-center text-sm font-black shrink-0 shadow-lg group-hover:bg-[#1FA4A9] transition-colors">
                                 {idx + 1}
                               </div>
                               <p className="text-md text-gray-600 font-bold leading-relaxed">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-12">
                      <div>
                        <h4 className="text-[12px] font-black text-[#C9A24D] uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
                           <FileText size={20} />
                           الوثائق المطلوبة للتخليص
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {proc.documents.map((doc, idx) => (
                            <div key={idx} className="flex items-center gap-4 px-6 py-5 bg-white border-2 border-gray-100 rounded-[1.5rem] text-sm font-black text-[#0B2C3D] shadow-sm hover:border-[#C9A24D] transition-colors group/doc">
                               <CheckCircle2 size={20} className="text-green-500 group-hover/doc:scale-110 transition-transform" />
                               {doc}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white relative overflow-hidden group/box shadow-2xl border-b-[15px] border-[#C9A24D]">
                        <div className="absolute top-0 right-0 w-48 h-48 bg-[#1FA4A9] opacity-10 rounded-full -mr-16 -mt-16 group-hover/box:scale-150 transition-transform duration-1000"></div>
                        <h4 className="text-xs font-black mb-6 flex items-center gap-4 text-[#C9A24D]">
                           <Zap size={24} className="animate-pulse" />
                           <span className="uppercase tracking-[0.2em]">Smart Advisory Insight</span>
                        </h4>
                        <p className="text-lg font-bold leading-relaxed opacity-90 italic mb-8">
                          "{proc.description}"
                        </p>
                        <button className="w-full bg-[#1FA4A9] hover:bg-white hover:text-[#0B2C3D] py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all shadow-xl">
                           فتح المعاملة في مرسال 2
                           <ExternalLink size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProcedures.length === 0 && (
            <div className="bg-white p-32 rounded-[3rem] text-center border-2 border-dashed border-gray-200 flex flex-col items-center">
               <Layers size={100} className="mx-auto text-gray-100 mb-8 animate-pulse" />
               <h3 className="text-4xl font-black text-[#0B2C3D]/20 mb-4">لم نجد نتائج مطابقة لـ "{searchTerm}"</h3>
               <p className="text-gray-400 font-bold max-w-sm">تأكد من كتابة الكلمات بشكل صحيح أو جرب البحث بالتصنيف الجانبي.</p>
               <button onClick={handleClearSearch} className="mt-8 bg-[#0B2C3D] text-[#C9A24D] px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all">عرض كافة الإجراءات</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
