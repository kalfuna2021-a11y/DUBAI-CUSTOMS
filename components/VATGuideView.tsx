
import React from 'react';
import { 
  ReceiptText, Info, Calculator, Percent, ShieldCheck, 
  ArrowRightLeft, ExternalLink, HelpCircle, AlertCircle,
  Banknote, Scale, Gavel, Landmark, Landmark as TaxIcon
} from 'lucide-react';

export const VATGuideView: React.FC = () => {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#1FA4A9] bg-opacity-10 px-6 py-2 rounded-full border border-[#1FA4A9] border-opacity-20 shadow-sm">
            <Percent className="text-[#1FA4A9]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D] uppercase tracking-widest">ضريبة القيمة المضافة في الإمارات (VAT)</span>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0B2C3D] mb-3">دليل الضريبة والامتثال الجمركي</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">النسبة الأساسية 5% المطبقة على الواردات والخدمات وفقاً للقانون الاتحادي.</p>
        </div>
        <div className="w-16 h-16 bg-[#1FA4A9] rounded-2xl flex items-center justify-center text-white shadow-xl shrink-0 border-b-4 border-[#188b8f]">
           <TaxIcon size={32} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Main Info Card */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
              <h3 className="text-2xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4">
                 <Info size={28} className="text-[#1FA4A9]" />
                 نظرة عامة على الضريبة
              </h3>
              <p className="text-lg text-gray-600 font-bold leading-relaxed mb-10 text-justify">
                تطبق دولة الإمارات ضريبة القيمة المضافة بنسبة 5% منذ 1 يناير 2018. تعتبر هذه الضريبة استهلاكية وتُحصل في كل مرحلة من مراحل سلسلة التوريد، وفي العمليات الجمركية، تُفرض الضريبة على جميع السلع المستوردة ما لم تكن معفاة قانوناً.
              </p>

              <div className="bg-[#F2F4F6] p-8 rounded-[2.5rem] border border-gray-100">
                 <h4 className="text-sm font-black text-[#0B2C3D] mb-6 flex items-center gap-2">
                    <Calculator size={18} className="text-[#1FA4A9]" />
                    معادلة الاحتساب الجمركي الموحدة:
                 </h4>
                 <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
                    <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100 flex-1 w-full">
                       <p className="text-[10px] text-gray-400 font-black uppercase mb-1">قيمة البضاعة (CIF)</p>
                       <span className="text-lg font-black text-[#0B2C3D]">10,000 د.إ</span>
                    </div>
                    <span className="text-2xl font-black text-[#1FA4A9]">+</span>
                    <div className="bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100 flex-1 w-full">
                       <p className="text-[10px] text-gray-400 font-black uppercase mb-1">الرسم الجمركي (5%)</p>
                       <span className="text-lg font-black text-[#0B2C3D]">500 د.إ</span>
                    </div>
                    <span className="text-2xl font-black text-[#1FA4A9]">=</span>
                    <div className="bg-[#0B2C3D] px-6 py-4 rounded-2xl shadow-xl text-white flex-1 w-full">
                       <p className="text-[10px] text-[#C9A24D] font-black uppercase mb-1">وعاء الضريبة</p>
                       <span className="text-lg font-black">10,500 د.إ</span>
                    </div>
                 </div>
                 <div className="mt-8 pt-6 border-t border-gray-200 text-center">
                    <p className="text-gray-500 font-bold">إجمالي الضريبة المستحقة (5% من الوعاء) = <span className="text-[#1FA4A9] text-2xl font-black">525 درهم</span></p>
                 </div>
              </div>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:border-[#1FA4A9] transition-all">
                 <div className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <ShieldCheck size={28} />
                 </div>
                 <h4 className="text-xl font-black text-[#0B2C3D] mb-4">التوريدات المعفاة</h4>
                 <p className="text-sm text-gray-500 font-bold leading-relaxed">
                    بعض السلع والخدمات معفاة من الضريبة مثل بعض الخدمات المالية، والأراضي الفضاء، والنقل الدولي للركاب.
                 </p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:border-[#C9A24D] transition-all">
                 <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <ArrowRightLeft size={28} />
                 </div>
                 <h4 className="text-xl font-black text-[#0B2C3D] mb-4">آلية الاسترداد</h4>
                 <p className="text-sm text-gray-500 font-bold leading-relaxed">
                    يمكن للأعمال المسجلة في الدولة استرداد ضريبة القيمة المضافة المدفوعة على نفقات أعمالهم عبر الإقرار الضريبي.
                 </p>
              </div>
           </div>
        </div>

        {/* Sidebar References */}
        <div className="space-y-8">
           <div className="bg-[#0B2C3D] p-8 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -ml-12 -mb-12"></div>
              <h3 className="text-xl font-black mb-8 flex items-center gap-3">
                 <Gavel size={24} className="text-[#C9A24D]" />
                 المرجع القانوني الاتحادي
              </h3>
              <div className="space-y-6">
                 <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] text-gray-400 font-black uppercase mb-2">القانون رقم</p>
                    <p className="text-md font-bold text-blue-100">مرسوم بقانون اتحادي رقم (8) لسنة 2017</p>
                 </div>
                 <button className="w-full bg-[#1FA4A9] text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-white hover:text-[#0B2C3D] transition-all">
                    <ExternalLink size={18} />
                    زيارة موقع الهيئة الاتحادية للضرائب
                 </button>
              </div>
           </div>

           <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                 <div className="w-12 h-12 bg-[#F2F4F6] rounded-2xl flex items-center justify-center text-[#1FA4A9] shadow-inner">
                    <HelpCircle size={28} />
                 </div>
                 <h4 className="text-xl font-black text-[#0B2C3D]">سؤال وجواب</h4>
              </div>
              <div className="space-y-6">
                 <div className="space-y-2">
                    <p className="text-xs font-black text-[#1FA4A9]">هل الرسوم الجمركية تشمل الضريبة؟</p>
                    <p className="text-xs text-gray-500 font-bold leading-relaxed">لا، الرسوم الجمركية هي ضريبة منفصلة تورد للجمارك، بينما الـ VAT تُورد للهيئة الاتحادية للضرائب.</p>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xs font-black text-[#1FA4A9]">هل المسافرين يدفعون ضريبة؟</p>
                    <p className="text-xs text-gray-500 font-bold leading-relaxed">نعم، إذا تجاوزت مشترياتهم حدود الإعفاء الشخصي المحددة بـ 3,000 درهم.</p>
                 </div>
              </div>
           </div>

           <div className="bg-amber-50 p-6 rounded-[2.5rem] border border-amber-100 flex items-start gap-4">
              <AlertCircle className="text-amber-600 shrink-0" size={24} />
              <p className="text-xs text-amber-800 font-bold leading-relaxed italic">
                 تنبيه للمفتش: تأكد من تدقيق الفواتير الصادرة من "المنطقة الحرة" حيث تخضع لضوابط ضريبية خاصة تختلف عن "الإدخال المحلي".
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};
