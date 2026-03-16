
import React, { useState } from 'react';
import { 
  Building2, Users, Scale, FileCheck, History, BarChart, 
  Gavel, Info, ShieldCheck, ChevronLeft, Landmark, 
  Handshake, ScrollText, Banknote, AlertCircle, Bookmark, ExternalLink,
  // Fix: Added missing CheckCircle2 import
  CheckCircle2
} from 'lucide-react';

export const ExecutiveResolution17View: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'competencies' | 'obligations'>('competencies');

  const definitions = [
    { term: "الحكومة", desc: "حكومة دبي." },
    { term: "الهيئة", desc: "الهيئة العامة للمعاشات والتأمينات الاجتماعية المنشأة بموجب القانون الاتحادي رقم (6) لسنة 1999." },
    { term: "الدائرة", desc: "دائرة الموارد البشرية لحكومة دبي." },
    { term: "الجهات الحكومية", desc: "الدوائر الحكومية والهيئات والمؤسسات العامة والمجالس والشركات المملوكة للحكومة." },
    { term: "المؤمن عليه", desc: "الموظف المواطن الذي يعمل لدى الجهة الحكومية وتسري عليه أحكام قانون المعاشات الاتحادي." }
  ];

  const competencies = [
    { id: 1, title: "إشراك الموظفين", desc: "تسجيل الموظفين المواطنين لدى هيئة المعاشات وضمان شمولهم بنظام التأمينات.", icon: Users },
    { id: 2, title: "تحديد راتب الاشتراك", desc: "الاتفاق مع الهيئة على تحديد راتب حساب الاشتراك وفقاً لتوجيهات الحكومة.", icon: Banknote },
    { id: 3, title: "ضم مدد الخدمة", desc: "مراجعة طلبات الموظفين لضم سنوات الخدمة السابقة ومتابعة تكاليفها معهم.", icon: History },
    { id: 4, title: "مراجعة حالات الإنهاء", desc: "التدقيق في أسباب انتهاء الخدمة (استقالة، بلوغ السن، عجز) ومدى استحقاق المعاش.", icon: FileCheck },
    { id: 5, title: "تزويد الهيئة بالمستحقين", desc: "إرسال بيانات الموظفين المستحقين للمعاش أو المكافأة للهيئة بناءً على المستندات الرسمية.", icon: Handshake },
    { id: 6, title: "مراجعة التشريعات", desc: "اقتراح تعديلات على تشريعات المعاشات بالتنسيق مع دائرة الشؤون القانونية.", icon: Gavel },
    { id: 7, title: "دراسات ما بعد التقاعد", desc: "إعداد الدراسات المتصلة ببرامج وخدمات ما بعد التقاعد لدعم المواطنين.", icon: BarChart },
    { id: 8, title: "توفير البيانات والإحصاءات", desc: "التنسيق مع الهيئة لتوفير تقارير دورية وإحصاءات دقيقة عن المؤمن عليهم.", icon: Info },
    { id: 9, title: "تسوية المنازعات", desc: "معالجة وتسوية المنازعات المتعلقة بالاشتراكات والاستحقاقات بالتنسيق مع الجهات القانونية.", icon: Scale }
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Official Header */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <ScrollText className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D] uppercase tracking-widest">قرار المجلس التنفيذي رقم (17) لسنة 2013</span>
          </div>
          <h1 className="text-4xl font-black text-[#0B2C3D] mb-3">تنظيم العمل بين حكومة دبي وهيئة المعاشات</h1>
          <p className="text-gray-500 text-lg max-w-3xl font-medium leading-relaxed">
            القرار المحدد لاختصاصات دائرة الموارد البشرية كجهة وحيدة مسؤولة عن التنسيق مع الهيئة العامة للمعاشات.
          </p>
        </div>
        
        <div className="flex bg-white p-2 rounded-3xl shadow-xl border border-gray-100 shrink-0 flex-wrap justify-center">
          {[
            { id: 'competencies', label: 'اختصاصات الدائرة', icon: Gavel },
            { id: 'obligations', label: 'التزامات الجهات', icon: AlertCircle },
            { id: 'intro', label: 'التعريفات', icon: Bookmark }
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

      {activeTab === 'competencies' && (
        <div className="animate-fade-in space-y-12">
          <div className="bg-[#0B2C3D] rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-[#C9A24D] border border-white/10 shrink-0 shadow-inner">
                   <ShieldCheck size={40} />
                </div>
                <div>
                   <h3 className="text-2xl font-black mb-3 text-[#C9A24D]">حصرية الاختصاص الميداني</h3>
                   <p className="text-blue-100/70 font-bold text-lg leading-relaxed">
                     بموجب المادة (2)، ينحصر بالدائرة دون غيرها مهمة متابعة كافة الشؤون المتعلقة بالمؤمن عليهم (المواطنين) لدى هيئة المعاشات.
                   </p>
                </div>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {competencies.map((comp) => (
              <div key={comp.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full border-b-4 border-transparent hover:border-b-[#1FA4A9]">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner text-[#1FA4A9] group-hover:bg-[#1FA4A9] group-hover:text-white transition-all">
                  <comp.icon size={32} />
                </div>
                <h3 className="text-xl font-black text-[#0B2C3D] mb-4">{comp.title}</h3>
                <p className="text-gray-400 font-bold text-sm leading-relaxed mb-6 flex-1">{comp.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-black text-[#C9A24D] uppercase">
                   <div className="w-6 h-6 rounded-full bg-[#C9A24D]/10 flex items-center justify-center">{comp.id}</div>
                   نص المادة (2)
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'obligations' && (
        <div className="animate-fade-in max-w-4xl mx-auto">
           <div className="bg-white rounded-[4rem] p-12 shadow-2xl border-l-[15px] border-l-red-500 relative overflow-hidden flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-red-50 rounded-[2rem] flex items-center justify-center text-red-500 mb-8 shadow-inner">
                 <AlertCircle size={48} />
              </div>
              <h2 className="text-3xl font-black text-[#0B2C3D] mb-6">التزامات الجهات الحكومية</h2>
              <p className="text-xl text-[#0B2C3D] font-bold leading-relaxed mb-12 max-w-2xl">
                 نصت المادة (3) صراحة على ما يلي:
              </p>
              
              <div className="bg-red-50 p-10 rounded-[3rem] border border-red-100 italic font-black text-2xl text-red-900 leading-[2.5] shadow-inner">
                 "يجب على الجهات الحكومية عدم اتخاذ أي إجراء يتعلق بشؤون المؤمن عليهم مع الهيئة إلا من خلال الدائرة وبالتنسيق المسبق معها."
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-right">
                 <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                    <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                    <p className="text-xs font-bold text-gray-600">منع تضارب البيانات في حسابات الاشتراك.</p>
                 </div>
                 <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-4">
                    <CheckCircle2 className="text-green-500 shrink-0" size={20} />
                    <p className="text-xs font-bold text-gray-600">توحيد المرجعية القانونية أمام هيئة المعاشات الاتحادية.</p>
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'intro' && (
        <div className="animate-fade-in grid md:grid-cols-2 gap-10 items-start">
           <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-black text-[#0B2C3D] mb-8 flex items-center gap-4">
                 <Bookmark size={28} className="text-[#C9A24D]" />
                 التعريفات الجوهرية
              </h3>
              <div className="space-y-6">
                 {definitions.map((def, idx) => (
                   <div key={idx} className="flex flex-col gap-1 border-b border-gray-50 pb-4 last:border-0">
                      <span className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest">{def.term}</span>
                      <p className="text-sm font-bold text-gray-600">{def.desc}</p>
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-8">
              <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white shadow-xl flex flex-col items-center text-center">
                 <Landmark size={48} className="text-[#C9A24D] mb-6" />
                 <h4 className="text-xl font-black mb-4">النشر والسريان</h4>
                 <p className="text-blue-100/60 font-medium leading-relaxed">
                   نُشر هذا القرار في الجريدة الرسمية بتاريخ <span className="text-white font-black">15 يوليو 2013</span>، وعمل به بعد ثلاثة أشهر من تاريخ النشر.
                 </p>
              </div>

              <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 flex items-start gap-6">
                 <Info className="text-[#1FA4A9] shrink-0" size={24} />
                 <p className="text-xs text-blue-900 font-bold leading-relaxed italic">
                   تنبيه للمفتش الجمركي: شؤون التقاعد والمعاشات للموظفين المواطنين هي مسؤولية دائرة الموارد البشرية حصراً، ويجب توجيه الاستفسارات الميدانية في هذا الشأن إليها مباشرة.
                 </p>
              </div>

              <button className="w-full bg-[#1FA4A9] text-white py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 shadow-xl hover:bg-[#188b8f] transition-all">
                 <ExternalLink size={20} />
                 تحميل نص القرار كاملاً (PDF)
              </button>
           </div>
        </div>
      )}

      {/* Footer Official Seal */}
      <div className="mt-16 flex justify-center opacity-20 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <div className="flex flex-col items-center">
            <div className="w-32 h-32 border-8 border-double border-gray-400 rounded-full flex items-center justify-center">
               <Building2 size={64} className="text-gray-500" />
            </div>
            <p className="text-[10px] mt-4 font-black uppercase tracking-[0.5em] text-gray-500">Government of Dubai Official Regulation</p>
         </div>
      </div>

    </div>
  );
};
