import React, { useState } from 'react';
import { 
  TrendingUp, BarChart3, Target, Award, Users, Info, 
  ChevronLeft, Gavel, Scale, History, ShieldCheck, 
  Search, BookOpen, AlertCircle, Sparkles, CheckCircle2,
  Clock, ArrowRightLeft, Landmark, ListChecks, Fingerprint,
  Zap, PieChart, Timer, AlertTriangle,
  // Fix: Added missing icon imports
  RefreshCw, UserCheck
} from 'lucide-react';

export const PerformanceManagementView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'stages' | 'levels' | 'appeals'>('stages');

  const systemStages = [
    { title: "تخطيط الأداء", date: "يناير - فبراير", icon: Target, desc: "إعداد ميثاق الأداء وتحديد الأهداف الذكية والكفاءات السلوكية." },
    { title: "المراجعة الدورية", date: "طوال العام / يونيو", icon: History, desc: "جلسات التوجيه والإرشاد وقياس نسبة التقدم في المهام الموكلة." },
    { title: "التقييم النهائي", date: "ديسمبر - يناير", icon: ListChecks, desc: "مراجعة النتائج النهائية ومناقشتها مع الموظف واعتمادها." },
    { title: "ضبط النسب", date: "يناير - فبراير", icon: Scale, desc: "موازنة نتائج التقييم بما يتوافق مع أداء الدائرة العام." },
    { title: "المكافأة والتقدير", icon: Award, desc: "منح المكافآت والحوافز بناءً على مستويات الإنجاز والتميز." }
  ];

  const evalLevels = [
    { score: 5, label: "يتجاوز التوقعات بشكل ملموس", percentage: "1-5%", color: "bg-green-600", detail: "أداء استثنائي وإنجازات تفوق الأهداف المتفق عليها بنسبة لا تقل عن 120%." },
    { score: 4, label: "يتجاوز التوقعات", percentage: "10-15%", color: "bg-green-500", detail: "أداء متميز يحقق كافة الأهداف بنسب تتراوح بين 106% إلى 119%." },
    { score: 3, label: "يفي بالتوقعات", percentage: "50-70%", color: "bg-blue-600", detail: "أداء مستقر يحقق كافة المهام بانتظام بنسبة 100% إلى 105%." },
    { score: 2, label: "يفي بمعظم التوقعات", percentage: "5-10%", color: "bg-amber-500", detail: "أداء يحقق 75% إلى 99% من الأهداف ويحتاج لبعض التطوير." },
    { score: 1, label: "لا يفي بالتوقعات", percentage: "2-5%", color: "bg-red-600", detail: "أداء لا يحقق نسب الإنجاز المطلوبة ويستوجب خطة تحسين فورية." }
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      {/* Official Header */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#A11A1B] bg-opacity-10 px-6 py-2 rounded-full border border-[#A11A1B] border-opacity-20 shadow-sm">
            <Landmark className="text-[#A11A1B]" size={20} />
            <span className="text-sm font-bold text-[#A11A1B] uppercase tracking-widest">الدليل الإجرائي لنظام إدارة الأداء</span>
          </div>
          <h1 className="text-4xl font-black text-[#0B2C3D] mb-3">إدارة أداء موظفي حكومة دبي</h1>
          <p className="text-gray-500 text-lg max-w-3xl font-medium leading-relaxed">
            المنظومة الرقمية الموحدة لتحقيق التطور الشخصي والوظيفي وضمان التميز في الأداء الحكومي.
          </p>
        </div>
        
        <div className="flex bg-white p-2 rounded-3xl shadow-xl border border-gray-100 shrink-0 flex-wrap justify-center">
          {[
            { id: 'stages', label: 'دورة الأداء', icon: RefreshCw },
            { id: 'levels', label: 'مستويات التقييم', icon: BarChart3 },
            { id: 'appeals', label: 'نظام التظلمات', icon: Gavel },
            { id: 'intro', label: 'الأهداف والرسالة', icon: Info }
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

      {activeTab === 'stages' && (
        <div className="animate-fade-in space-y-12">
          <div className="relative">
             <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden lg:block"></div>
             <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
                {systemStages.map((stage, i) => (
                  <div key={i} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col items-center text-center">
                     <div className="w-16 h-16 bg-[#F2F4F6] rounded-2xl flex items-center justify-center text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-[#C9A24D] transition-all mb-6 shadow-inner">
                        <stage.icon size={32} />
                     </div>
                     <h4 className="text-lg font-black text-[#0B2C3D] mb-2">{stage.title}</h4>
                     {stage.date && <span className="text-[10px] font-black text-[#1FA4A9] bg-[#1FA4A9]/10 px-3 py-1 rounded-full mb-4">{stage.date}</span>}
                     <p className="text-xs text-gray-400 font-bold leading-relaxed">{stage.desc}</p>
                  </div>
                ))}
             </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
             <div className="bg-[#0B2C3D] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="relative z-10">
                   <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-[#C9A24D]">
                      <Target size={32} /> صياغة الأهداف الذكية (SMART)
                   </h3>
                   <div className="grid grid-cols-1 gap-4">
                      {[
                        { l: "S", t: "محدد (Specific)", d: "هدف واضح ومباشر يفهمه الجميع." },
                        { l: "M", t: "قابل للقياس (Measurable)", d: "يمكن تتبعه كمياً أو نوعياً." },
                        { l: "A", t: "قابل للتطبيق (Actionable)", d: "هدف واقعي وممكن الإنجاز." },
                        { l: "R", t: "واقعي (Realistic)", d: "يتناسب مع الموارد والمهارات المتاحة." },
                        { l: "T", t: "محدد زمنياً (Time-bound)", d: "له إطار زمني محدد للانتهاء." }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors">
                           <span className="text-2xl font-black text-[#C9A24D] w-8">{item.l}</span>
                           <div>
                              <p className="text-sm font-black">{item.t}</p>
                              <p className="text-[10px] text-blue-100/50 font-bold">{item.d}</p>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
             </div>

             <div className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                   <h3 className="text-2xl font-black text-[#0B2C3D] mb-6">توزيع درجات التقييم</h3>
                   <p className="text-gray-400 font-bold text-sm leading-relaxed mb-10">
                      يتم توزيع تقييمات الموظفين بناءً على "منحنى التوزيع الطبيعي" لضمان العدالة والشفافية وتمييز الكفاءات العالية.
                   </p>
                   <div className="space-y-6">
                      {evalLevels.slice(0, 3).map((l, i) => (
                        <div key={i} className="space-y-2">
                           <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                              <span className="text-gray-400">{l.label}</span>
                              <span className="text-[#1FA4A9]">{l.percentage}</span>
                           </div>
                           <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                              <div className={`h-full ${l.color}`} style={{ width: l.percentage.split('-')[1] }}></div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
                <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100 mt-8 flex items-start gap-4">
                   <Zap size={24} className="text-[#1FA4A9] shrink-0" />
                   <p className="text-[11px] text-blue-900 font-bold italic leading-relaxed">تذكر: التزامك بمراجعة الأداء طوال العام يسهل عملية التقييم النهائي ويقلل من فرص التظلمات.</p>
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'levels' && (
        <div className="animate-fade-in space-y-8">
           <div className="grid grid-cols-1 gap-6">
              {evalLevels.map((level) => (
                <div key={level.score} className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col md:flex-row items-center gap-10">
                   <div className={`w-24 h-24 ${level.color} rounded-[2rem] flex flex-col items-center justify-center text-white shadow-lg shrink-0 group-hover:scale-110 transition-transform`}>
                      <span className="text-4xl font-black">{level.score}</span>
                      <span className="text-[8px] font-black uppercase">الدرجة</span>
                   </div>
                   <div className="flex-1 text-center md:text-right">
                      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-3">
                         <h3 className="text-2xl font-black text-[#0B2C3D]">{level.label}</h3>
                         <span className={`px-4 py-1 rounded-full text-[10px] font-black text-white ${level.color} opacity-80 shadow-sm uppercase tracking-widest`}>نسبة التوزيع: {level.percentage}</span>
                      </div>
                      <p className="text-lg text-gray-500 font-bold leading-relaxed">{level.detail}</p>
                   </div>
                   <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 shadow-inner">
                      <ChevronLeft size={32} />
                   </div>
                </div>
              ))}
           </div>
        </div>
      )}

      {activeTab === 'appeals' && (
        <div className="animate-fade-in max-w-4xl mx-auto bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-100 flex flex-col">
           <div className="p-12 bg-[#0B2C3D] text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              <div className="relative z-10 flex items-center gap-8">
                 <div className="w-20 h-20 bg-white/10 rounded-[2.5rem] flex items-center justify-center border border-white/10 text-[#C9A24D]">
                    <Gavel size={48} />
                 </div>
                 <div>
                    <h2 className="text-3xl font-black">نظام التظلم على نتيجة التقييم</h2>
                    <p className="text-blue-100/60 font-bold text-lg italic">حق الموظف مكفول بموجب القانون</p>
                 </div>
              </div>
           </div>
           
           <div className="p-12 md:p-20 space-y-16">
              {[
                { t: "1. محاولة الحل الودي", d: "يسعى الرئيس المباشر لحل أي خلاف خلال (10) أيام عمل من تاريخ إخطار الموظف بالنتيجة.", i: Sparkles, color: "text-blue-500" },
                { t: "2. التظلم للمدير المراجع", d: "في حال عدم التوصل لحل، يرفع الموظف تظلماً خطياً خلال (2) يوم عمل.", i: UserCheck, color: "text-[#1FA4A9]" },
                { t: "3. لجنة التظلمات والشكاوى", d: "في حال رفض تظلم المدير المراجع، يحق للموظف الرفع للجنة التظلمات خلال (5) أيام عمل.", i: Gavel, color: "text-[#C9A24D]" },
                { t: "4. لجنة التظلمات المركزية", d: "المستوى الأخير للتظلم خلال (14) يوم عمل من قرار لجنة الدائرة.", i: Landmark, color: "text-red-500" }
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-8 relative group">
                   {i < 3 && <div className="absolute top-16 right-7 w-1 h-24 bg-gray-100"></div>}
                   <div className={`w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform ${step.color}`}>
                      <step.i size={28} />
                   </div>
                   <div className="flex-1 pt-2">
                      <h4 className="text-xl font-black text-[#0B2C3D] mb-3">{step.t}</h4>
                      <p className="text-lg text-gray-500 font-bold leading-relaxed">{step.d}</p>
                   </div>
                </div>
              ))}

              <div className="pt-10 border-t border-gray-100 bg-amber-50 rounded-3xl p-8 flex items-start gap-6 border border-amber-100 shadow-inner">
                 <AlertTriangle size={32} className="text-amber-600 shrink-0" />
                 <div>
                    <h5 className="text-lg font-black text-amber-900 mb-2">تنبيه قانوني هام</h5>
                    <p className="text-sm text-amber-800 font-bold leading-relaxed">
                       عدم التزام الموظف بالتوقيع على تقرير تقييم الأداء لا يؤثر على سريان النتيجة، حيث أن التوقيع يمثل فقط إقراراً بالعلم بالنتيجة وليس بالضرورة الموافقة عليها.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'intro' && (
        <div className="animate-fade-in max-w-4xl mx-auto space-y-12">
          <div className="bg-white rounded-[4rem] p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
             <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-[#A11A1B] bg-opacity-10 rounded-full flex items-center justify-center text-[#A11A1B] mb-8">
                   <ShieldCheck size={48} />
                </div>
                <h2 className="text-3xl font-black text-[#0B2C3D] mb-10 leading-relaxed italic">
                  "إن نجاحنا يعتمد على اقتباسنا وامتثالنا لقيمنا ومبادئنا المؤسسية واتباعنا لتوجيهات حكومتنا الرشيدة والعمل بكل مهنية وانتماء وتفاني"
                </h2>
                <div className="h-1 w-24 bg-[#C9A24D] mb-4"></div>
                <p className="text-xl font-black text-[#0B2C3D]">حكومة دبي</p>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">نظام إدارة الأداء - الإصدار الأول 2019</p>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             {[
               { t: "زيادة الإنتاجية", d: "الارتقاء بأداء الدائرة بما يضمن تحقيق الكفاءة العالية للأداء الحكومي العام.", icon: TrendingUp },
               { t: "ترسيخ الثقافة", icon: Users, d: "تعزيز ثقافة الأداء وربط الأهداف الفردية للموظف بالأهداف الاستراتيجية للدائرة." },
               { t: "التوجيه المستمر", icon: Timer, d: "تحسين الأداء الفردي من خلال منهجية التوجيه والإرشاد طوال العام." },
               { t: "الجدارة والاستحقاق", icon: Award, d: "إيجاد بيئة عمل تعتمد التطور الوظيفي والمكافأة على أساس الاستحقاق." }
             ].map((item, i) => (
               <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 flex gap-6 group hover:shadow-lg transition-all">
                  <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1FA4A9] shrink-0 group-hover:bg-[#1FA4A9] group-hover:text-white transition-all">
                     <item.icon size={24} />
                  </div>
                  <div>
                     <h4 className="text-lg font-black text-[#0B2C3D] mb-2">{item.t}</h4>
                     <p className="text-xs text-gray-500 font-bold leading-relaxed">{item.d}</p>
                  </div>
               </div>
             ))}
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <div className="mt-16 flex flex-col items-center justify-center opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <div className="w-48 h-12 bg-[#0B2C3D] rounded-xl flex items-center justify-center p-2 mb-4">
            <span className="text-white font-black text-xs tracking-widest">DUBAI GOVERNMENT</span>
         </div>
         <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.5em]">Dubai Government Human Resources Department</p>
      </div>

    </div>
  );
};
