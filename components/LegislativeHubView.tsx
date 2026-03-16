
import React, { useState } from 'react';
import { 
  Library, Scale, ScrollText, Users, HeartPulse, 
  ShieldCheck, ArrowRight, Download, ExternalLink, 
  Search, Filter, ChevronLeft, Gavel, Zap, 
  Info, Clock, Globe, Award, Sparkles, Building2,
  Smartphone, HardHat, FileText, Banknote, Landmark,
  Timer, AlertTriangle, ListChecks, CheckCircle2, X,
  // Added missing icon imports
  ArrowRightLeft, Stethoscope
} from 'lucide-react';

interface Legislation {
  id: string;
  number: string;
  year: string;
  title: string;
  category: 'Systems' | 'Care' | 'Growth' | 'Legal' | 'HR';
  summary: string;
  keyPoints: string[];
  status: 'Active' | 'Updated';
  icon: any;
}

export const LegislativeHubView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'Systems' | 'Care' | 'Growth' | 'Legal' | 'HR'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoc, setSelectedDoc] = useState<Legislation | null>(null);

  const documents: Legislation[] = [
    {
      id: 'HR1',
      number: '60',
      year: '2023',
      title: 'مرسوم تنظيم نقل الموظفين في حكومة دبي',
      category: 'HR',
      summary: 'ينظم عمليات النقل الداخلي والخارجي للموظفين مع ضمان حماية الحقوق المكتسبة والمزايا الوظيفية للمواطنين.',
      keyPoints: [
        'النقل الداخلي دون الحاجة لموافقة الموظف (بشرط عدم المساس بالحقوق).',
        'النقل الخارجي يتطلب موافقة الموظف الخطية المسبقة.',
        'إمكانية منح زيادة مالية تصل لـ 20% عند النقل.',
        'احتساب سنوات الخدمة متصلة.'
      ],
      status: 'Active',
      icon: ArrowRightLeft
    },
    {
      id: 'HR2',
      number: '34',
      year: '2024',
      title: 'قرار تعديل نظام الإجازات المرضية',
      category: 'HR',
      summary: 'تحديث المادة 80 من قانون الموارد البشرية لتبسيط إجراءات الإجازات المرضية وتوفير خيارات العمل المرن للأسباب الصحية.',
      keyPoints: [
        'منح إجازة يومي عمل كحد أقصى بدون تقرير طبي (6 أيام سنوياً).',
        'تحديد صلاحيات اللجنة الطبية في التمديد وإنهاء الخدمة.',
        'تخفيض ساعات العمل لأسباب صحية (حد أدنى 5 ساعات).',
        'آلية صرف الرواتب خلال فترات الإجازة الطويلة.'
      ],
      status: 'Updated',
      icon: Stethoscope
    },
    {
      id: 'L1',
      number: '36',
      year: '2020',
      title: 'نظام العمل عن بعد لموظفي حكومة دبي',
      category: 'Systems',
      summary: 'ينظم القواعد والشروط الواجب توفرها للسماح للموظف بتأدية مهامه من خارج مقر العمل.',
      keyPoints: [
        'العمل عن بعد كلي أو جزئي.',
        'شروط الوظيفة القابلة للعمل عن بعد.',
        'التزامات الموظف بشأن أمن وسرية المعلومات.',
        'متابعة وقياس الإنتاجية والنتائج.'
      ],
      status: 'Active',
      icon: Smartphone
    },
    {
      id: 'L2',
      number: '4',
      year: '2019',
      title: 'نظام التأديب والتظلمات والشكاوى',
      category: 'Legal',
      summary: 'يحدد الإجراءات والضوابط القانونية للمساءلة التأديبية وحفظ حقوق الموظف في التظلم.',
      keyPoints: [
        'تشكيل لجنة المخالفات الإدارية.',
        'قائمة الجزاءات التأديبية المتدرجة.',
        'مواعيد تقديم التظلمات والشكاوى.',
        'ضمانات التحقيق والشفافية.'
      ],
      status: 'Active',
      icon: Gavel
    },
    {
      id: 'L6',
      number: '17',
      year: '2013',
      title: 'تنظيم العمل مع هيئة المعاشات',
      category: 'Legal',
      summary: 'تحديد اختصاصات دائرة الموارد البشرية كحلقة وصل مع الهيئة الاتحادية للمعاشات والتأمينات.',
      keyPoints: [
        'إشراك الموظفين المواطنين في نظام التأمين.',
        'تحديد راتب حساب الاشتراك المعتمد.',
        'معالجة وتسوية المنازعات القانونية مع الهيئة.',
        'توفير الإحصاءات والبيانات الدورية.'
      ],
      status: 'Active',
      icon: Landmark
    }
  ];

  const filtered = documents.filter(doc => {
    const matchesCat = activeCategory === 'all' || doc.category === activeCategory;
    const matchesSearch = doc.title.includes(searchTerm) || doc.number.includes(searchTerm);
    return matchesCat && matchesSearch;
  });

  const getCategoryLabel = (cat: string) => {
    switch(cat) {
      case 'Systems': return 'أنظمة العمل';
      case 'Care': return 'رعاية الموظف';
      case 'Growth': return 'النمو والتطوير';
      case 'Legal': return 'الامتثال القانوني';
      case 'HR': return 'الموارد البشرية';
      default: return 'الكل';
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      {/* Header */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <Library className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-black text-[#0B2C3D] uppercase tracking-widest">المكتبة التشريعية الذكية لجمارك دبي</span>
          </div>
          <h1 className="text-5xl font-black text-[#0B2C3D] mb-4 tracking-tighter">مركز التشريعات والإجراءات الموحد</h1>
          <p className="text-gray-500 text-xl max-w-3xl font-bold leading-relaxed">
             المرجع الرقمي المعتمد لكافة القوانين والقرارات المنظمة للعمل، بما في ذلك أحدث تحديثات قانون الموارد البشرية 2024.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-gray-100 flex items-center gap-6 shrink-0 group hover:border-[#1FA4A9] transition-all">
           <div className="w-16 h-16 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-inner group-hover:rotate-6 transition-transform">
              <ShieldCheck size={36} />
           </div>
           <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">تحديث البيانات</p>
              <p className="text-xl font-black text-[#0B2C3D]">فبراير 2025</p>
           </div>
        </div>
      </div>

      {/* Categories & Search */}
      <div className="bg-white p-6 rounded-[3rem] shadow-sm border border-gray-100 mb-10 flex flex-col lg:flex-row items-center gap-6">
        <div className="flex bg-gray-50 p-1.5 rounded-2xl overflow-x-auto no-scrollbar w-full lg:w-auto">
          {['all', 'HR', 'Systems', 'Care', 'Growth', 'Legal'].map((cat: any) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl text-[13px] font-black transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-[#1FA4A9] text-white shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </div>
        <div className="relative flex-1 w-full">
           <Search size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" />
           <input 
            type="text"
            placeholder="بحث برقم القرار أو الكلمات المفتاحية..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl pr-12 pl-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9] transition-all"
           />
        </div>
      </div>

      {/* Legislative Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((doc) => (
          <div 
            key={doc.id} 
            onClick={() => setSelectedDoc(doc)}
            className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-100 hover:shadow-2xl transition-all group flex flex-col relative overflow-hidden cursor-pointer"
          >
            <div className={`absolute top-0 right-0 w-2 h-full ${doc.category === 'HR' ? 'bg-[#C9A24D]' : doc.category === 'Systems' ? 'bg-[#0B2C3D]' : 'bg-[#1FA4A9]'}`}></div>
            
            <div className="flex items-center justify-between mb-8">
               <div className={`w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#0B2C3D] shadow-inner group-hover:bg-[#0B2C3D] group-hover:text-white transition-all`}>
                  <doc.icon size={28} />
               </div>
               <span className="text-[10px] font-black text-gray-300 bg-gray-50 px-3 py-1 rounded-lg">قرار {doc.number} / {doc.year}</span>
            </div>

            <h3 className="text-xl font-black text-[#0B2C3D] mb-4 leading-tight group-hover:text-[#1FA4A9] transition-colors">{doc.title}</h3>
            <p className="text-gray-400 font-bold text-xs leading-relaxed mb-8 line-clamp-2 italic">"{doc.summary}"</p>
            
            <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between text-[#1FA4A9] font-black text-[10px] uppercase group-hover:gap-3 transition-all tracking-widest">
               عرض التحليل القانوني والمواد
               <ChevronLeft size={16} />
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 md:p-10 bg-[#0B2C3D]/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
           <div className="bg-[#F8F9FA] w-full max-w-4xl rounded-[4rem] shadow-2xl overflow-hidden flex flex-col relative my-auto">
              <div className="bg-white p-8 border-b border-gray-100 flex items-center justify-between sticky top-0 z-10 shadow-sm">
                 <div className="flex items-center gap-6">
                    <div className="w-14 h-14 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-lg">
                       <selectedDoc.icon size={28} />
                    </div>
                    <div>
                       <h2 className="text-2xl font-black text-[#0B2C3D]">{selectedDoc.title}</h2>
                       <p className="text-xs font-bold text-gray-400">تحليل رسمي لمواد القرار رقم {selectedDoc.number} لسنة {selectedDoc.year}</p>
                    </div>
                 </div>
                 <button onClick={() => setSelectedDoc(null)} className="w-12 h-12 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all flex items-center justify-center">
                    <X size={24} />
                 </button>
              </div>

              <div className="p-10 md:p-16 overflow-y-auto custom-scroll space-y-12">
                 <div className="bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-inner relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
                    <h4 className="text-xs font-black text-[#1FA4A9] uppercase tracking-[0.3em] mb-6 flex items-center gap-2">
                       <div className="w-2 h-2 rounded-full bg-[#1FA4A9]"></div>
                       موجز التنفيذ للمسؤولين والموظفين
                    </h4>
                    <p className="text-lg text-[#0B2C3D] font-bold leading-relaxed text-justify mb-10 italic">"{selectedDoc.summary}"</p>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                       {selectedDoc.keyPoints.map((point, i) => (
                         <div key={i} className="flex items-start gap-4 p-5 bg-gray-50 rounded-2xl border border-gray-100 group-hover:bg-white transition-all">
                            <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={18} />
                            <p className="text-sm font-black text-gray-600 leading-relaxed">{point}</p>
                         </div>
                       ))}
                    </div>
                 </div>

                 <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white shadow-xl relative overflow-hidden">
                       <Zap className="text-[#C9A24D] mb-6 animate-pulse" size={32} />
                       <h4 className="text-xl font-black mb-2">رؤية المستشار الذكي</h4>
                       <p className="text-blue-100/60 font-bold text-xs leading-relaxed">
                          هذا القرار يرتبط مباشرة بمؤشرات الأداء السنوية وحقوقك كموظف مواطن. ينصح بمراجعة المواد التفصيلية في الأكاديمية لضمان الامتثال التام.
                       </p>
                    </div>
                    <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm flex flex-col justify-center gap-6">
                       <button className="w-full bg-[#1FA4A9] text-white py-4 rounded-2xl font-black text-sm shadow-xl flex items-center justify-center gap-3 active:scale-95 transition-all">
                          <Download size={20} /> تحميل النص الكامل (PDF)
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
