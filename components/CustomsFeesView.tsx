
import React, { useState, useMemo } from 'react';
import { 
  Banknote, Search, Filter, Info, FileText, ChevronLeft, 
  CreditCard, Hash, AlertCircle, Bookmark, ShieldCheck, 
  Zap, ReceiptText, Printer, Download,
  Calculator, X, ArrowUpRight, SearchCheck
} from 'lucide-react';
import { CUSTOMS_FEES_DATA } from '../constants';
import { downloadAsDocument, printReport } from '../utils/downloadUtils';

export const CustomsFeesView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CUSTOMS_FEES_DATA.map(f => f.category)));
    return ['الكل', ...unique];
  }, []);

  const filteredFees = useMemo(() => {
    return CUSTOMS_FEES_DATA.filter(fee => {
      const searchStr = searchTerm.toLowerCase();
      const matchesSearch = 
        fee.serviceName.toLowerCase().includes(searchStr) || 
        fee.description.toLowerCase().includes(searchStr) || 
        fee.id.toLowerCase().includes(searchStr) ||
        fee.category.toLowerCase().includes(searchStr);
      const matchesCategory = selectedCategory === 'الكل' || fee.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  const handleExportFees = () => {
    const content = filteredFees.map(f => 
      `رمز الخدمة: ${f.id}\nالخدمة: ${f.serviceName}\nالفئة: ${f.category}\nالرسم: ${f.feeAmount}\nالوصف: ${f.description}\n-------------------`
    ).join('\n');
    
    downloadAsDocument(
      "جدول رسوم الخدمات الجمركية المحدث",
      content,
      "Dubai_Customs_Fees_Report"
    );
  };

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'خدمات رقمية': return <Zap size={18} />;
      case 'تراخيص': return <ShieldCheck size={18} />;
      case 'عمليات ميدانية': return <SearchCheck size={18} />;
      case 'وثائق': return <FileText size={18} />;
      case 'تخزين': return <Bookmark size={18} />;
      default: return <CreditCard size={18} />;
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Official Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <ReceiptText className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D] uppercase tracking-widest">مصفوفة التحصيل المالي الموحدة 2025</span>
          </div>
          <h1 className="text-4xl font-black text-[#0B2C3D] mb-3 tracking-tighter">دليل استيفاء رسوم الخدمات</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium opacity-80">المرجع المعتمد لاحتساب رسوم الخدمات والبدلات المالية وفقاً للتشريعات المحدثة.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExportFees}
            className="bg-white text-[#0B2C3D] px-6 py-4 rounded-2xl font-black shadow-sm border border-gray-200 flex items-center gap-2 hover:bg-gray-50 transition-all active:scale-95"
          >
            <Download size={20} /> تصدير التقرير
          </button>
          <button 
            onClick={printReport}
            className="bg-[#0B2C3D] text-[#C9A24D] px-8 py-4 rounded-2xl font-black shadow-xl flex items-center gap-2 hover:scale-105 transition-all border-b-4 border-[#A68339]"
          >
            <Printer size={20} /> طباعة الدليل
          </button>
        </div>
      </div>

      {/* Highlights: Key Financial Rules */}
      <div className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="bg-[#0B2C3D] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden group border-r-8 border-[#C9A24D]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A24D] opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
               <div className="flex items-center gap-3 mb-4 text-[#C9A24D]">
                  <Calculator size={24} />
                  <span className="text-xs font-black uppercase tracking-widest">قاعدة التحصيل المعيارية</span>
               </div>
               <h3 className="text-xl font-black mb-2">رسم الخدمة الموحد</h3>
               <p className="text-blue-100/70 text-sm font-medium leading-relaxed">
                  تُحصل الرسوم الجمركية على كافة البيانات المباشرة عبر مرسال 2، ويتم التحقق من الإعفاءات آلياً بناءً على رمز المنشأ والوجهة.
               </p>
            </div>
         </div>
         
         <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col group hover:border-[#1FA4A9] transition-all relative overflow-hidden">
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#1FA4A9]/5 rounded-full"></div>
            <div className="flex items-center gap-3 mb-4 text-[#1FA4A9]">
               <Info size={24} />
               <span className="text-xs font-black uppercase tracking-widest">رسوم التفتيش الفني</span>
            </div>
            <h3 className="text-xl font-black text-[#0B2C3D] mb-2">350 درهم / حاوية</h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
               تستوفى رسوم المعاينة بالأشعة (X-Ray) للحاويات المشتبه بها أو التي تتطلب فحصاً تقنياً لضمان أمن المنافذ.
            </p>
         </div>

         <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col group hover:border-[#C9A24D] transition-all">
            <div className="flex items-center gap-3 mb-4 text-[#C9A24D]">
               <AlertCircle size={24} />
               <span className="text-xs font-black uppercase tracking-widest">التعديلات المستندية</span>
            </div>
            <h3 className="text-xl font-black text-[#0B2C3D] mb-2">رسم تعديل البيان</h3>
            <p className="text-gray-400 text-sm font-medium leading-relaxed">
               تستحق رسوم قدرها 100 درهم عند طلب تعديل أي حقل جوهري في البيان الجمركي بعد اعتماده الأولي من قبل النظام.
            </p>
         </div>
      </div>

      {/* Advanced Search & Filtering Hub */}
      <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 mb-8 flex flex-col lg:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={24} />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ابحث بالاسم، الرمز، أو الوصف (مخلص، تفتيش، تخزين)..."
            className="w-full bg-[#F2F4F6] border-4 border-transparent focus:border-[#1FA4A9]/20 focus:bg-white rounded-2xl pr-16 pl-12 py-5 outline-none font-black text-[#0B2C3D] transition-all text-lg shadow-inner"
          />
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-200 rounded-full transition-all">
              <X size={20} className="text-gray-400" />
            </button>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar w-full lg:w-auto py-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-4 rounded-2xl text-xs font-black whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === cat 
                ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-xl scale-105 border-b-4 border-[#C9A24D]' 
                : 'bg-[#F2F4F6] text-gray-500 hover:bg-gray-200 border-b-4 border-transparent'
              }`}
            >
              {selectedCategory === cat && getCategoryIcon(cat)}
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Fees Data Grid Table */}
      <div className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-gray-100 relative">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-[#0B2C3D] text-white">
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em] border-l border-white/5">كود الخدمة</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em] border-l border-white/5">اسم الخدمة الجمركية</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em] border-l border-white/5 text-center">الرسم المستحق</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em] border-l border-white/5">تفاصيل الاحتساب</th>
                <th className="px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em]">المرجع التشريعي</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredFees.length > 0 ? filteredFees.map((fee) => (
                <tr key={fee.id} className="hover:bg-blue-50/30 transition-all group animate-fade-in">
                  <td className="px-10 py-8">
                    <span className="font-mono text-sm font-black text-gray-400 bg-gray-100 px-4 py-2 rounded-xl border border-gray-200 group-hover:bg-[#0B2C3D] group-hover:text-white transition-colors">
                      {fee.id}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex flex-col">
                       <span className="text-xl font-black text-[#0B2C3D] group-hover:text-[#1FA4A9] transition-colors">{fee.serviceName}</span>
                       <span className="text-[10px] font-black text-[#1FA4A9] uppercase mt-1 tracking-widest flex items-center gap-1">
                         {getCategoryIcon(fee.category)}
                         {fee.category}
                       </span>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-center">
                    <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl border-2 shadow-sm ${fee.feeAmount === 'مجاني' ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-[#C9A24D]/30 text-[#0B2C3D]'}`}>
                       <Banknote size={18} className={fee.feeAmount !== 'مجاني' ? 'text-[#C9A24D]' : ''} />
                       <span className="text-2xl font-black tracking-tight">{fee.feeAmount}</span>
                    </div>
                  </td>
                  <td className="px-10 py-8 max-w-sm">
                    <p className="text-sm text-gray-500 font-bold leading-relaxed">{fee.description}</p>
                  </td>
                  <td className="px-10 py-8">
                    {fee.reference ? (
                      <div className="flex items-center gap-3 text-[11px] font-black text-[#0B2C3D] bg-[#F2F4F6] px-5 py-2.5 rounded-[1.2rem] border border-gray-100 shadow-sm group-hover:bg-white transition-colors">
                        <FileText size={16} className="text-[#1FA4A9]" />
                        {fee.reference}
                      </div>
                    ) : (
                      <span className="text-[10px] font-bold text-gray-300">بدون مرجع محدد</span>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-8 py-48 text-center">
                    <div className="flex flex-col items-center gap-6">
                       <div className="relative">
                          <div className="absolute inset-0 bg-gray-100 rounded-full blur-2xl animate-pulse"></div>
                          <SearchCheck size={100} className="text-gray-200 relative z-10" />
                       </div>
                       <h3 className="text-3xl font-black text-[#0B2C3D]/20 mb-2">لم نجد بنوداً مالية مطابقة للبحث</h3>
                       <p className="text-gray-400 font-bold text-lg max-w-sm mx-auto">تأكد من كتابة اسم الخدمة بشكل صحيح أو جرب البحث بكلمة مفتاحية أخرى.</p>
                       <button onClick={() => {setSearchTerm(''); setSelectedCategory('الكل');}} className="bg-[#0B2C3D] text-[#C9A24D] px-10 py-4 rounded-2xl font-black shadow-xl flex items-center gap-3 active:scale-95">
                          مسح كافة الفلاتر
                       </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Advisory Footer */}
      <div className="mt-12 bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-[#F2F4F6] rounded-2xl flex items-center justify-center text-[#1FA4A9] shadow-inner">
               <ShieldCheck size={32} />
            </div>
            <div>
               <h4 className="text-xl font-black text-[#0B2C3D]">نظام SAND للتدقيق المالي الرقمي</h4>
               <p className="text-sm text-gray-400 font-bold">يتم تحديث هذه القائمة آلياً بناءً على القرارات الجمركية والمالية الصادرة رسمياً من جمارك دبي.</p>
            </div>
         </div>
         <button className="bg-[#1FA4A9] text-white px-8 py-4 rounded-xl font-black text-xs hover:bg-[#188b8f] transition-all shadow-lg active:scale-95 flex items-center gap-2">
            طلب استشارة مالية فورية <ArrowUpRight size={16} />
         </button>
      </div>
    </div>
  );
};
