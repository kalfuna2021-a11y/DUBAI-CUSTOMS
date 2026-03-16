import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, Search, ShieldCheck, Info, FileText, 
  CheckCircle2, Building2, ExternalLink, Zap, 
  Anchor, Package, Gavel, ClipboardCheck, ArrowRight,
  ChevronDown, Award, X
} from 'lucide-react';
import { IMPORTER_PROCEDURES_DATA } from '../constants';

const ICON_MAP: Record<string, any> = {
  Truck,
  Building2,
  Anchor,
  Package,
  Award,
  ShieldCheck
};

export const ImporterProceduresView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(IMPORTER_PROCEDURES_DATA[0].id);
  const [clearanceForm, setClearanceForm] = useState<any>(null);

  const filteredCategories = IMPORTER_PROCEDURES_DATA.filter(item => 
    item.title.includes(searchTerm) || item.description.includes(searchTerm)
  );

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const handleStartClearance = (procedure: any) => {
    setClearanceForm({
      procedureName: procedure.title,
      mainData: `نوع الإجراء: ${procedure.title}\nالوصف: ${procedure.description}`,
      documents: procedure.documents.join('\n')
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="h-[calc(100vh-64px)] bg-[#F8FAFB] overflow-y-auto custom-scroll p-6 md:p-10"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="mb-12 text-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-[#0B2C3D] rounded-2xl shadow-xl mb-6"
          >
            <ClipboardCheck size={32} className="text-[#C9A24D]" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-black text-[#0B2C3D] mb-4"
          >
            دليل الإجراءات الجمركية للمستوردين
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 font-medium text-lg max-w-2xl mx-auto"
          >
            تصفح الإجراءات والخطوات اللازمة للاستيراد التجاري والشخصي، وتعرف على المستندات المطلوبة لكل عملية.
          </motion.p>
        </div>

        {/* Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative mb-10 max-w-2xl mx-auto"
        >
          <Search size={20} className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="ابحث في الإجراءات، الخطوات، أو المستندات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border-2 border-gray-100 rounded-2xl pr-14 pl-6 py-4 text-sm focus:ring-4 focus:ring-[#1FA4A9]/20 focus:border-[#1FA4A9] outline-none font-bold text-[#0B2C3D] placeholder:text-gray-400 shadow-sm transition-all"
          />
        </motion.div>

        {/* Accordion List */}
        <div className="space-y-4">
          <AnimatePresence>
            {filteredCategories.map((procedure, index) => {
              const Icon = ICON_MAP[procedure.icon] || Truck;
              const isExpanded = expandedId === procedure.id;

              return (
                <motion.div 
                  key={procedure.id} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className={`bg-white rounded-[2rem] border-2 transition-all duration-300 overflow-hidden ${
                    isExpanded ? 'border-[#1FA4A9] shadow-xl' : 'border-gray-100 shadow-sm hover:border-gray-200'
                  }`}
                >
                  {/* Accordion Header */}
                  <button 
                    onClick={() => toggleAccordion(procedure.id)}
                    className="w-full flex items-center justify-between p-6 md:p-8 text-right focus:outline-none group"
                  >
                    <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-colors ${
                        isExpanded ? 'bg-[#1FA4A9] text-white' : 'bg-[#F2F4F6] text-[#0B2C3D] group-hover:bg-[#0B2C3D] group-hover:text-white'
                      }`}>
                        <Icon size={24} />
                      </div>
                      <div>
                        <h3 className={`text-xl font-black mb-1 transition-colors ${isExpanded ? 'text-[#1FA4A9]' : 'text-[#0B2C3D]'}`}>
                          {procedure.title}
                        </h3>
                        <p className="text-sm text-gray-500 font-medium line-clamp-1">
                          {procedure.description}
                        </p>
                      </div>
                    </div>
                    <motion.div 
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isExpanded ? 'bg-[#1FA4A9]/10 text-[#1FA4A9]' : 'bg-gray-50 text-gray-400 group-hover:bg-gray-100'}`}
                    >
                      <ChevronDown size={20} />
                    </motion.div>
                  </button>

                  {/* Accordion Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="p-6 md:p-8 pt-0 border-t border-gray-50">
                          <div className="grid lg:grid-cols-2 gap-10 mt-8">
                            {/* Steps Section */}
                            <div className="space-y-6">
                              <h4 className="text-xs font-black text-[#1FA4A9] uppercase tracking-[0.2em] flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-[#1FA4A9]/10 flex items-center justify-center">
                                  <ArrowRight size={16} />
                                </div>
                                المسار الإجرائي خطوة بخطوة
                              </h4>
                              <div className="space-y-4">
                                {procedure.steps.map((step, idx) => (
                                  <motion.div 
                                    key={idx} 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                    className="flex items-start gap-4 p-5 bg-[#F8FAFB] rounded-2xl border border-gray-100 group/step hover:border-[#1FA4A9]/30 transition-colors"
                                  >
                                    <div className="w-8 h-8 rounded-xl bg-[#0B2C3D] text-white flex items-center justify-center text-xs font-black shrink-0 shadow-md group-hover/step:bg-[#1FA4A9] transition-colors">
                                      {idx + 1}
                                    </div>
                                    <p className="text-sm text-[#0B2C3D] font-bold leading-relaxed pt-1">{step}</p>
                                  </motion.div>
                                ))}
                              </div>
                            </div>

                            {/* Documents Section */}
                            <div className="space-y-6">
                              <h4 className="text-xs font-black text-[#C9A24D] uppercase tracking-[0.2em] flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-[#C9A24D]/10 flex items-center justify-center">
                                  <FileText size={16} />
                                </div>
                                المستندات الإلزامية المطلوبة
                              </h4>
                              <div className="grid grid-cols-1 gap-3">
                                {procedure.documents.map((doc, idx) => (
                                  <motion.div 
                                    key={idx} 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 * idx }}
                                    className="flex items-center gap-3 px-5 py-4 bg-white border border-gray-200 rounded-2xl text-sm font-bold text-[#0B2C3D] hover:border-[#C9A24D] hover:shadow-sm transition-all group/doc"
                                  >
                                    <CheckCircle2 size={18} className="text-green-500 shrink-0 group-hover/doc:scale-110 transition-transform" />
                                    {doc}
                                  </motion.div>
                                ))}
                              </div>
                              
                              {/* Tactical Advice */}
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="mt-8 bg-[#0B2C3D] p-6 rounded-3xl text-white relative overflow-hidden shadow-lg group/advice"
                              >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-[#1FA4A9] opacity-10 -mr-12 -mt-12 rounded-full group-hover/advice:scale-150 transition-transform duration-700"></div>
                                <div className="flex items-center gap-3 mb-4 relative z-10">
                                  <Zap size={20} className="text-[#C9A24D] animate-pulse" />
                                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#C9A24D]">
                                    نصيحة تكتيكية للمستورد
                                  </h4>
                                </div>
                                <p className="text-sm font-medium leading-relaxed opacity-90 italic relative z-10">
                                  "تأكد دائماً من أن كافة الوثائق أصلية ومطابقة لما هو في نظام مرسال 2. أي اختلاف بسيط قد يعطل شحنتك."
                                </p>
                              </motion.div>

                              <button
                                onClick={() => handleStartClearance(procedure)}
                                className="mt-6 w-full bg-[#1FA4A9] text-white py-4 rounded-2xl font-black text-lg shadow-lg hover:bg-[#116e72] transition-colors flex items-center justify-center gap-3"
                              >
                                <ClipboardCheck size={24} />
                                بدء التخليص
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {filteredCategories.length === 0 && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white rounded-[2rem] border-2 border-dashed border-gray-200"
            >
              <Search size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-black text-[#0B2C3D] mb-2">لا توجد نتائج</h3>
              <p className="text-gray-500 font-medium">لم نتمكن من العثور على إجراءات تطابق بحثك.</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Clearance Form Modal */}
      <AnimatePresence>
        {clearanceForm && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              <div className="p-6 bg-[#0B2C3D] text-white flex items-center justify-between">
                <h3 className="text-2xl font-black flex items-center gap-3">
                  <ClipboardCheck size={28} className="text-[#C9A24D]" />
                  نموذج التخليص الجمركي
                </h3>
                <button 
                  onClick={() => setClearanceForm(null)}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2">الإجراء الجمركي</label>
                  <input 
                    type="text" 
                    readOnly 
                    value={clearanceForm.procedureName} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#0B2C3D] font-bold outline-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2">البيانات الرئيسية</label>
                  <textarea 
                    readOnly 
                    value={clearanceForm.mainData} 
                    rows={3}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#0B2C3D] font-bold outline-none resize-none"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-black text-gray-700 mb-2">المستندات المطلوبة</label>
                  <textarea 
                    readOnly 
                    value={clearanceForm.documents} 
                    rows={4}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#0B2C3D] font-bold outline-none resize-none"
                  />
                </div>
                
                <button 
                  onClick={() => {
                    alert('تم إرسال الطلب بنجاح');
                    setClearanceForm(null);
                  }}
                  className="w-full bg-[#C9A24D] text-[#0B2C3D] py-4 rounded-xl font-black text-lg shadow-lg hover:bg-[#b59144] transition-colors mt-4"
                >
                  تأكيد وإرسال
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
