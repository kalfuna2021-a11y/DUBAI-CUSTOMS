
import React, { useState } from 'react';
import { 
  Scale, ShieldCheck, AlertCircle, Search, ChevronLeft, Gavel, 
  Users, Info, FileText, Ban, Clock, LogOut, Award, Heart, 
  Sparkles, Globe, MessageSquare, Lock, ShieldAlert, Zap, 
  CheckCircle2, Anchor, Landmark, Eye, Fingerprint, Trash2, 
  Handshake, HardHat, Box, ScrollText, Quote, UserCheck, Star,
  Smartphone, BookOpen, Smile, Megaphone, Shield, ExternalLink, Download
} from 'lucide-react';

interface ValueCard {
  title: string;
  desc: string;
  icon: any;
  color: string;
}

export const CodeOfConductView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'intro' | 'values' | 'pledges' | 'ethics'>('values');
  const [activeEthic, setActiveEthic] = useState<number>(0);
  const [pledgeType, setPledgeType] = useState<'employee' | 'manager' | 'senior'>('employee');

  const coreValues: ValueCard[] = [
    { title: "النزاهة", desc: "ابتعاد الموظف عن الشبهات، والتصرف بعيداً عن الأهواء والمصالح الشخصية.", icon: ShieldCheck, color: "text-blue-600" },
    { title: "الصدق والأمانة", desc: "أن يكون الموظف واضحاً وصريحاً في تعاملاته، ويؤدي عمله بدقة ومهارة وإخلاص.", icon: UserCheck, color: "text-[#C9A24D]" },
    { title: "الموضوعية", desc: "أن يؤدي الموظف واجباته الوظيفية بحيادية ومهنية دون تحيز أو مجاملة.", icon: Scale, color: "text-purple-600" },
    { title: "العدالة والمساواة", desc: "التعامل بشكل عادل ومتساوٍ مع الجميع وتوفير فرص مهنية متكافئة دون محاباة.", icon: Landmark, color: "text-red-500" },
    { title: "تبادل المعرفة", desc: "تبادل المهارات والمعارف والتجارب مع الزملاء وفق نظم جهة العمل.", icon: BookOpen, color: "text-[#1FA4A9]" },
    { title: "روح الفريق", desc: "العمل بروح الفريق الواحد وتشجيع التكامل والتكاتف في تأدية المهام.", icon: Users, color: "text-orange-500" },
    { title: "الإتقان", desc: "أداء المهام الوظيفية وفقاً لأعلى مستويات الدقة والتميز والإبداع.", icon: Award, color: "text-green-600" },
    { title: "بث الطاقة الإيجابية", desc: "الابتعاد عن السلبية والمساهمة في خلق بيئة عمل متفائلة ومحفزة للإنجاز.", icon: Smile, color: "text-yellow-500" }
  ];

  const pledges = {
    employee: [
      "الالتزام بكافة التشريعات السارية في الدولة والإمارة واللوائح المعتمدة.",
      "التصرف بأسلوب يعزز ويحافظ على سمعة الحكومة والجهة الحكومية.",
      "المحافظة على الموارد العامة وعدم استغلالها للأغراض الخاصة.",
      "عدم تعريض الأنظمة أو الشبكات الإلكترونية للضرر أو الاختراق.",
      "السعي نحو أعلى المعايير الأخلاقية في العمل.",
      "اتباع أوامر المسؤول المباشر بما لا يتنافى مع التشريعات.",
      "معاملة الرؤساء والزملاء بلباقة واحترام حقوقهم.",
      "تقديم خدمات ذات جودة متميزة بأسلوب مهني يتسم بالود.",
      "الامتناع عن قبول هدايا ذات قيمة مادية ما لم تكن رمزية.",
      "المحافظة على المظهر العام والظهور بملابس لائقة ومحتشمة.",
      "عدم طلب أو قبول الرشاوى أو استغلال المنصب للمنافع الشخصية.",
      "تكريس أوقات الدوام الرسمي للقيام بمهام وواجبات الوظيفة."
    ],
    manager: [
      "الالتزام بأعلى معايير السلوك الأخلاقي والظهور كقدوة حسنة.",
      "بث الإيجابية بين الموظفين وغرس الاحترام والتعاون المتبادل.",
      "تطبيق القوانين والقرارات والأنظمة بعدالة وإنصاف.",
      "استكشاف المواهب ودعمها وتشجيع الموظفين على الابتكار.",
      "العمل على تطوير وتنمية مهارات الموظفين بالتعلم المستمر.",
      "التواصل المستمر مع الموظفين بطريقة متجددة ومبتكرة.",
      "السعي لحل شكاوى الموظفين وإيجاد الحلول المناسبة لها.",
      "إدارة فرق العمل بشكل فعال وبروح الفريق الواحد."
    ],
    senior: [
      "مراعاة الاختلافات الفردية والتنوع الثقافي للموظفين.",
      "توفير بيئة عمل آمنة وعادلة وخالية من التمييز.",
      "الابتعاد عن المساس بحقوق الموظفين.",
      "تشجيع الموظفين على المبادرة لحل المشكلات.",
      "توعية وتثقيف الموظفين بكل ما تنص عليه هذه الوثيقة.",
      "ضمان وجود سياسات واضحة لتحسين الأداء ورفع الكفاءة.",
      "توفير آليات للإبلاغ ورفع التظلمات من الموظفين.",
      "الالتزام بالشفافية والنزاهة المطلقة عند اتخاذ القرارات."
    ]
  };

  const ethicsSections = [
    {
      title: "الولاء والانتماء للوطن",
      icon: Landmark,
      what: "الالتزام بالإخلاص والولاء للوطن، وعدم الإساءة لرموزه، والتقيد بالدستور، وتمثيل الدولة بصورة مشرفة.",
      why: "من أجل تحقيق الرفعة والازدهار للوطن رد الجميل، وأن يكون الوطن دائماً في المركز الأول.",
      how: "ترسيخ الانتماء وتعميق الارتباط بكل ما يرمز إليه الوطن من قيم وقوانين، والحرص على حمايته من المخاطر."
    },
    {
      title: "التصريحات الإعلامية والتواصل الاجتماعي",
      icon: Megaphone,
      what: "عدم مخالفة التشريعات عند استخدام شبكات التواصل، وعدم استخدام الشعارات الرسمية لأغراض خاصة دون موافقة.",
      why: "للظهور بصورة مشرفة تعكس أخلاقيات الوظيفة الحكومية وتبرز الأخلاق الحميدة التي يتحلى بها موظفو دبي.",
      how: "الامتناع عن إبداء أي تصريحات سلبية تتعلق بقرارات أو مشاريع الحكومة، وتعزيز الرقابة الذاتية."
    },
    {
      title: "التعامل مع متلقي الخدمة",
      icon: Handshake,
      what: "احترام حقوق ومصالح متلقي الخدمة، التعامل بمهنية وحيادية، وإعطاء الأولوية لذوي الهمم وكبار المواطنين.",
      why: "لتلبية احتياجات المتعاملين بأمانة وبالسرعة المطلوبة، وإسعاد متلقي الخدمة وتحقيق الريادة.",
      how: "من خلال تقديم خدمات متميزة تتجاوز التوقعات، والالتزام بالهندام المهني ووضع شارة التعريف."
    },
    {
      title: "الخصوصية وسرية المعلومات",
      icon: Lock,
      what: "عدم الإفصاح عن أي معلومات سرية خطية أو شفهية، والالتزام بالحفاظ عليها حتى بعد ترك العمل.",
      why: "من أجل الحفاظ على خصوصية الجهة الحكومية وعدم إفشاء الأسرار الوظيفية والتعامل بسرية تامة.",
      how: "حماية الخصوصية في كل ما يتعلق بالرسائل والتقارير والاتفاقيات، وعدم استخدامها لتحقيق مكاسب شخصية."
    },
    {
      title: "عدم تضارب المصالح",
      icon: ShieldAlert,
      what: "عدم الاشتراك في قرارات رسمية تؤثر في نجاح مورد أو متعهد يكون الموظف شريكاً فيه، أو منح مزايا للأقارب.",
      why: "لتعزيز ثقة المتعاملين بالجهة الحكومية وترسيخ مبدأ الشفافية والمساءلة والنزاهة.",
      how: "بتجنب أي تضارب بين المصالح الوظيفية والنشاطات الخاصة، والإفصاح الفوري عن أي حالة اشتباه."
    },
    {
      title: "الصحة والسلامة المهنية",
      icon: HardHat,
      what: "أداء الواجبات بطريقة تضمن سلامتك وسلامة الآخرين، والإبلاغ عن أي حوادث أو أوضاع غير آمنة فوراً.",
      why: "للحفاظ على سلامة الموظفين وإيجاد بيئة عمل صحية، واتخاذ الإجراءات الوقائية الكفيلة بمنع الحوادث.",
      how: "الالتزام بالقوانين والأنظمة المعتمدة للصحة المهنية، والمشاركة الفعالة في تعزيز أمن بيئة العمل."
    },
    {
      title: "المحافظة على الممتلكات العامة",
      icon: Box,
      what: "المحافظة على المال العام ومصالح الجهة الحكومية، وضمان استخدام الممتلكات بكفاءة وفاعلية ولأغراض العمل فقط.",
      why: "من أجل الاستخدام الأمثل للموارد الحكومية والإسهام في تجنب الخسائر الناجمة عن سوء الاستخدام.",
      how: "تحمل مسؤولية الممتلكات التي تكون بحوزة الموظف، وإعادة كافة العهد الحكومية عند انتهاء الخدمة."
    }
  ];

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Header Section */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <ScrollText className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-black text-[#0B2C3D] uppercase tracking-widest">قرار المجلس التنفيذي رقم (12) لسنة 2020</span>
          </div>
          <h1 className="text-4xl font-black text-[#0B2C3D] mb-3">ميثاق السلوك الوظيفي وأخلاقيات الوظيفة</h1>
          <p className="text-gray-500 text-lg max-w-3xl font-medium leading-relaxed">
            المرجع القانوني والأخلاقي الموحد لتعزيز قيم النزاهة والاحترافية لموظفي حكومة دبي.
          </p>
        </div>
        
        <div className="flex bg-white p-2 rounded-3xl shadow-xl border border-gray-100 shrink-0 flex-wrap justify-center">
          {[
            { id: 'intro', label: 'القرار الرسمي', icon: Gavel },
            { id: 'values', label: 'القيم الثمانية', icon: Sparkles },
            { id: 'pledges', label: 'التعهدات', icon: Fingerprint },
            { id: 'ethics', label: 'الدليل التفصيلي', icon: BookOpen }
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

      {activeTab === 'intro' && (
        <div className="animate-fade-in max-w-5xl mx-auto space-y-12">
          {/* Quote Section */}
          <div className="bg-white rounded-[4rem] p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
             <div className="absolute top-10 right-10 opacity-5">
                <Quote size={120} className="text-[#0B2C3D]" />
             </div>
             <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-[#C9A24D] bg-opacity-10 rounded-full flex items-center justify-center text-[#C9A24D] mb-8">
                   <Star size={48} fill="currentColor" />
                </div>
                <h2 className="text-3xl font-black text-[#0B2C3D] mb-10 leading-relaxed italic px-4 md:px-20">
                  "لا تمارس عملك كموظف، بل مارسه كقائد يحب وطنه وكصانع يعشق صنعته وكفنان يبدع فنه"
                </h2>
                <div className="h-1 w-24 bg-[#C9A24D] mb-4"></div>
                <p className="text-xl font-black text-[#0B2C3D]">صاحب السمو الشيخ محمد بن راشد آل مكتوم</p>
                <p className="text-gray-400 font-bold">نائب رئيس الدولة، رئيس مجلس الوزراء، حاكم دبي</p>
             </div>
          </div>

          {/* Resolution Articles Section */}
          <div className="grid md:grid-cols-2 gap-8">
             <div className="bg-[#0B2C3D] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <h3 className="text-2xl font-black mb-8 flex items-center gap-4 text-[#C9A24D]">
                   <Info size={32} /> مواد القرار رقم (12)
                </h3>
                <div className="space-y-8">
                   <div className="flex gap-6">
                      <span className="text-[#C9A24D] font-black text-lg">م (1)</span>
                      <p className="text-sm font-bold text-blue-100/70 leading-relaxed">اعتماد "وثيقة مبادئ السلوك الوظيفي وأخلاقيات الوظيفة العامة" الملحقة بالقرار بما تتضمنه من قيم وواجبات.</p>
                   </div>
                   <div className="flex gap-6">
                      <span className="text-[#C9A24D] font-black text-lg">م (2)</span>
                      <p className="text-sm font-bold text-blue-100/70 leading-relaxed">على كافة مسؤولي وموظفي الجهات الحكومية التوقيع على تعهد بالالتزام، ويكون عدم الالتزام عرضة للمساءلة التأديبية.</p>
                   </div>
                   <div className="flex gap-6">
                      <span className="text-[#C9A24D] font-black text-lg">م (3)</span>
                      <p className="text-sm font-bold text-blue-100/70 leading-relaxed">على الجهات الحكومية اتخاذ الإجراءات لتنفيذ وتعميم الوثيقة على الموظفين والمتعاملين لضمان الاطلاع والعمل بها.</p>
                   </div>
                </div>
             </div>

             <div className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100 flex flex-col justify-between">
                <div>
                   <h3 className="text-2xl font-black text-[#0B2C3D] mb-6 flex items-center gap-3">
                      <Smartphone size={28} className="text-[#1FA4A9]" /> الوصول الرقمي
                   </h3>
                   <p className="text-gray-400 font-bold text-lg leading-[2] mb-10">
                      تم دمج هذه الوثيقة في نظام "مستشار" لضمان حصول المفتش الجمركي على الدعم الأخلاقي والمهني المباشر أثناء تأدية مهامه الميدانية.
                   </p>
                </div>
                <div className="flex flex-col gap-4">
                   <button className="bg-[#0B2C3D] text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 shadow-xl hover:bg-[#1a3d50] transition-all">
                      <Download size={20} /> تحميل الكتيب الكامل (PDF)
                   </button>
                   <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-3">
                      <AlertCircle size={20} className="text-amber-600" />
                      <p className="text-[10px] text-amber-800 font-bold">يُعمل بهذا القرار من تاريخ نشره في الجريدة الرسمية (15 فبراير 2020).</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'values' && (
        <div className="animate-fade-in space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, i) => (
              <div key={i} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all group relative overflow-hidden flex flex-col text-center items-center">
                <div className={`w-16 h-16 bg-gray-50 rounded-[1.5rem] flex items-center justify-center mb-6 ${value.color} group-hover:scale-110 transition-transform shadow-inner`}>
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-black text-[#0B2C3D] mb-3">{value.title}</h3>
                <p className="text-gray-400 font-bold leading-relaxed text-xs">{value.desc}</p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C9A24D] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
          
          <div className="bg-[#0B2C3D] rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#1FA4A9] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                <div className="w-20 h-20 bg-white/10 rounded-[1.8rem] flex items-center justify-center text-[#C9A24D] border border-white/10 shadow-inner">
                   <Shield size={40} />
                </div>
                <div>
                   <h3 className="text-2xl font-black mb-2">القيم الجوهرية لموظفي دبي</h3>
                   <p className="text-blue-100/60 font-bold text-lg leading-relaxed">
                      تمثل هذه القيم الثماني الركائز الأساسية التي تضمن تقديم خدمة حكومية متميزة تليق بمكانة إمارة دبي العالمية.
                   </p>
                </div>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'pledges' && (
        <div className="animate-fade-in space-y-8">
           <div className="flex bg-white p-2 rounded-[2.5rem] shadow-sm border border-gray-100 w-fit mx-auto overflow-x-auto">
              <button 
                onClick={() => setPledgeType('employee')}
                className={`px-8 md:px-12 py-4 rounded-3xl text-sm font-black transition-all whitespace-nowrap ${pledgeType === 'employee' ? 'bg-[#0B2C3D] text-white shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
              >أتعهد كموظف</button>
              <button 
                onClick={() => setPledgeType('manager')}
                className={`px-8 md:px-12 py-4 rounded-3xl text-sm font-black transition-all whitespace-nowrap ${pledgeType === 'manager' ? 'bg-[#1FA4A9] text-white shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
              >أتعهد كمدير</button>
              <button 
                onClick={() => setPledgeType('senior')}
                className={`px-8 md:px-12 py-4 rounded-3xl text-sm font-black transition-all whitespace-nowrap ${pledgeType === 'senior' ? 'bg-[#C9A24D] text-[#0B2C3D] shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
              >أتعهد كإدارة عليا</button>
           </div>

           <div className="bg-white rounded-[4rem] p-10 md:p-16 shadow-2xl border border-gray-100 relative min-h-[500px]">
              <div className="flex items-center gap-6 mb-12">
                 <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg ${pledgeType === 'employee' ? 'bg-[#0B2C3D]' : pledgeType === 'manager' ? 'bg-[#1FA4A9]' : 'bg-[#C9A24D]'}`}>
                    <Fingerprint size={32} />
                 </div>
                 <div>
                    <h2 className="text-3xl font-black text-[#0B2C3D]">
                       {pledgeType === 'employee' ? 'أتعهد كموظف بما يلي:' : pledgeType === 'manager' ? 'أتعهد كمدير / مسؤول مباشر بما يلي:' : 'أتعهد كإدارة عليا بما يلي:'}
                    </h2>
                    <p className="text-gray-400 font-bold text-xs mt-1 uppercase tracking-widest">Commitment Protocols</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                 {pledges[pledgeType].map((p, i) => (
                   <div key={i} className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-white hover:shadow-md transition-all group">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${pledgeType === 'employee' ? 'bg-[#0B2C3D] text-white' : pledgeType === 'manager' ? 'bg-[#1FA4A9] text-white' : 'bg-[#C9A24D] text-[#0B2C3D]'}`}>
                         {i + 1}
                      </div>
                      <p className="text-md font-bold text-gray-600 leading-relaxed">{p}</p>
                   </div>
                 ))}
              </div>
              
              <div className="mt-12 p-8 bg-[#0B2C3D] rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="flex items-center gap-4">
                    <CheckCircle2 className="text-[#C9A24D]" size={32} />
                    <p className="font-black text-sm">يمثل دخولك لهذا القسم واستعراض التعهدات إقراراً رقمياً بالالتزام التام ببنود الوثيقة.</p>
                 </div>
                 <button className="bg-white text-[#0B2C3D] px-10 py-4 rounded-xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all whitespace-nowrap">تأكيد الالتزام الرقمي</button>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'ethics' && (
        <div className="animate-fade-in grid lg:grid-cols-4 gap-10">
           <div className="lg:col-span-1 space-y-3">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6 mr-2 flex items-center gap-2">
                 فصول الدليل الإرشادي
              </h4>
              {ethicsSections.map((sec, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveEthic(idx)}
                  className={`w-full text-right p-5 rounded-2xl transition-all flex items-center justify-between group ${activeEthic === idx ? 'bg-[#1FA4A9] text-white shadow-xl scale-[1.02]' : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'}`}
                >
                   <div className="flex items-center gap-4">
                      <sec.icon size={20} className={activeEthic === idx ? 'text-white' : 'text-[#1FA4A9]'} />
                      <span className="text-xs font-black">{sec.title}</span>
                   </div>
                   <ChevronLeft size={16} className={activeEthic === idx ? 'opacity-100' : 'opacity-0'} />
                </button>
              ))}
           </div>

           <div className="lg:col-span-3">
              <div className="bg-white rounded-[3.5rem] p-12 shadow-sm border border-gray-100 min-h-[600px] flex flex-col relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                 
                 <div className="flex items-center justify-between mb-12 flex-wrap gap-6">
                    <div className="flex items-center gap-6">
                       <div className="w-16 h-16 bg-[#1FA4A9]/10 rounded-2xl flex items-center justify-center text-[#1FA4A9] shadow-inner">
                          {React.createElement(ethicsSections[activeEthic].icon, { size: 32 })}
                       </div>
                       <h3 className="text-3xl font-black text-[#0B2C3D]">{ethicsSections[activeEthic].title}</h3>
                    </div>
                    <div className="flex gap-4">
                       <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full border-4 border-[#1FA4A9]/20 flex items-center justify-center text-[#1FA4A9] font-black text-xs shadow-sm">1</div>
                          <span className="text-[8px] font-black uppercase text-gray-400 mt-1 tracking-widest">ماذا</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full border-4 border-[#C9A24D]/20 flex items-center justify-center text-[#C9A24D] font-black text-xs shadow-sm">2</div>
                          <span className="text-[8px] font-black uppercase text-gray-400 mt-1 tracking-widest">لماذا</span>
                       </div>
                       <div className="flex flex-col items-center">
                          <div className="w-10 h-10 rounded-full border-4 border-[#0B2C3D]/20 flex items-center justify-center text-[#0B2C3D] font-black text-xs shadow-sm">3</div>
                          <span className="text-[8px] font-black uppercase text-gray-400 mt-1 tracking-widest">كيف</span>
                       </div>
                    </div>
                 </div>
                 
                 <div className="space-y-10 flex-1">
                    <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100 relative group/info hover:shadow-lg transition-all">
                       <div className="absolute -top-4 right-8 bg-[#1FA4A9] text-white px-6 py-2 rounded-xl text-xs font-black shadow-lg">ماذا عليك أن تفعل؟</div>
                       <p className="text-lg text-[#0B2C3D] font-bold leading-relaxed pt-2">
                          {ethicsSections[activeEthic].what}
                       </p>
                    </div>

                    <div className="p-8 bg-amber-50 rounded-3xl border border-amber-100 relative group/info hover:shadow-lg transition-all">
                       <div className="absolute -top-4 right-8 bg-[#C9A24D] text-[#0B2C3D] px-6 py-2 rounded-xl text-xs font-black shadow-lg">لماذا عليك أن تلتزم بذلك؟</div>
                       <p className="text-lg text-amber-900 font-bold leading-relaxed pt-2">
                          {ethicsSections[activeEthic].why}
                       </p>
                    </div>

                    <div className="p-8 bg-gray-900 rounded-3xl border border-transparent relative group/info hover:shadow-lg transition-all text-white">
                       <div className="absolute -top-4 right-8 bg-white text-[#0B2C3D] px-6 py-2 rounded-xl text-xs font-black shadow-lg">كيف يمكنك تحقيق ذلك؟</div>
                       <p className="text-lg text-blue-100/80 font-bold leading-relaxed pt-2 text-justify">
                          {ethicsSections[activeEthic].how}
                       </p>
                    </div>
                 </div>
                 
                 <div className="mt-12 pt-8 border-t border-gray-50 flex items-center justify-between opacity-50">
                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-400">
                       <Fingerprint size={14} /> CERTIFIED_ETHIC_CHAPTER: {activeEthic + 1}_DXB
                    </div>
                    <span className="text-[10px] font-black text-[#1FA4A9]">حكومة دبي - النسخة الرقمية المعتمدة</span>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Footer Official Seal */}
      <div className="mt-16 flex justify-center opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
         <div className="flex flex-col items-center">
            <div className="w-32 h-32 border-8 border-double border-gray-400 rounded-full flex items-center justify-center">
               <Anchor size={64} className="text-gray-500" />
            </div>
            <p className="text-[10px] mt-4 font-black uppercase tracking-[0.5em] text-gray-500">Government of Dubai Official Document</p>
         </div>
      </div>
    </div>
  );
};
