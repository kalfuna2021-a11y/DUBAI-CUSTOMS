
import React from 'react';
import { Heart, Star, ShieldCheck, Smile, Clock, UserCheck, MessageCircle, Sparkles, Award } from 'lucide-react';

export const HappinessCharterView: React.FC = () => {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-20">
      {/* Hero Header */}
      <div className="mb-12 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#C9A24D] opacity-5 blur-3xl rounded-full -z-10"></div>
        <div className="inline-flex items-center gap-3 mb-6 bg-[#C9A24D] bg-opacity-10 px-8 py-3 rounded-full border border-[#C9A24D] border-opacity-20 shadow-sm">
          <Award className="text-[#C9A24D]" size={24} />
          <span className="text-md font-black text-[#0B2C3D] uppercase tracking-widest">ميثاق سعادة المتعاملين الرسمي</span>
        </div>
        <h1 className="text-5xl font-black text-[#0B2C3D] mb-4">سعادتكم هي وجهتنا</h1>
        <p className="text-gray-500 text-xl max-w-3xl mx-auto font-medium leading-relaxed">
          نلتزم في جمارك دبي بتقديم تجربة استثنائية تفوق التوقعات، تماشياً مع رؤية حكومتنا الرشيدة بجعل دبي المدينة الأسعد عالمياً.
        </p>
      </div>

      {/* Main Pillars Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Pillar 1: Treatment */}
        <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col group hover:border-[#C9A24D]/30 transition-all">
          <div className="w-20 h-20 bg-[#C9A24D] bg-opacity-10 rounded-[2rem] flex items-center justify-center mb-8 text-[#C9A24D] group-hover:scale-110 transition-transform">
            <Smile size={40} />
          </div>
          <h2 className="text-2xl font-black text-[#0B2C3D] mb-6">كيف نعاملك</h2>
          <ul className="space-y-5">
            {[
              "نرحب بك بابتسامة دائمة ولباقة مهنية عالية.",
              "نتعامل معك بحيادية، عدالة، واحترام تام.",
              "نصغي باهتمام لطلباتك ونقدر ملاحظاتك.",
              "نعطي الأولوية لأصحاب الهمم وكبار المواطنين."
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#C9A24D] mt-2 shrink-0"></div>
                <p className="text-md text-gray-600 font-bold leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 2: Service Quality */}
        <div className="bg-[#0B2C3D] rounded-[3rem] p-10 shadow-xl text-white flex flex-col group relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -mr-16 -mt-16 rounded-full"></div>
          <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center mb-8 text-[#C9A24D] group-hover:scale-110 transition-transform">
            <Sparkles size={40} />
          </div>
          <h2 className="text-2xl font-black mb-6">التزامنا بالخدمة</h2>
          <ul className="space-y-5">
            {[
              "إنجاز معاملاتك بالسرعة والدقة المطلوبة.",
              "توفير معلومات دقيقة، واضحة وشاملة.",
              "تبسيط الإجراءات وتقليل وقت الانتظار.",
              "الشفافية في الرسوم والقرارات الجمركية."
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#1FA4A9] mt-2 shrink-0"></div>
                <p className="text-md text-gray-200 font-bold leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 3: Professionalism */}
        <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col group hover:border-[#1FA4A9]/30 transition-all">
          <div className="w-20 h-20 bg-[#1FA4A9] bg-opacity-10 rounded-[2rem] flex items-center justify-center mb-8 text-[#1FA4A9] group-hover:scale-110 transition-transform">
            <UserCheck size={40} />
          </div>
          <h2 className="text-2xl font-black text-[#0B2C3D] mb-6">مظهرنا المهني</h2>
          <ul className="space-y-5">
            {[
              "التواجد في مواقع الخدمة في الوقت المحدد.",
              "الالتزام بالزي الرسمي والهندام المهني النظيف.",
              "إبراز شارة التعريف الخاصة بالموظف بوضوح.",
              "الاستعداد الدائم للمساعدة وتقديم الدعم."
            ].map((text, i) => (
              <li key={i} className="flex items-start gap-4">
                <div className="w-2 h-2 rounded-full bg-[#1FA4A9] mt-2 shrink-0"></div>
                <p className="text-md text-gray-600 font-bold leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Official Stamp & Closing Section */}
      <div className="max-w-4xl mx-auto bg-white rounded-[3rem] p-12 shadow-sm border border-gray-100 text-center relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-gray-50 -mr-32 -mb-32 rounded-full -z-0"></div>
        <div className="relative z-10">
          <Heart size={48} className="text-[#C9A24D] mx-auto mb-6" />
          <h3 className="text-2xl font-black text-[#0B2C3D] mb-4">تعهدنا المهني</h3>
          <p className="text-gray-500 font-bold italic mb-10 text-lg leading-relaxed px-10">
            "إننا نؤمن بأن كل متعامل هو شريك في نجاحنا، ونتعهد ببذل قصارى جهدنا لضمان أن تكون كل تجربة جمركية في دبي هي تجربة سعيدة، آمنة ومتميزة."
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 pt-8 border-t border-gray-100">
             <div className="flex flex-col items-center">
                <ShieldCheck size={32} className="text-[#1FA4A9] mb-2" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">معتمد لدى قطاع السعادة</span>
             </div>
             <div className="flex flex-col items-center">
                <Clock size={32} className="text-[#C9A24D] mb-2" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">متاح 24/7 عبر القنوات الذكية</span>
             </div>
             <div className="flex flex-col items-center">
                <MessageCircle size={32} className="text-[#0B2C3D] mb-2" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">تواصل معنا عبر 80080080</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
