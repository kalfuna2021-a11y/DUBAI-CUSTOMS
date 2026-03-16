import React from 'react';
import { 
  Heart, Baby, Clock, Sparkles, Home, ShieldCheck, 
  Info, ExternalLink, Award, Users, CheckCircle2, ChevronLeft
} from 'lucide-react';
import { MOTHERHOOD_POLICY_DATA } from '../constants';

export const MotherhoodGuideView: React.FC = () => {
  const ICON_MAP: Record<string, any> = {
    Baby,
    Clock,
    Sparkles,
    Home
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      {/* Header Section */}
      <div className="mb-12 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-pink-400 opacity-5 blur-3xl rounded-full -z-10"></div>
        <div className="inline-flex items-center gap-3 mb-6 bg-pink-100 px-8 py-3 rounded-full border border-pink-200 shadow-sm">
          <Heart className="text-pink-500 fill-pink-500" size={24} />
          <span className="text-md font-black text-[#0B2C3D] uppercase tracking-widest">Motherhood Supplement - ملحق الأمومة</span>
        </div>
        <h1 className="text-5xl font-black text-[#0B2C3D] mb-4">دعم الأمهات في جمارك دبي</h1>
        <p className="text-gray-500 text-xl max-w-3xl mx-auto font-medium leading-relaxed">
          نلتزم بتوفير بيئة عمل داعمة ومحفزة لموظفاتنا الأمهات، لضمان تحقيق التوازن الأمثل بين التميز المهني والاستقرار الأسري.
        </p>
      </div>

      {/* Main Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {MOTHERHOOD_POLICY_DATA.benefits.map((benefit, i) => {
          const Icon = ICON_MAP[benefit.icon] || Info;
          return (
            <div key={i} className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col group hover:border-pink-200 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-50 opacity-0 group-hover:opacity-100 -mr-16 -mt-16 rounded-full transition-all duration-700"></div>
              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-500 shadow-inner group-hover:scale-110 transition-transform">
                  <Icon size={32} />
                </div>
                <h2 className="text-2xl font-black text-[#0B2C3D]">{benefit.title}</h2>
              </div>
              <p className="text-lg text-gray-600 font-bold leading-relaxed relative z-10">
                {benefit.content}
              </p>
              <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between text-pink-500 font-black text-xs">
                <span>سياسة معتمدة</span>
                <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legal Reference & Support */}
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#0B2C3D] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-pink-500 opacity-10 rounded-full blur-3xl -mr-32 -mb-32 group-hover:scale-125 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-6 flex items-center gap-4">
              <Award className="text-pink-400" size={32} />
              المرجع القانوني الرسمي
            </h3>
            <p className="text-blue-100/70 text-lg font-bold leading-relaxed mb-10 max-w-xl">
              تستند هذه الحقوق والامتيازات إلى <span className="text-pink-400 font-black">"{MOTHERHOOD_POLICY_DATA.legalRef}"</span> واللوائح التنفيذية الصادرة عن دائرة الموارد البشرية بجمارك دبي.
            </p>
            <div className="flex flex-wrap gap-4">
               <button className="bg-pink-500 text-white px-10 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-pink-600 transition-all shadow-xl active:scale-95">
                 <ExternalLink size={20} />
                 تحميل الدليل الكامل (PDF)
               </button>
               <button className="bg-white/10 border border-white/20 text-white px-8 py-4 rounded-2xl font-black hover:bg-white/20 transition-all flex items-center gap-3">
                 <Info size={20} />
                 طلب استشارة إدارية
               </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[3.5rem] p-10 shadow-sm border border-gray-100 flex flex-col justify-between group">
           <div className="text-center">
              <div className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center text-pink-500 mx-auto mb-8 shadow-inner group-hover:rotate-12 transition-transform">
                 <Users size={48} />
              </div>
              <h3 className="text-2xl font-black text-[#0B2C3D] mb-4">مجلس موظفات الجمارك</h3>
              <p className="text-gray-400 font-bold text-sm leading-relaxed mb-8">
                 انضمي لمجتمعنا التفاعلي لمشاركة الخبرات والحصول على الدعم من زميلاتك الأمهات.
              </p>
           </div>
           <button className="w-full bg-[#1FA4A9] text-white py-4 rounded-2xl font-black text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
              تواصل مع المجلس
              <ChevronLeft size={16} />
           </button>
        </div>
      </div>

      {/* Advisory Footer */}
      <div className="mt-12 bg-pink-50 border border-pink-100 p-8 rounded-[3rem] flex items-start gap-6">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-pink-500 shadow-sm shrink-0">
           <CheckCircle2 size={32} />
        </div>
        <div>
           <h4 className="text-xl font-black text-[#0B2C3D] mb-2">تأكيد الالتزام المؤسسي</h4>
           <p className="text-sm text-gray-600 font-bold leading-relaxed opacity-80">
              تؤكد جمارك دبي على أهمية احترام حقوق الأمهات الواردة في هذا الملحق. المفتشون المسؤولون ملزمون بتوفير التسهيلات اللازمة للموظفات بما لا يتعارض مع مصلحة العمل وضمن الأطر القانونية المعتمدة.
           </p>
        </div>
      </div>
    </div>
  );
};
