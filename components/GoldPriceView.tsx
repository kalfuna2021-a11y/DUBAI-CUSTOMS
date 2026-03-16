
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Coins, RefreshCw, TrendingUp, Calculator, ShieldCheck, 
  ExternalLink, Info, Globe, ArrowUpRight, 
  ArrowDownRight, Search, Loader2, Link as LinkIcon, Clock, CheckCircle2,
  TrendingDown, Activity, AlertCircle, Scale, Database, Zap, ArrowRightLeft,
  Smartphone, BellRing, Share2, Banknote, ArrowLeftRight, Landmark, Edit, Save, X
} from 'lucide-react';
import { fetchLiveGoldPricesFromSource } from '../geminiService';

interface GoldRate {
  carat: string;
  sellPrice: number;
  buyPrice?: number;
  usdSell: number;
  usdBuy?: number;
  label?: string;
}

type CalcMode = 'WeightToMoney' | 'MoneyToWeight';
type CurrencyMode = 'AED' | 'USD';

export const GoldPriceView: React.FC = () => {
  const [lastUpdated, setLastUpdated] = useState<string>('---');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [inputValue, setInputValue] = useState<number>(1);
  const [calcMode, setCalcMode] = useState<CalcMode>('WeightToMoney');
  const [currencyMode, setCurrencyMode] = useState<CurrencyMode>('AED');
  const [selectedCarat, setSelectedCarat] = useState<string>("24K");
  const [marketStatus, setMarketStatus] = useState<string>('جاري الربط مع goldtrade.ae...');
  const [rates, setRates] = useState<GoldRate[]>([]);
  
  const [ouncePrice, setOuncePrice] = useState<number>(0);
  const [kilogramPrice, setKilogramPrice] = useState<number>(0);

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingRates, setEditingRates] = useState<GoldRate[]>([]);
  const [editingOuncePrice, setEditingOuncePrice] = useState<number>(0);
  const [editingKilogramPrice, setEditingKilogramPrice] = useState<number>(0);

  const loadLivePrices = async (forceLive = false) => {
    setIsRefreshing(true);
    try {
      if (!forceLive) {
        const saved = localStorage.getItem('manualGoldRates');
        if (saved) {
          const parsed = JSON.parse(saved);
          setRates(parsed.rates);
          setOuncePrice(parsed.ouncePrice);
          setKilogramPrice(parsed.kilogramPrice);
          setLastUpdated(parsed.lastUpdated);
          setMarketStatus('تم تحميل الأسعار المعدلة يدوياً');
          setIsRefreshing(false);
          return;
        }
      }

      const data = await fetchLiveGoldPricesFromSource();
      if (data && data.rates) {
        setRates(data.rates as any);
        setOuncePrice(data.ouncePrice);
        setKilogramPrice(data.kilogramPrice);
        setLastUpdated(data.lastUpdatedSource);
        setMarketStatus(data.marketStatusAr);
        if (forceLive) {
          localStorage.removeItem('manualGoldRates');
        }
      }
    } catch (error: any) {
      setMarketStatus(error.message || 'عذراً، فشل الاتصال بالمصدر المباشر.');
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadLivePrices();
  }, []);

  const handleSaveManualPrices = () => {
    const manualData = {
      rates: editingRates,
      ouncePrice: editingOuncePrice,
      kilogramPrice: editingKilogramPrice,
      lastUpdated: new Date().toLocaleString('ar-AE') + ' (تعديل يدوي)'
    };
    localStorage.setItem('manualGoldRates', JSON.stringify(manualData));
    setRates(editingRates);
    setOuncePrice(editingOuncePrice);
    setKilogramPrice(editingKilogramPrice);
    setLastUpdated(manualData.lastUpdated);
    setMarketStatus('تم تحميل الأسعار المعدلة يدوياً');
    setIsEditModalOpen(false);
  };

  const calculateResult = () => {
    const rateItem = rates.find(r => r.carat === selectedCarat);
    const rate = currencyMode === 'AED' ? (rateItem?.sellPrice || 0) : (rateItem?.usdSell || 0);
    if (rate === 0) return '---';
    
    if (calcMode === 'WeightToMoney') {
      return (inputValue * rate).toLocaleString('ar-AE', { minimumFractionDigits: 2 });
    } else {
      return (inputValue / rate).toLocaleString('ar-AE', { minimumFractionDigits: 3 });
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24">
      <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 relative">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 bg-[#0B2C3D] rounded-[2.5rem] flex items-center justify-center text-[#C9A24D] shadow-2xl border-2 border-[#C9A24D] relative overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-tr from-[#1FA4A9] to-transparent opacity-20"></div>
             <Coins size={40} className={isRefreshing ? 'animate-spin' : ''} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-2">
               <span className="text-[10px] bg-[#C9A24D] text-[#0B2C3D] px-3 py-1 rounded-full font-black uppercase tracking-widest shadow-sm">UAE LIVE MARKET</span>
               <div className="flex items-center gap-1.5 text-[10px] text-[#1FA4A9] font-black uppercase tracking-widest bg-[#1FA4A9]/10 px-3 py-1 rounded-lg border border-[#1FA4A9]/20">
                  <LinkIcon size={12} />
                  goldtrade.ae
               </div>
            </div>
            <h1 className="text-5xl font-black text-[#0B2C3D] tracking-tighter">نشرة أسعار الذهب اللحظية</h1>
            <p className="text-gray-500 font-bold text-lg mt-1 opacity-70">بيانات التثمين المعتمدة بناءً على سعر السوق اليومي في دبي.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-6 bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 relative group">
            <div className="absolute top-0 right-0 w-2 h-full bg-[#1FA4A9] rounded-l-full"></div>
            <div className="text-left md:text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">آخر تحديث للسعر</p>
              <p className="text-md font-black text-[#0B2C3D] dir-ltr">{lastUpdated}</p>
            </div>
            <button onClick={() => loadLivePrices(true)} disabled={isRefreshing} className="w-16 h-16 bg-[#0B2C3D] rounded-2xl flex items-center justify-center text-[#C9A24D] shadow-xl hover:scale-110 transition-all" title="تحديث من المصدر">
              {isRefreshing ? <Loader2 size={32} className="animate-spin" /> : <RefreshCw size={32} />}
            </button>
          </div>
          <button 
            onClick={() => { 
              setEditingRates([...rates.map(r => ({...r}))]); 
              setEditingOuncePrice(ouncePrice);
              setEditingKilogramPrice(kilogramPrice);
              setIsEditModalOpen(true); 
            }} 
            className="h-16 px-6 bg-white rounded-[2rem] flex items-center justify-center text-[#0B2C3D] shadow-sm border border-gray-100 hover:bg-gray-50 transition-all font-black text-sm gap-2"
          >
            <Edit size={20} className="text-[#C9A24D]" /> تعديل يدوي
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
         <div className="bg-[#0B2C3D] p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#C9A24D] opacity-10 -mr-12 -mt-12 rounded-full blur-3xl"></div>
            <div className="relative z-10">
               <span className="text-sm font-black opacity-60">سعر الأونصة</span>
               <div className="flex items-baseline gap-2 mb-2 mt-4">
                  <span className="text-4xl font-black text-[#C9A24D]">{ouncePrice.toLocaleString('ar-AE')}</span>
                  <span className="text-xs font-bold text-gray-400">درهم</span>
               </div>
            </div>
         </div>
         <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 relative overflow-hidden group">
            <div className="relative z-10">
               <span className="text-sm font-black text-gray-400">سعر جرام الذهب (صافي 24K)</span>
               <div className="flex items-baseline gap-2 mb-2 mt-4">
                  <span className="text-4xl font-black text-[#0B2C3D]">{rates.find(r => r.carat === '24K')?.sellPrice?.toLocaleString('ar-AE') || '---'}</span>
                  <span className="text-xs font-bold text-gray-400">درهم</span>
               </div>
            </div>
         </div>
         <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 relative overflow-hidden group">
            <div className="relative z-10">
               <span className="text-sm font-black text-gray-400">سعر الكيلوجرام</span>
               <div className="flex items-baseline gap-2 mb-2 mt-4">
                  <span className="text-4xl font-black text-[#0B2C3D]">{kilogramPrice.toLocaleString('ar-AE')}</span>
                  <span className="text-xs font-bold text-gray-400">درهم</span>
               </div>
            </div>
         </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="bg-white rounded-[4rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-10 border-b border-gray-50 bg-gray-50/30 flex justify-between items-center">
               <h2 className="text-2xl font-black text-[#0B2C3D] flex items-center gap-3"><Activity size={24} /> تفاصيل الفئات والعملات</h2>
               <div className="flex bg-white p-1 rounded-xl shadow-inner border border-gray-200">
                  <button onClick={() => setCurrencyMode('AED')} className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${currencyMode === 'AED' ? 'bg-[#0B2C3D] text-white shadow-md' : 'text-gray-400'}`}>AED</button>
                  <button onClick={() => setCurrencyMode('USD')} className={`px-6 py-2 rounded-lg text-xs font-black transition-all ${currencyMode === 'USD' ? 'bg-[#0B2C3D] text-white shadow-md' : 'text-gray-400'}`}>USD</button>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-right">
                  <thead className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-100">
                     <tr>
                        <th className="px-10 py-6">وحدة الذهب</th>
                        <th className="px-10 py-6">سعر البيع المعتمد ({currencyMode})</th>
                        <th className="px-10 py-6">البيان الوظيفي</th>
                        <th className="px-10 py-6 text-center">الحالة</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                     {rates.map((rate, i) => (
                        <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                           <td className="px-10 py-8 font-black text-[#0B2C3D]">{rate.carat}</td>
                           <td className="px-10 py-8 font-black text-[#1FA4A9] text-lg">
                              {currencyMode === 'AED' ? rate.sellPrice.toLocaleString() : rate.usdSell.toLocaleString()}
                           </td>
                           <td className="px-10 py-8 text-xs text-gray-500 font-bold">{rate.label}</td>
                           <td className="px-10 py-8 text-center"><span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black">فعّال</span></td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-[#0B2C3D] p-10 rounded-[3.5rem] text-white shadow-2xl relative overflow-hidden border-b-8 border-[#C9A24D]">
             <h3 className="text-xl font-black mb-8 flex items-center gap-3">
               <Calculator size={24} className="text-[#C9A24D]" /> حاسبة التثمين
             </h3>
             <div className="space-y-6 relative z-10">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">اختر الفئة</label>
                   <select value={selectedCarat} onChange={(e) => setSelectedCarat(e.target.value)} className="w-full bg-white/10 border-2 border-white/10 rounded-2xl px-6 py-4 font-black outline-none focus:border-[#C9A24D] appearance-none cursor-pointer">
                      {rates.map(r => <option key={r.carat} value={r.carat} className="text-black">{r.carat}</option>)}
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">{calcMode === 'WeightToMoney' ? 'أدخل الكمية / الوزن' : 'أدخل المبلغ المالي'}</label>
                   <input type="number" value={inputValue} onChange={(e) => setInputValue(Number(e.target.value))} className="w-full bg-white/10 border-2 border-white/10 rounded-2xl px-6 py-4 font-black outline-none focus:border-[#C9A24D]" />
                </div>
                <div className="pt-6 border-t border-white/10">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-center">القيمة الإجمالية المعتمدة</p>
                   <div className="bg-white/5 p-6 rounded-3xl text-center border border-white/10">
                      <div className="text-3xl font-black text-[#C9A24D]">{calculateResult()}</div>
                      <div className="text-[9px] font-black text-white/30 uppercase mt-1">AED Total Value</div>
                   </div>
                </div>
             </div>
          </div>
          <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 flex items-start gap-4">
             <Info className="text-amber-600 shrink-0" size={24} />
             <p className="text-xs text-amber-900 font-bold leading-relaxed italic">
               ملاحظة: هذه الأسعار هي المرجع الرسمي للتقييم المبدئي. للكميات التجارية، يرجى مراجعة إدارة السياسات والتشريعات.
             </p>
          </div>
        </div>
      </div>

      {/* Edit Prices Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-10 w-full max-w-3xl shadow-2xl relative max-h-[90vh] overflow-y-auto custom-scroll">
            <button onClick={() => setIsEditModalOpen(false)} className="absolute top-8 right-8 text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
            <h2 className="text-3xl font-black text-[#0B2C3D] mb-8 flex items-center gap-3">
              <Edit size={28} className="text-[#C9A24D]" /> تعديل أسعار الذهب يدوياً
            </h2>
            
            <div className="space-y-6">
              {editingRates.map((rate, index) => (
                <div key={rate.carat} className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-24 text-center font-black text-xl text-[#0B2C3D]">{rate.carat}</div>
                  <div className="flex-1 space-y-2 w-full">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سعر البيع (AED)</label>
                    <input 
                      type="number" 
                      value={rate.sellPrice} 
                      onChange={(e) => {
                        const newRates = [...editingRates];
                        newRates[index].sellPrice = Number(e.target.value);
                        setEditingRates(newRates);
                      }}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold outline-none focus:border-[#C9A24D]"
                    />
                  </div>
                  <div className="flex-1 space-y-2 w-full">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سعر البيع (USD)</label>
                    <input 
                      type="number" 
                      value={rate.usdSell} 
                      onChange={(e) => {
                        const newRates = [...editingRates];
                        newRates[index].usdSell = Number(e.target.value);
                        setEditingRates(newRates);
                      }}
                      className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold outline-none focus:border-[#C9A24D]"
                    />
                  </div>
                </div>
              ))}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سعر الأونصة (AED)</label>
                  <input 
                    type="number" 
                    value={editingOuncePrice} 
                    onChange={(e) => setEditingOuncePrice(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold outline-none focus:border-[#C9A24D]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">سعر الكيلوجرام (AED)</label>
                  <input 
                    type="number" 
                    value={editingKilogramPrice} 
                    onChange={(e) => setEditingKilogramPrice(Number(e.target.value))}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 font-bold outline-none focus:border-[#C9A24D]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <button 
                onClick={handleSaveManualPrices}
                className="flex-1 bg-[#0B2C3D] text-white py-4 rounded-2xl font-black text-lg hover:bg-[#1FA4A9] transition-all flex items-center justify-center gap-2"
              >
                <Save size={20} /> حفظ التعديلات
              </button>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="px-8 bg-gray-100 text-gray-600 py-4 rounded-2xl font-black text-lg hover:bg-gray-200 transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
