
import React, { useState, useMemo } from 'react';
import { 
  Gavel, Search, ScrollText, ChevronLeft, ShieldCheck, 
  ArrowRightLeft, UserCheck, Scale, Info, Landmark, 
  FileText, History, CheckCircle2, Bookmark, ExternalLink,
  Users, Banknote, Calculator, Zap, AlertTriangle, Menu, X
} from 'lucide-react';

interface Article {
  id: string;
  title: string;
  content: string;
  category: string;
}

export const Decree60View: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeArticleId, setActiveArticleId] = useState<string>('1');
  const [showSidebar, setShowSidebar] = useState(false);

  const articles: Article[] = [
    { id: "1", title: "التعريفات", category: "أحكام عامة", content: "تتضمن المادة التعريفات الأساسية مثل: الجهة المحلية، الموظف، الراتب الإجمالي، النقل الخارجي في الأحوال العادية وغير العادية، والحقوق المكتسبة (التي تشمل الراتب الأساسي والعلاوة العامة)." },
    { id: "2", title: "نطاق التطبيق", category: "أحكام عامة", content: "تطبق أحكام هذا المرسوم على الموظف المدني الذي يتم نقله في حكومة دبي، وفقاً للشروط والضوابط والقواعد المنصوص عليها فيه." },
    { id: "3", title: "أنواع النقل", category: "أحكام عامة", content: "تحدد أنواع النقل في: 1- النقل الداخلي العادي. 2- النقل الداخلي الخاص. 3- النقل الخارجي العادي. 4- النقل الخارجي غير العادي. 5- النقل بين الدائرة والجهات الحكومية الأخرى." },
    { id: "4", title: "النقل الداخلي", category: "النقل الداخلي", content: "يتم النقل الداخلي للموظف من وظيفة لأخرى أو من وحدة تنظيمية لأخرى دون الحاجة لموافقة الموظف، شريطة صدوره عن السلطة المختصة وعدم المساس بالحقوق المكتسبة." },
    { id: "6", title: "نقل الموظف المنتدب", category: "النقل الداخلي", content: "يجوز نقل الموظف المنتدب إلى الوظيفة المنتدب إليها بعد مضي 3 أشهر على الأقل من تاريخ الندب، ويستحق الموظف زيادة مالية قدرها 20% من الراتب الإجمالي أو بداية مربوط الدرجة المنقول إليها (أيهما أعلى)." },
    { id: "10", title: "النقل بسبب إعادة الهيكلة", category: "النقل الداخلي", content: "يجوز للمدير العام في حال إلغاء وظيفة الموظف نتيجة إعادة الهيكلة نقله إلى وظيفة أخرى مساوية لدرجته أو أدنى منها شريطة عدم المساس بالحقوق المكتسبة." },
    { id: "12", title: "النقل الخارجي العادي", category: "النقل الخارجي", content: "يتم بين الجهات المحلية ويشترط فيه: 1- أن يكون الموظف مواطناً. 2- موافقة الجهتين. 3- موافقة الموظف الخطية المسبقة. 4- عدم وجود موانع قانونية." },
    { id: "14", title: "الحقوق المترتبة على النقل", category: "النقل الخارجي", content: "تعتبر الخدمة متصلة، ولا يجوز المساس بالحقوق المكتسبة، ويجوز منح زيادة مالية تصل إلى 20% كحد أقصى عند توفر خبرات أعلى من متطلبات الوظيفة الجديدة." },
    { id: "16", title: "النقل في الأحوال غير العادية", category: "النقل الخارجي", content: "يتم في حالات: التشريعات الصادرة عن الحاكم، إعادة الهيكلة الكبرى، نقل الاختصاصات، استحداث جهة جديدة، الدمج أو الإلغاء." },
    { id: "21", title: "احتساب مكافأة نهاية الخدمة", category: "أحكام عامة", content: "يراعى عند الاحتساب الفترة السابقة واللاحقة للنقل وفقاً للتشريعات التي خضع لها الموظف في كل فترة." },
    { id: "22", title: "بدل تذاكر السفر", category: "أحكام عامة", content: "يتم صرف البدل في التاريخ السنوي لانتقاله للعمل لدى الدائرة المنقول إليها، وبشرط إكمال سنة كاملة من الخدمة الفعلية." }
  ];

  const filteredArticles = useMemo(() => {
    return articles.filter(a => 
      a.title.includes(searchTerm) || a.content.includes(searchTerm) || a.id === searchTerm
    );
  }, [searchTerm]);

  const activeArticle = articles.find(a => a.id === activeArticleId) || articles[0];

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden animate-fade-in">
      {/* Sidebar - Desktop */}
      <div className={`fixed inset-y-0 right-0 z-50 w-80 bg-white border-l border-gray-200 transform transition-transform lg:relative lg:translate-x-0 ${showSidebar ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 border-b border-gray-100 bg-[#0B2C3D] text-white flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C9A24D] rounded-xl flex items-center justify-center text-[#0B2C3D] shadow-lg">
                <ScrollText size={22} />
              </div>
              <div>
                <h2 className="text-xl font-black">مرسوم 60/2023</h2>
                <p className="text-[9px] font-black text-blue-100/60 uppercase tracking-widest">Employee Transfer Law</p>
              </div>
            </div>
            <button onClick={() => setShowSidebar(false)} className="lg:hidden p-2 hover:bg-white/10 rounded-lg">
              <X size={20} />
            </button>
          </div>
          <div className="relative">
            <Search size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input 
              type="text" 
              placeholder="ابحث في مواد المرسوم..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/10 border-none rounded-xl pr-12 pl-4 py-3 text-xs focus:ring-2 focus:ring-[#C9A24D] outline-none font-bold text-white placeholder:text-white/30"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-2 h-[calc(100%-180px)]">
          {filteredArticles.map((art) => (
            <button
              key={art.id}
              onClick={() => { setActiveArticleId(art.id); setShowSidebar(false); }}
              className={`w-full text-right p-5 rounded-2xl transition-all flex items-center justify-between group ${
                activeArticleId === art.id 
                  ? 'bg-[#1FA4A9] text-white shadow-xl scale-[1.02]' 
                  : 'hover:bg-gray-50 text-gray-500 font-bold'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`text-[10px] font-black w-6 h-6 rounded-lg flex items-center justify-center ${activeArticleId === art.id ? 'bg-white/20' : 'bg-gray-100 text-gray-400'}`}>{art.id}</span>
                <span className="text-sm">{art.title}</span>
              </div>
              <ChevronLeft size={16} className={activeArticleId === art.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
            </button>
          ))}
        </div>
        
        <div className="p-6 bg-gray-50 border-t border-gray-200">
           <div className="flex items-center gap-2 text-[#C9A24D] mb-1">
             <ShieldCheck size={14} />
             <span className="text-[10px] font-black uppercase tracking-widest">تاريخ النشر: 1 ديسمبر 2023</span>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto custom-scroll p-6 md:p-12 bg-[#F8FAFB]">
        <div className="max-w-4xl mx-auto">
          {/* Dashboard Header */}
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <button onClick={() => setShowSidebar(true)} className="lg:hidden mb-4 flex items-center gap-2 text-[#0B2C3D] font-black text-sm">
                <Menu size={20} /> عرض الفهرس
              </button>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#C9A24D]/10 text-[#C9A24D] rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-[#C9A24D]/20">
                Official Dubai Decree
              </div>
              <h1 className="text-5xl font-black text-[#0B2C3D] tracking-tighter leading-tight">تنظيم نقل الموظفين</h1>
              <p className="text-gray-400 font-bold text-xl max-w-2xl leading-relaxed italic">
                مرسوم رقم (60) لسنة 2023 الصادر عن صاحب السمو الشيخ محمد بن راشد آل مكتوم.
              </p>
            </div>
            <div className="bg-[#0B2C3D] p-6 rounded-[2.5rem] shadow-xl border-b-8 border-[#C9A24D] text-white flex items-center gap-6 shrink-0 group hover:-translate-y-2 transition-transform">
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-inner group-hover:rotate-12 transition-transform">
                  <Landmark size={32} />
               </div>
               <div className="text-right">
                  <p className="text-[10px] font-black text-blue-100/60 uppercase tracking-widest">حكومة دبي</p>
                  <p className="text-xl font-black tracking-tight">الجريدة الرسمية</p>
                  <p className="text-[11px] font-bold opacity-40">العدد 641 - السنة 57</p>
               </div>
            </div>
          </div>

          {/* Quick Insights Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform"><ArrowRightLeft size={28}/></div>
                <h4 className="text-lg font-black text-[#0B2C3D] mb-2">تأمين الحقوق</h4>
                <p className="text-xs text-gray-400 font-bold leading-relaxed">عدم المساس بالحقوق المكتسبة والمزايا الوظيفية عند النقل.</p>
             </div>
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform"><Calculator size={28}/></div>
                <h4 className="text-lg font-black text-[#0B2C3D] mb-2">مكافآت النقل</h4>
                <p className="text-xs text-gray-400 font-bold leading-relaxed">إمكانية منح زيادة تصل لـ 20% في حالات النقل الخارجـي والداخلي.</p>
             </div>
             <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col items-center text-center group hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform"><Scale size={28}/></div>
                <h4 className="text-lg font-black text-[#0B2C3D] mb-2">المواطنة</h4>
                <p className="text-xs text-gray-400 font-bold leading-relaxed">يشترط أن يكون الموظف مواطناً في حالات النقل الخارجي العادي.</p>
             </div>
          </div>

          {/* Active Article Content */}
          <div className="bg-white rounded-[4rem] shadow-2xl border border-gray-100 overflow-hidden animate-fade-in min-h-[500px] flex flex-col">
             <div className="p-12 border-b border-gray-50 flex items-center justify-between bg-gradient-to-l from-gray-50/50 to-white">
                <div className="flex items-center gap-8">
                   <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2rem] flex flex-col items-center justify-center text-white shadow-xl relative">
                      <span className="text-3xl font-black">{activeArticle.id}</span>
                      <span className="text-[8px] font-black uppercase tracking-widest text-[#C9A24D]">Article</span>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#C9A24D] rounded-full flex items-center justify-center text-[#0B2C3D] border-4 border-white"><CheckCircle2 size={12}/></div>
                   </div>
                   <div>
                      <span className="text-[10px] font-black text-[#1FA4A9] uppercase tracking-widest bg-[#1FA4A9]/10 px-3 py-1 rounded-lg mb-2 inline-block">{activeArticle.category}</span>
                      <h3 className="text-4xl font-black text-[#0B2C3D]">{activeArticle.title}</h3>
                   </div>
                </div>
                <div className="flex gap-3">
                   <button className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-[#0B2C3D] transition-all"><Bookmark size={20}/></button>
                   <button className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 hover:text-[#0B2C3D] transition-all"><ExternalLink size={20}/></button>
                </div>
             </div>
             
             <div className="p-12 md:p-20 flex-1 relative bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]">
                <div className="relative z-10 space-y-10">
                   <div className="bg-white p-12 rounded-[3.5rem] shadow-inner border border-gray-100 relative group/text overflow-hidden min-h-[300px]">
                      <div className="absolute top-0 right-10 w-px h-full bg-[#1FA4A9]/10"></div>
                      <p className="text-2xl md:text-3xl text-[#0B2C3D] font-medium leading-[2.2] text-justify pr-10">
                         {activeArticle.content}
                      </p>
                   </div>

                   <div className="grid md:grid-cols-2 gap-8">
                      <div className="bg-blue-50/50 p-10 rounded-[3rem] border border-blue-100 flex items-start gap-6 group hover:bg-white hover:shadow-xl transition-all">
                         <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#1FA4A9] shadow-sm shrink-0 group-hover:rotate-12 transition-transform"><Zap size={28}/></div>
                         <div>
                            <h4 className="text-xs font-black text-[#1FA4A9] uppercase tracking-widest mb-2">رؤية المستشار</h4>
                            <p className="text-sm font-bold text-blue-900/70 leading-relaxed italic">تأكد دائماً من مطابقة التسكين الوظيفي للدرجة السابقة قبل اعتماد النقل لضمان حقوق الموظف المكتسبة.</p>
                         </div>
                      </div>
                      <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden group/alert">
                         <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#C9A24D] opacity-10 rounded-full blur-2xl group-hover/alert:scale-150 transition-transform"></div>
                         <div className="flex items-center gap-4 mb-6">
                            <AlertTriangle size={24} className="text-[#C9A24D]" />
                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#C9A24D]">تنبيه الامتثال</h4>
                         </div>
                         <p className="text-xs font-bold text-blue-100/60 leading-relaxed">أي نقل خارجي يتم دون موافقة خطية مسبقة من الموظف (في الأحوال العادية) يعتبر باطلاً قانونياً.</p>
                      </div>
                   </div>
                </div>
             </div>

             <div className="p-10 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
                <div className="flex items-center gap-4">
                   <div className="flex -space-x-3 rtl:space-x-reverse">
                      <div className="w-10 h-10 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden shadow-sm"><Users size={20} className="text-gray-400"/></div>
                      {/* Fixed: Replaced Japanese typo 'ランドマーク' with 'Landmark' component. */}
                      <div className="w-10 h-10 rounded-full border-4 border-white bg-[#0B2C3D] flex items-center justify-center overflow-hidden shadow-sm"><Landmark size={20} className="text-[#C9A24D]"/></div>
                   </div>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">معتمد لدى الموارد البشرية</p>
                </div>
                <div className="flex items-center gap-6">
                   <div className="text-right">
                      <p className="text-[9px] font-black text-gray-400 uppercase">النسخة الرقمية</p>
                      <p className="text-xs font-black text-[#0B2C3D]">GCC_DXB_2023_V1</p>
                   </div>
                   <button className="bg-[#0B2C3D] text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl active:scale-95 transition-all">تحميل المرسوم كاملاً (PDF)</button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
