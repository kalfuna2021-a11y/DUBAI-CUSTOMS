
import React from 'react';
import { motion } from 'motion/react';
import { 
  Eye, Layout, Shield, Zap, 
  ChevronLeft, Palette, Cpu, 
  Maximize2, Activity, Globe,
  Fingerprint, Search
} from 'lucide-react';
import { AppLogo } from './AppLogo';

interface CreativeVisionViewProps {
  onBack: () => void;
  lang: 'ar' | 'en';
}

export const CreativeVisionView: React.FC<CreativeVisionViewProps> = ({ onBack, lang }) => {
  const isEn = lang === 'en';

  const sections = [
    {
      id: 'arch',
      icon: Layout,
      title: isEn ? "Digital Architecture" : "العمارة الرقمية: المبنى كخلفية",
      subtitle: isEn ? "HQ Background" : "HQ Background",
      content: isEn 
        ? "The HQ building is not just a static image, but a living space. We use architectural photography with clean lines and reflective glass to convey modernity and transparency. Glassmorphism layers float over the building, creating depth and technological luxury."
        : "استخدام صورة المقر الرئيسي ليس كعنصر ثابت، بل كفضاء يعيش فيه المستخدم. اختيار لقطة للمبنى تؤكد على الخطوط الهندسية النظيفة والزجاج العاكس، مما يعكس الحداثة والشفافية. تطبيق طبقات من التمويه والشفافية (Glassmorphism) على العناصر الأمامية بحيث تطفو فوق صورة المبنى.",
      tech: [
        isEn ? "Architectural Photography" : "الصور المعمارية",
        isEn ? "Glassmorphism Layers" : "تأثير الضباب الزجاجي",
        isEn ? "Parallax Lighting" : "طبقات الإضاءة المتحركة"
      ]
    },
    {
      id: 'hud',
      icon: Cpu,
      title: isEn ? "Digital Command Center" : "مركز القيادة الرقمي",
      subtitle: isEn ? "Command Center HUD" : "Command Center HUD",
      content: isEn
        ? "Transporting the user to the main operations room. Angular HUD frames in the four corners display mock live data to enhance the sense of control. A scanning laser line (CSS glow) periodically moves across the screen, mimicking security scanning tech."
        : "نقل المستخدم إلى غرفة العمليات الرئيسية. تصميم إطارات رقمية (HUD) في الزوايا الأربع تعرض بيانات حية وهمية تعزز الإحساس بالسيطرة. طبقة مسح ليزري (Scanning Line) ذهبية أو فيروزية تحاكي تقنيات التفتيش الذكي.",
      tech: [
        isEn ? "Angular HUD Frames" : "إطارات HUD الزاويّة",
        isEn ? "Laser Scanning Line" : "خط المسح الليزري",
        isEn ? "Live Data Simulation" : "محاكاة البيانات الحية"
      ]
    },
    {
      id: 'portal',
      icon: Shield,
      title: isEn ? "Institutional Identity Portal" : "بوابة الهوية المؤسسية",
      subtitle: isEn ? "HQ Portal & Biometrics" : "HQ Portal & Biometrics",
      content: isEn
        ? "Making the entry process secure and distinctive. The logo is framed with beveled edges inspired by Dubai's towers. Biometric verification cues like circular progress bars and 'IDENTITY VERIFIED' badges appear during interactions."
        : "جعل عملية الدخول إجراءً آمنًا ومميزًا. وضع الشعار داخل إطار مستوحى من أبراج دبي. ظهور مؤشرات تحقق حيوي (Biometrics) مثل دوائر التقدم وشارات 'IDENTITY VERIFIED' عند التفاعل مع المستشارين.",
      tech: [
        isEn ? "Beveled Logo Framing" : "تأطير الشعار المشطوف",
        isEn ? "Biometric Verification" : "التحقق الحيوي الرقمي",
        isEn ? "System Status Pulse" : "نبض حالة النظام"
      ]
    },
    {
      id: 'palette',
      icon: Palette,
      title: isEn ? "Color Palette & Emotions" : "لوحة الألوان والمشاعر",
      subtitle: isEn ? "Visual Language" : "Visual Language",
      content: isEn
        ? "Navy Blue (#0A192F) for depth and trust. Radiant Gold (#D4AF37) for value and heritage. Turquoise (#00F0FF) for data and AI. Gradients create a 3D architectural depth."
        : "الكحلي الليلي (#0A192F) يمثل العمق والثقة. الذهبي المشع (#D4AF37) يمثل القيمة والتراث. الفيروزي (#00F0FF) يمثل الذكاء الاصطناعي وتدفق البيانات. التدرجات تعطي إيحاءً بالعمق المعماري.",
      tech: [
        isEn ? "Deep Navy Base" : "الكحلي العميق",
        isEn ? "Heritage Gold Accents" : "الذهبي التراثي",
        isEn ? "AI Turquoise Flow" : "الفيروزي التقني"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0B2C3D] text-white relative overflow-hidden font-sans">
      {/* Background Building (HQ) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/architecture-modern-glass/1920/1080?blur=2" 
          alt="Dubai Customs HQ" 
          className="w-full h-full object-cover opacity-20 scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B2C3D]/90 via-[#0B2C3D]/70 to-[#0B2C3D]"></div>
      </div>

      {/* HUD Overlay Elements */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        <div className="absolute top-10 left-10 w-64 h-64 border-t-2 border-l-2 border-[#1FA4A9] rounded-tl-[4rem]"></div>
        <div className="absolute top-10 right-10 w-64 h-64 border-t-2 border-r-2 border-[#C9A24D] rounded-tr-[4rem]"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 border-b-2 border-l-2 border-[#C9A24D] rounded-bl-[4rem]"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 border-b-2 border-r-2 border-[#1FA4A9] rounded-br-[4rem]"></div>
        
        {/* Mock Data HUDs */}
        <div className="absolute top-16 left-16 flex flex-col gap-1 text-[10px] font-mono text-[#1FA4A9]">
          <span>SYSTEM_STATUS: SECURE</span>
          <span>ENCRYPTION: AES-256</span>
          <span>AI_CORE: ACTIVE</span>
        </div>
        <div className="absolute bottom-16 right-16 flex flex-col items-end gap-1 text-[10px] font-mono text-[#C9A24D]">
          <span>LATENCY: 12MS</span>
          <span>THROUGHPUT: 1.2 TB/S</span>
          <span>LOCATION: DUBAI_HQ</span>
        </div>

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1FA4A9]/40 to-transparent animate-scan"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-8 pt-32 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-20">
          <button 
            onClick={onBack}
            className="flex items-center gap-3 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-black uppercase tracking-widest">{isEn ? "Back to Portal" : "العودة للبوابة"}</span>
          </button>

          <div className="flex flex-col items-end">
            <h1 className="text-4xl font-black tracking-tighter text-white mb-2">
              {isEn ? "Creative Vision Analysis" : "تحليل الرؤية الإبداعية"}
            </h1>
            <div className="flex items-center gap-3">
              <div className="h-px w-20 bg-gradient-to-l from-[#C9A24D] to-transparent"></div>
              <span className="text-[10px] font-bold text-[#C9A24D] uppercase tracking-[0.4em]">Digital Architecture</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {sections.map((section, idx) => (
            <motion.div 
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-10 rounded-[4rem] border border-white/10 hover:border-[#1FA4A9]/30 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                <section.icon size={120} />
              </div>

              <div className="flex items-center gap-6 mb-8">
                <div className="w-16 h-16 bg-[#0B2C3D] rounded-2xl flex items-center justify-center border border-white/10 shadow-xl">
                  <section.icon size={32} className="text-[#1FA4A9]" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white mb-1">{section.title}</h3>
                  <span className="text-[10px] font-bold text-[#C9A24D] uppercase tracking-[0.3em]">{section.subtitle}</span>
                </div>
              </div>

              <p className="text-lg text-white/70 leading-relaxed mb-10 font-medium">
                {section.content}
              </p>

              <div className="flex flex-wrap gap-3">
                {section.tech.map((t, i) => (
                  <div key={i} className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-[10px] font-black uppercase tracking-widest text-[#1FA4A9]">
                    {t}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary / Conclusion */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 glass-card p-12 rounded-[5rem] border border-[#C9A24D]/20 text-center relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C9A24D]/5 blur-[120px] -z-10"></div>
          
          <AppLogo size={100} className="mx-auto mb-10 opacity-50" />
          
          <h2 className="text-3xl font-black text-white mb-6 uppercase tracking-widest">
            {isEn ? "The Identity Essence" : "جوهر الهوية"}
          </h2>
          
          <p className="text-xl text-white/60 max-w-4xl mx-auto leading-relaxed italic font-serif">
            {isEn 
              ? "This vision goes beyond 'good design' to create a 'sensory identity' for the institution. It is an invitation for the user to 'enter' Dubai Customs, to experience its architectural grandeur and technical precision simultaneously."
              : "الرؤية تتجاوز مفهوم 'التصميم الجيد' إلى خلق 'هوية حسية' للمؤسسة. هي دعوة للمستخدم لكي 'يدخل' إلى دائرة جمارك دبي، ليختبر عظمتها المعمارية ودقتها التقنية في آن واحد."
            }
          </p>
          
          <div className="mt-12 flex items-center justify-center gap-6">
            <div className="flex flex-col items-center">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse mb-2"></div>
              <span className="text-[9px] font-black text-[#1FA4A9] uppercase tracking-widest">Design Standards V4.0</span>
            </div>
            <div className="h-8 w-px bg-white/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-[9px] font-black text-[#C9A24D] uppercase tracking-widest">Dubai Customs Digital Lab</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
