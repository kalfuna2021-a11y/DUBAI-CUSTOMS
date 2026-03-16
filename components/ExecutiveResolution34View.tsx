
import React, { useState } from 'react';
import { 
  Stethoscope, Calendar, Clock, Banknote, ShieldCheck, 
  AlertCircle, ChevronLeft, Info, FileText, Scale, 
  ArrowRightLeft, Users, Timer, Landmark, CheckCircle2,
  Bookmark, ExternalLink, Zap, Gavel, HeartPulse
} from 'lucide-react';

export const ExecutiveResolution34View: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'rules' | 'salary' | 'termination' | 'hours'>('rules');

  const sickLeaveRules = [
    {
      title: "بدون تقرير طبي",
      condition: "يومي عمل كحد أقصى في المرة الواحدة",
      limit: "6 أيام عمل في السنة الواحدة",
      icon: Clock,
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "بتقرير طبي (جهة طبية)",
      condition: "من 2 إلى 5 أيام متصلة، أو من 6 إلى 15 يوماً منفصلة",
      limit: "تتطلب تقريراً من جهة طبية رسمية معتمدة",
      icon: FileText,
      color: "bg-[#1FA4A9]/10 text-[#1FA4A9]"
    },
    {
      title: "بتقرير اللجنة الطبية",
      condition: "إذا تجاوزت المدد السابقة",
      limit: "يجب عرض الحالة على اللجنة الطبية المختصة",
      icon: ShieldCheck,
      color: "bg-[#C9A24D]/10 text-[#C9A24D]"
    }
  ];

  const salaryDetails = [
    {
      type: "موظف مواطن",
      period1: "السنة الأولى",
      salary1: "راتب شامل كامل",
      period2: "ما بعد السنة الأولى",
      salary2: "راتب إجمالي (بدول العلاوات المرتبطة بالوظيفة)",
      note: "يستمر الراتب كاملاً في حال إصابة عمل أو مرض مهني"
    },
    {
      type: "موظف غير مواطن",
      period1: "3 أشهر أولى",
      salary1: "راتب شامل كامل",
      period2: "3 أشهر ثانية",
      salary2: "75% من الراتب الشامل",
      period3: "ما بعد ذلك",
      salary3: "راتب أساسي فقط",
      note: "يستحق الراتب الشامل كاملاً في حال إصابة عمل أو مرض مهني"
    }
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Official Header */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <Gavel className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-black text-[#0B2C3D] uppercase tracking-widest">تحديثات تشريعية: قرار 34 / 2024</span>
          </div>
          <h1 className="text-4xl font-black text-[#0B2C3D] mb-3">تعديل نظام الإجازات المرضية</h1>
          <p className="text-gray-500 text-lg max-w-3xl font-medium leading-relaxed">
            القرار المعدل للمادة (80) من قانون الموارد البشرية لحكومة دبي رقم (8) لسنة 2018، والنافذ من تاريخ نشره في يونيو 2024.
          </p>
        </div>
        
        <div className="flex bg-white p-2 rounded-3xl shadow-xl border border-gray-100 shrink-0 flex-wrap justify-center">
          {[
            { id: 'rules', label: 'قواعد الإجازة', icon: Stethoscope },
            { id: 'salary', label: 'الرواتب والبدلات', icon: Banknote },
            { id: 'hours', label: 'تخفيض الساعات', icon: Timer },
            { id: 'termination', label: 'إنهاء الخدمة', icon: AlertCircle }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-2xl text-[11px] font-black transition-all flex items-center gap-2 m-1 ${activeTab === tab.id ? 'bg-[#0B2C3D] text-[#C9A24D] shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
            >
              <tab.icon size={16} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'rules' && (
        <div className="animate-fade-in space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sickLeaveRules.map((rule, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner ${rule.color}`}>
                  <rule.icon size={32} />
                </div>
                <h3 className="text-xl font-black text-[#0B2C3D] mb-4">{rule.title}</h3>
                <p className="text-[#1FA4A9] font-black text-sm mb-4 leading-relaxed">{rule.condition}</p>
                <p className="text-gray-400 font-bold text-xs leading-relaxed mt-auto">{rule.limit}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#0B2C3D] rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-[#C9A24D] border border-white/10 shrink-0 shadow-inner">
                   <Info size={40} />
                </div>
                <div>
                   <h3 className="text-2xl font-black mb-3 text-[#C9A24D]">مدة الإجازة المرضية المعتمدة</h3>
                   <p className="text-blue-100/70 font-bold text-lg leading-relaxed">
                     تعتمد اللجنة الطبية الإجازة للمدة التي تراها ضرورية، بحد أقصى <span className="text-white underline font-black">سنة واحدة للمواطن</span> و <span className="text-white underline font-black">3 أشهر لغير المواطن</span>.
                   </p>
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'salary' && (
        <div className="animate-fade-in grid md:grid-cols-2 gap-10">
          {salaryDetails.map((detail, idx) => (
            <div key={idx} className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100 flex flex-col relative overflow-hidden group hover:shadow-2xl transition-all">
               <div className={`absolute top-0 right-0 w-2 h-full ${idx === 0 ? 'bg-[#C9A24D]' : 'bg-[#1FA4A9]'}`}></div>
               <div className="flex items-center gap-6 mb-10">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${idx === 0 ? 'bg-[#C9A24D]/10 text-[#C9A24D]' : 'bg-[#1FA4A9]/10 text-[#1FA4A9]'}`}>
                    <Users size={32} />
                  </div>
                  <h2 className="text-3xl font-black text-[#0B2C3D]">{detail.type}</h2>
               </div>
               
               <div className="space-y-8 flex-1">
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group-hover:bg-white transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{detail.period1}</p>
                     <p className="text-xl font-black text-[#0B2C3D]">{detail.salary1}</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group-hover:bg-white transition-all">
                     <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{detail.period2}</p>
                     <p className="text-xl font-black text-[#0B2C3D]">{detail.salary2}</p>
                  </div>
                  {detail.period3 && (
                    <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 group-hover:bg-white transition-all">
                       <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">{detail.period3}</p>
                       <p className="text-xl font-black text-[#0B2C3D]">{detail.salary3}</p>
                    </div>
                  )}
               </div>

               <div className="mt-10 p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-start gap-4">
                  <HeartPulse size={24} className="text-[#1FA4A9] shrink-0" />
                  <p className="text-xs text-blue-900 font-bold leading-relaxed italic">{detail.note}</p>
               </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'hours' && (
        <div className="animate-fade-in max-w-4xl mx-auto">
           <div className="bg-white rounded-[4rem] p-12 shadow-2xl border border-gray-100 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#1FA4A9]"></div>
              <div className="w-24 h-24 bg-blue-50 rounded-[2rem] flex items-center justify-center text-[#1FA4A9] mb-8 shadow-inner">
                 <Timer size={48} />
              </div>
              <h2 className="text-3xl font-black text-[#0B2C3D] mb-6">تخفيض ساعات العمل لأسباب صحية</h2>
              <p className="text-lg text-gray-500 font-bold leading-relaxed mb-12 max-w-2xl">
                بناءً على توصية اللجنة الطبية، يجوز تخفيض ساعات العمل للموظف الذي يعاني من حالة صحية تستدعي ذلك.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                 <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex flex-col items-center gap-4">
                    <CheckCircle2 className="text-green-500" size={32} />
                    <h4 className="font-black text-[#0B2C3D]">الحد الأدنى للساعات</h4>
                    <p className="text-2xl font-black text-[#1FA4A9]">5 ساعات عمل يومياً</p>
                 </div>
                 <div className="p-8 bg-gray-50 rounded-[2.5rem] border border-gray-100 flex flex-col items-center gap-4">
                    <History className="text-[#C9A24D]" size={32} />
                    <h4 className="font-black text-[#0B2C3D]">المراجعة الدورية</h4>
                    <p className="text-2xl font-black text-[#C9A24D]">كل 3 أشهر</p>
                 </div>
              </div>
              
              <div className="mt-12 p-8 bg-amber-50 rounded-3xl border border-amber-100 flex items-start gap-4 text-right">
                 <AlertCircle className="text-amber-600 shrink-0" size={24} />
                 <p className="text-sm text-amber-900 font-bold leading-relaxed">
                    تقوم اللجنة الطبية بمراجعة الحالة كل 3 أشهر وإعداد تقرير طبي مفصل يوضح مدى تحسن الحالة أو حاجتها للاستمرار في الساعات المخفضة.
                 </p>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'termination' && (
        <div className="animate-fade-in space-y-10">
           <div className="bg-white rounded-[4rem] p-12 shadow-2xl border-l-[15px] border-l-red-500 relative">
              <h3 className="text-3xl font-black text-[#0B2C3D] mb-10 flex items-center gap-4">
                 <AlertCircle className="text-red-500" size={40} />
                 إنهاء الخدمة لأسباب طبية
              </h3>
              
              <div className="space-y-8">
                 <div className="flex gap-8 items-start">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center font-black shrink-0 shadow-sm">1</div>
                    <div>
                       <h4 className="text-xl font-black text-[#0B2C3D] mb-3">الموظف غير المواطن</h4>
                       <p className="text-gray-500 font-bold leading-relaxed">
                         إذا تبين عدم لياقته الطبية أو عدم إمكانية الشفاء، يجوز تمديد الإجازة لـ <span className="text-red-600 font-black">9 أشهر إضافية</span> كحد أقصى. وفي حال عدم الشفاء، تُنهى الخدمة مع منح فترة إشعار لمدة شهرين براتب شامل.
                       </p>
                    </div>
                 </div>
                 
                 <div className="flex gap-8 items-start">
                    <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center font-black shrink-0 shadow-sm">2</div>
                    <div>
                       <h4 className="text-xl font-black text-[#0B2C3D] mb-3">الموظف المواطن</h4>
                       <p className="text-gray-500 font-bold leading-relaxed">
                         في حال عدم الشفاء بعد سنة واحدة، يجوز تمديد الإجازة بناءً على تقرير الهيئة العامة للمعاشات. وإذا لم يتم التمديد، تُنهى الخدمة لأسباب طبية بقرار من اللجنة الطبية.
                       </p>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-6">
                 <Landmark size={48} className="text-[#C9A24D]" />
                 <div>
                    <h4 className="text-2xl font-black">إخطار الدائرة</h4>
                    <p className="text-blue-100/60 font-bold">يجب إخطار الدائرة رسمياً بالإجازة خلال 5 أيام عمل من تاريخ منحها.</p>
                 </div>
              </div>
              <button className="bg-[#C9A24D] text-[#0B2C3D] px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all">
                تحميل نص المادة المحدثة
              </button>
           </div>
        </div>
      )}

      {/* Footer Official Seal */}
      <div className="mt-16 flex justify-center opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <div className="flex flex-col items-center">
            <div className="w-32 h-32 border-8 border-double border-gray-400 rounded-full flex items-center justify-center">
               <Landmark size={64} className="text-gray-500" />
            </div>
            <p className="text-[10px] mt-4 font-black uppercase tracking-[0.5em] text-gray-500">Government of Dubai Official Amendment</p>
         </div>
      </div>

    </div>
  );
};
