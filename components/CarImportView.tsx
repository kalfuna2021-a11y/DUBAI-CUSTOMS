
import React, { useState, useMemo } from 'react';
import { 
  Car, Calculator, Info, FileText, Gavel, ArrowRight, 
  Banknote, History, CheckCircle2, ChevronLeft, 
  Plus, Coins, ShieldCheck, Truck, ClipboardList, AlertTriangle, Globe
} from 'lucide-react';
import { CAR_DEPRECIATION_RATES, COLORS, VAT_RATES, CURRENCY_SYMBOLS } from '../constants';
import { Country } from '../types';

export const CarImportView: React.FC = () => {
  const [modelYear, setModelYear] = useState<string>('2024');
  const [invoicePrice, setInvoicePrice] = useState<string>('50000');
  const [shippingCost, setShippingCost] = useState<string>('5000');
  const [destination, setDestination] = useState<Country>(Country.UAE);

  const currentYear = new Date().getFullYear();
  const age = Math.max(0, currentYear - parseInt(modelYear));

  const depreciationData = useMemo(() => {
    return CAR_DEPRECIATION_RATES.find(d => d.years === Math.min(age, 10)) || CAR_DEPRECIATION_RATES[0];
  }, [age]);

  const calculations = useMemo(() => {
    const price = parseFloat(invoicePrice) || 0;
    const shipping = parseFloat(shippingCost) || 0;
    const vatRate = VAT_RATES[destination] / 100;
    
    // 1. القيمة بعد الاستهلاك
    const depreciatedValue = price * (depreciationData.remaining / 100);
    
    // 2. قيمة الـ CIF (Value + Shipping)
    const cifValue = depreciatedValue + shipping;
    
    // 3. الرسوم الجمركية (5% ثابتة لدول التعاون)
    const customsDuty = cifValue * 0.05;
    
    // 4. ضريبة القيمة المضافة (5% للإمارات، 15% للسعودية)
    const vatAmount = (cifValue + customsDuty) * vatRate;
    
    return {
      depreciatedValue,
      cifValue,
      customsDuty,
      vatAmount,
      total: customsDuty + vatAmount
    };
  }, [invoicePrice, shippingCost, depreciationData, destination]);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#C9A24D] bg-opacity-10 px-6 py-2 rounded-full border border-[#C9A24D] border-opacity-20 shadow-sm">
            <Car className="text-[#C9A24D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D] uppercase tracking-widest">منظومة تثمين السيارات - وجهات خليجية</span>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0B2C3D] mb-3">حاسبة الرسوم الجمركية والضريبية</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">أداة تفاعلية تدعم التبديل الذكي بين قوانين الإمارات والسعودية.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Input Form Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-gray-100 flex flex-col gap-8">
            <h3 className="text-xl font-black text-[#0B2C3D] flex items-center gap-3">
               <Globe size={24} className="text-[#1FA4A9]" />
               بلد الوجهة والعملة
            </h3>
            
            <div className="flex bg-[#F2F4F6] p-1.5 rounded-2xl">
               <button 
                onClick={() => setDestination(Country.UAE)}
                className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${destination === Country.UAE ? 'bg-[#0B2C3D] text-white shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
               >
                 الإمارات (5%)
               </button>
               <button 
                onClick={() => setDestination(Country.KSA)}
                className={`flex-1 py-3 rounded-xl text-xs font-black transition-all ${destination === Country.KSA ? 'bg-[#0B2C3D] text-white shadow-lg' : 'text-gray-400 hover:text-[#0B2C3D]'}`}
               >
                 السعودية (15%)
               </button>
            </div>

            <div className="space-y-6 pt-4 border-t border-gray-50">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">سنة الصنع (الموديل)</label>
                <select 
                  value={modelYear}
                  onChange={(e) => setModelYear(e.target.value)}
                  className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-black text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                >
                  {Array.from({ length: 20 }, (_, i) => currentYear - i).map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">سعر الشراء (الفاتورة) - {CURRENCY_SYMBOLS[destination]}</label>
                <input 
                  type="number"
                  value={invoicePrice}
                  onChange={(e) => setInvoicePrice(e.target.value)}
                  className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-black text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">تكلفة الشحن - {CURRENCY_SYMBOLS[destination]}</label>
                <input 
                  type="number"
                  value={shippingCost}
                  onChange={(e) => setShippingCost(e.target.value)}
                  className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-black text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results & Calculations */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-[#0B2C3D] rounded-[4rem] p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full blur-3xl -mr-32 -mt-32"></div>
              
              <div className="relative z-10">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
                    <div>
                       <h2 className="text-[12px] font-black text-[#C9A24D] uppercase tracking-[0.4em] mb-2">Automated Tax Calculation</h2>
                       <h3 className="text-4xl font-black">إجمالي المستحقات (جمارك + VAT)</h3>
                    </div>
                    <div className="bg-white/10 px-8 py-4 rounded-[2rem] border border-white/20 text-center">
                       <p className="text-[10px] font-black text-[#1FA4A9] uppercase mb-1">صافي الدفع المطلوب</p>
                       <p className="text-4xl font-black text-[#C9A24D]">{calculations.total.toLocaleString()} <span className="text-xs">{CURRENCY_SYMBOLS[destination]}</span></p>
                    </div>
                 </div>

                 <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                       <div className="flex justify-between items-center border-b border-white/10 pb-4">
                          <span className="text-blue-100/60 font-bold">نسبة الاستهلاك</span>
                          <span className="text-lg font-black text-[#C9A24D]">{depreciationData.rate}%</span>
                       </div>
                       <div className="flex justify-between items-center border-b border-white/10 pb-4">
                          <span className="text-blue-100/60 font-bold">قيمة الـ CIF المعتمدة</span>
                          <span className="text-lg font-black">{calculations.cifValue.toLocaleString()}</span>
                       </div>
                    </div>
                    
                    <div className="space-y-6">
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                          <div className="flex justify-between items-center mb-4">
                             <span className="text-xs font-black uppercase text-[#1FA4A9]">الرسوم الجمركية (5%)</span>
                             <span className="text-xl font-black">{calculations.customsDuty.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between items-center">
                             <span className="text-xs font-black uppercase text-[#C9A24D]">ضريبة القيمة المضافة ({VAT_RATES[destination]}%)</span>
                             <span className="text-xl font-black">{calculations.vatAmount.toLocaleString()}</span>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 p-8 flex items-start gap-6">
              <AlertTriangle className="text-amber-600 shrink-0" size={32} />
              <div>
                 <h4 className="text-lg font-black text-amber-900 mb-2">تنبيه ذكي للوجهة</h4>
                 <p className="text-sm text-amber-800 font-bold leading-relaxed">
                   النظام يقوم تلقائياً بتبديل نسبة الضريبة بناءً على الدولة المختارة. تذكر أن نسبة الـ 15% المطبقة في السعودية تُحسب على (قيمة السيارة + الرسوم الجمركية) وفقاً للنظام الضريبي السعودي الموحد.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
