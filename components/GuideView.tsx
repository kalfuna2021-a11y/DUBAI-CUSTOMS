
import React, { useState } from 'react';
import { BookOpen, Search, ChevronLeft, Bookmark, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import { GUIDE_DATA } from '../constants';

export const GuideView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState(GUIDE_DATA[0].id);

  const filteredGuide = GUIDE_DATA.filter(section => 
    section.title.includes(searchTerm) || section.content.includes(searchTerm)
  );

  const currentSection = GUIDE_DATA.find(s => s.id === activeSection) || GUIDE_DATA[0];

  return (
    <div className="flex h-[calc(100vh-64px)] bg-[#F2F4F6] overflow-hidden">
      {/* Sidebar Navigation */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="text-[#1FA4A9]" size={24} />
            <h2 className="text-xl font-bold text-[#0B2C3D]">دليل العملاء</h2>
          </div>
          <div className="relative">
            <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="بحث في فصول الدليل..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-xl pr-10 pl-4 py-3 text-sm focus:ring-2 focus:ring-[#1FA4A9] outline-none"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-2">
          {filteredGuide.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full text-right p-4 rounded-xl transition-all flex items-center justify-between group ${
                activeSection === section.id 
                  ? 'bg-[#0B2C3D] text-white shadow-lg' 
                  : 'hover:bg-[#1FA4A9] hover:bg-opacity-5 text-gray-600'
              }`}
            >
              <div className="flex flex-col">
                <span className="text-[10px] opacity-60 font-bold mb-0.5">الفصل {section.id}</span>
                <span className="text-sm font-bold truncate max-w-[180px]">{section.title}</span>
              </div>
              <ChevronLeft size={16} className={activeSection === section.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} />
            </button>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto custom-scroll p-8 md:p-12">
        <div className="max-w-4xl mx-auto animate-fade-in">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#1FA4A9] bg-opacity-10 rounded-2xl flex items-center justify-center">
                <ShieldCheck size={30} className="text-[#1FA4A9]" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#0B2C3D]">{currentSection.title}</h1>
                <p className="text-gray-500 font-medium">مرجع الإجراءات الرسمية المعتمد - الإصدار 3.03</p>
              </div>
            </div>
            <button className="flex items-center gap-2 text-[#C9A24D] hover:underline font-bold text-sm">
              <Bookmark size={18} />
              حفظ المرجع
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-gray-100 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9]"></div>
            <h3 className="text-xl font-bold text-[#0B2C3D] mb-6 flex items-center gap-2">
              <Info size={20} className="text-[#1FA4A9]" />
              نظرة عامة على الإجراء
            </h3>
            <p className="text-lg text-[#0B2C3D] opacity-80 leading-relaxed mb-8">
              {currentSection.content}
            </p>

            {currentSection.subsections && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 border-t border-gray-100 pt-10">
                {currentSection.subsections.map((sub, i) => (
                  <div key={i} className="bg-[#F2F4F6] p-6 rounded-3xl relative group hover:bg-[#1FA4A9] hover:bg-opacity-5 transition-colors">
                    <h4 className="font-bold text-[#0B2C3D] mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#1FA4A9]"></div>
                      {sub.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {sub.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#0B2C3D] bg-opacity-5 border border-[#0B2C3D] border-opacity-10 rounded-3xl p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-white">
                <ExternalLink size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#0B2C3D]">هل تحتاج إلى مزيد من التفاصيل؟</p>
                <p className="text-xs text-gray-500">يمكنك مراجعة الدليل الكامل عبر بوابة جمارك دبي الرسمية</p>
              </div>
            </div>
            <a 
              href="https://www.dubaicustoms.gov.ae" 
              target="_blank" 
              className="bg-[#0B2C3D] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-opacity-90 transition-all"
            >
              زيارة الموقع
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
