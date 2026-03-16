
import React, { useState, useMemo, useEffect } from 'react';
import { 
  Megaphone, Search, ExternalLink, Calendar, Hash, ArrowLeft, 
  Info, FileText, X, Download, ShieldCheck, Printer, Share2, 
  Filter, BellRing, Smartphone, Copy, Check, ChevronRight, 
  ChevronLeft, Anchor, SlidersHorizontal, ChevronDown, ChevronUp, 
  History, RefreshCw, Loader2, Globe, QrCode 
} from 'lucide-react';
import { CUSTOMS_NOTICES_DATA } from '../constants';
import { CustomsNotice } from '../types';
import QRCode from 'qrcode';
import { downloadAsDocument, printReport } from '../utils/downloadUtils';

export const CustomsNoticesView: React.FC = () => {
  const [notices, setNotices] = useState<CustomsNotice[]>(CUSTOMS_NOTICES_DATA);
  const [searchTerm, setSearchTerm] = useState('');
  const [contentSearchTerm, setContentSearchTerm] = useState('');
  const [noticeNumberFilter, setNoticeNumberFilter] = useState('');
  const [selectedNoticeId, setSelectedNoticeId] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>('الكل');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(new Date());

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSync(new Date());
    }, 2000);
  };

  const selectedNotice = useMemo(() => 
    notices.find(n => n.id === selectedNoticeId) || null
  , [selectedNoticeId, notices]);

  const filteredNotices = useMemo(() => {
    return notices.filter(notice => {
      const matchesSearch = !searchTerm || notice.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesContent = !contentSearchTerm || notice.content.toLowerCase().includes(contentSearchTerm.toLowerCase());
      const matchesNumber = !noticeNumberFilter || notice.number.includes(noticeNumberFilter);
      const matchesYear = selectedYear === 'الكل' || notice.year === selectedYear;
      return matchesSearch && matchesContent && matchesNumber && matchesYear;
    });
  }, [searchTerm, contentSearchTerm, noticeNumberFilter, selectedYear, notices]);

  const handleDownloadNotice = () => {
    if (!selectedNotice) return;
    downloadAsDocument(
      selectedNotice.title,
      `إعلان جمركي رقم: ${selectedNotice.number}/${selectedNotice.year}\nتاريخ الإصدار: ${selectedNotice.date}\n\n${selectedNotice.content}`,
      `Dubai_Customs_Notice_${selectedNotice.number}_${selectedNotice.year}`
    );
  };

  const navigateNotice = (direction: 'next' | 'prev') => {
    if (!selectedNoticeId) return;
    const currentIndex = filteredNotices.findIndex(n => n.id === selectedNoticeId);
    if (direction === 'next' && currentIndex < filteredNotices.length - 1) {
      setSelectedNoticeId(filteredNotices[currentIndex + 1].id);
    } else if (direction === 'prev' && currentIndex > 0) {
      setSelectedNoticeId(filteredNotices[currentIndex - 1].id);
    }
  };

  useEffect(() => {
    if (selectedNotice && selectedNotice.url !== '#') {
      QRCode.toDataURL(selectedNotice.url, {
        width: 400,
        margin: 2,
        color: { dark: '#0B2C3D', light: '#FFFFFF' },
      })
      .then(url => setQrCodeDataUrl(url))
      .catch(err => console.error(err));
    } else {
      setQrCodeDataUrl(null);
    }
  }, [selectedNotice]);

  const handleShare = (notice: CustomsNotice) => {
    if (navigator.share) {
      navigator.share({
        title: notice.title,
        text: `إعلان جمركي رقم ${notice.number}/${notice.year}: ${notice.title}`,
        url: notice.url !== '#' ? notice.url : window.location.href,
      }).catch(console.error);
    }
  };

  const copyReference = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-20">
      
      {/* Standalone QR Modal */}
      {isQRModalOpen && qrCodeDataUrl && selectedNotice && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-6 bg-[#0B2C3D]/90 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-[4rem] p-12 shadow-2xl border-4 border-[#C9A24D] max-w-lg w-full flex flex-col items-center text-center relative">
            <button 
              onClick={() => setIsQRModalOpen(false)}
              className="absolute top-8 left-8 p-3 hover:bg-gray-100 rounded-2xl transition-all text-gray-400 hover:text-red-500"
            >
              <X size={24} />
            </button>
            <div className="w-16 h-16 bg-[#1FA4A9]/10 rounded-2xl flex items-center justify-center text-[#1FA4A9] mb-6">
              <QrCode size={32} />
            </div>
            <h3 className="text-2xl font-black text-[#0B2C3D] mb-2">رمز الاستجابة السريع للقرار</h3>
            <p className="text-gray-400 font-bold mb-8 uppercase tracking-widest text-[10px]">Secure Digital Link Transfer</p>
            
            <div className="bg-gray-50 p-6 rounded-[2.5rem] border-2 border-gray-100 mb-8 shadow-inner">
               <img src={qrCodeDataUrl} alt="QR Code Large" className="w-64 h-64 rounded-xl mix-blend-multiply" />
            </div>

            <div className="w-full space-y-4">
               <div className="bg-blue-50 p-5 rounded-2xl border border-blue-100 text-right">
                  <p className="text-[10px] font-black text-blue-900 uppercase mb-1 tracking-widest">محتوى الرابط</p>
                  <p className="text-xs font-bold text-blue-700 truncate">{selectedNotice.url}</p>
               </div>
               <div className="flex gap-4">
                  <a 
                    href={qrCodeDataUrl} 
                    download={`QR_Notice_${selectedNotice.number}.png`}
                    className="flex-1 bg-[#0B2C3D] text-[#C9A24D] py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                  >
                    <Download size={20} />
                    تحميل الرمز
                  </a>
                  <button 
                    onClick={() => setIsQRModalOpen(false)}
                    className="px-8 py-4 bg-gray-100 text-gray-500 rounded-2xl font-black hover:bg-gray-200 transition-all"
                  >
                    إغلاق
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <Megaphone className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D]">الإعلانات الجمركية الرسمية (نظام مرساة)</span>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0B2C3D] mb-3">تحديثات الأنظمة والقرارات</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">الوصول الفوري للنصوص والصور التوضيحية للإعلانات الجمركية الصادرة.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={handleSync}
            disabled={isSyncing}
            className={`px-6 py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center gap-3 shrink-0 bg-white border border-gray-200 text-[#0B2C3D] hover:bg-gray-50 active:scale-95 disabled:opacity-50`}
          >
            {isSyncing ? <Loader2 size={20} className="animate-spin text-[#1FA4A9]" /> : <RefreshCw size={20} className="text-[#1FA4A9]" />}
            {isSyncing ? 'جاري المزامنة...' : 'تحديث من الموقع الرسمي'}
          </button>
          <button 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className={`px-6 py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center gap-3 shrink-0 ${showAdvanced ? 'bg-[#0B2C3D] text-[#C9A24D]' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}
          >
            <SlidersHorizontal size={20} />
            تصفية متقدمة
          </button>
        </div>
      </div>

      <div className="mb-8 flex items-center gap-4 bg-white/50 px-6 py-3 rounded-2xl border border-gray-100">
         <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <Globe size={14} className="text-[#1FA4A9]" />
            متصل بجمارك دبي: {lastSync.toLocaleTimeString('ar-EG')}
         </div>
         <div className="h-4 w-px bg-gray-200"></div>
         <div className="text-[10px] font-black text-[#1FA4A9] uppercase">المصدر: dubaicustoms.gov.ae</div>
      </div>

      {showAdvanced && (
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 mb-10 animate-fade-in grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2">بحث برقم الإعلان</label>
              <input 
                type="text"
                value={noticeNumberFilter}
                onChange={(e) => setNoticeNumberFilter(e.target.value)}
                placeholder="مثال: 05"
                className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9]"
              />
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2">السنة</label>
              <select 
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9]"
              >
                <option value="الكل">الكل</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>
           </div>
           <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mr-2">بحث في النص</label>
              <input 
                type="text"
                value={contentSearchTerm}
                onChange={(e) => setContentSearchTerm(e.target.value)}
                placeholder="ابحث عن كلمات مثل (إعفاء، تفتيش)..."
                className="w-full bg-[#F2F4F6] border-none rounded-xl px-4 py-3 text-xs font-bold outline-none focus:ring-2 focus:ring-[#1FA4A9]"
              />
           </div>
        </div>
      )}

      {/* Notices Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredNotices.map((notice) => (
          <div 
            key={notice.id} 
            onClick={() => setSelectedNoticeId(notice.id)}
            className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 hover:shadow-2xl transition-all group flex flex-col cursor-pointer relative overflow-hidden"
          >
            <div className="h-48 w-full relative overflow-hidden">
               {notice.imageUrl ? (
                 <img 
                   src={notice.imageUrl} 
                   alt={notice.title} 
                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                 />
               ) : (
                 <div className="w-full h-full bg-gradient-to-tr from-[#0B2C3D] to-[#1FA4A9] flex items-center justify-center">
                    <Megaphone className="text-white/20" size={64} />
                 </div>
               )}
               <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
               <div className="absolute bottom-4 right-4 text-white">
                  <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20">
                     <Calendar size={12} />
                     {notice.date}
                  </div>
               </div>
               <div className="absolute top-4 left-[-35px] bg-[#C9A24D] text-[#0B2C3D] text-[9px] font-black py-1 px-10 -rotate-45 shadow-sm">
                  {notice.year}
               </div>
            </div>

            <div className="p-8 flex flex-col flex-1">
              <div className="mb-4">
                <span className="text-[10px] font-black text-[#1FA4A9] uppercase bg-[#1FA4A9]/10 px-3 py-1 rounded-full border border-[#1FA4A9]/10">إعلان رقم {notice.number}</span>
              </div>
              <h3 className="text-xl font-bold text-[#0B2C3D] mb-6 leading-tight flex-1 group-hover:text-[#1FA4A9] transition-colors">
                {notice.title}
              </h3>
              <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between text-[#1FA4A9] font-black text-xs group-hover:gap-3 transition-all">
                 عرض التفاصيل والوثائق
                 <ArrowLeft size={16} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Document Reader Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-[#0B2C3D]/95 backdrop-blur-xl animate-fade-in overflow-y-auto">
          <div className="bg-[#F8F9FA] w-full max-w-5xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col relative my-auto min-h-[90vh]">
            
            {/* Modal Header */}
            <div className="bg-white border-b border-gray-200 px-8 py-5 flex items-center justify-between sticky top-0 z-30 shadow-sm">
               <div className="flex items-center gap-6">
                 <button onClick={() => setSelectedNoticeId(null)} className="w-12 h-12 flex items-center justify-center bg-gray-100 text-gray-500 rounded-2xl hover:bg-[#0B2C3D] hover:text-white transition-all">
                   <ArrowLeft size={22} className="rotate-180" />
                 </button>
                 <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-xl">
                    <button onClick={() => navigateNotice('prev')} className="text-gray-400 hover:text-[#1FA4A9]" disabled={filteredNotices.findIndex(n => n.id === selectedNoticeId) === 0}><ChevronRight size={20} /></button>
                    <span className="text-xs font-black text-[#0B2C3D] mx-2">
                      {filteredNotices.findIndex(n => n.id === selectedNoticeId) + 1} / {filteredNotices.length}
                    </span>
                    <button onClick={() => navigateNotice('next')} className="text-gray-400 hover:text-[#1FA4A9]" disabled={filteredNotices.findIndex(n => n.id === selectedNoticeId) === filteredNotices.length - 1}><ChevronLeft size={20} /></button>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <button 
                   onClick={() => setIsQRModalOpen(true)}
                   className="flex items-center gap-3 bg-[#0B2C3D] text-[#C9A24D] px-6 py-2.5 rounded-2xl font-black text-sm hover:scale-[1.02] transition-all shadow-lg active:scale-95"
                 >
                   <QrCode size={18} />
                   توليد QR
                 </button>
                 <button 
                   onClick={handleDownloadNotice}
                   className="flex items-center gap-3 bg-[#1FA4A9] text-white px-6 py-2.5 rounded-2xl font-black text-sm hover:bg-[#188b8f] transition-all shadow-lg"
                 >
                   <Download size={18} />
                   تحميل الوثيقة
                 </button>
                 <div className="w-px h-8 bg-gray-200 mx-2"></div>
                 <button onClick={printReport} className="w-12 h-12 flex items-center justify-center bg-white border border-gray-200 text-gray-400 hover:text-[#0B2C3D] rounded-2xl transition-all"><Printer size={18} /></button>
                 <button onClick={() => handleShare(selectedNotice)} className="w-12 h-12 flex items-center justify-center bg-white border border-gray-200 text-gray-400 hover:text-[#0B2C3D] rounded-2xl transition-all"><Share2 size={18} /></button>
                 <button onClick={() => setSelectedNoticeId(null)} className="w-12 h-12 flex items-center justify-center bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"><X size={22} /></button>
               </div>
            </div>

            {/* Document Content Area */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]">
              <div className="flex-1 p-6 md:p-12 overflow-y-auto custom-scroll flex flex-col items-center">
                <div id="printable-area" className="bg-white w-full max-w-[800px] shadow-2xl relative border border-gray-100 flex flex-col min-h-[1100px] overflow-hidden">
                  <div className="px-10 md:px-20 py-16">
                    <div className="flex justify-between items-center mb-16 border-b-2 border-[#0B2C3D] pb-10">
                      <div className="text-right">
                          <h4 className="text-sm font-black text-[#0B2C3D]">حكومة دبي</h4>
                          <h4 className="text-sm font-black text-[#0B2C3D]">جمارك دبي</h4>
                          <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase">Government of Dubai - Dubai Customs</p>
                      </div>
                      <Anchor size={48} className="text-[#0B2C3D]" />
                      <div className="text-left" dir="ltr">
                          <h4 className="text-xs font-black text-[#0B2C3D]">إدارة الاتصال المؤسسي</h4>
                          <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase">Corporate Communication Dept.</p>
                      </div>
                    </div>

                    <div className="text-center mb-12">
                      <div className="bg-gray-100 inline-block px-6 py-2 rounded-lg text-[#0B2C3D] font-black text-md mb-6 border border-gray-200">إعلان جمركي رقم {selectedNotice.number} لسنة {selectedNotice.year}</div>
                      <h1 className="text-3xl md:text-4xl font-black text-[#0B2C3D] leading-tight mb-4">{selectedNotice.title}</h1>
                      <div className="text-gray-400 text-xs font-bold">تاريخ الإصدار: {selectedNotice.date}</div>
                    </div>

                    <div className="flex-1">
                      <p className="text-[#0B2C3D] text-lg md:text-xl leading-[2.2] font-medium whitespace-pre-line text-justify border-r-4 border-gray-50 pr-8">
                        {selectedNotice.content}
                      </p>
                    </div>

                    <div className="mt-24 pt-10 border-t border-gray-50 flex justify-between items-end opacity-60">
                      <div className="space-y-2">
                         <div className="w-32 h-16 bg-gray-50 rounded-xl border border-dashed border-gray-200 flex items-center justify-center">
                            <span className="text-[10px] text-gray-300 font-black italic">ختم إلكتروني معتمد</span>
                         </div>
                         <p className="text-[10px] font-black text-[#0B2C3D]">إدارة السياسات والتشريعات</p>
                      </div>
                      <div className="w-24 h-24 bg-gray-50 rounded-full border-4 border-double border-gray-200 flex items-center justify-center">
                        <ShieldCheck size={48} className="text-[#1FA4A9]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-96 bg-white border-r border-gray-200 p-10 flex flex-col gap-8 shadow-inner">
                <div className="space-y-6">
                   <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                     <Info size={16} />
                     بيانات الأرشفة الرقمية
                   </h4>
                   
                   <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100 space-y-4">
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-bold text-gray-400">مرجع النظام</span>
                         <span className="text-xs font-black text-[#0B2C3D]">{selectedNotice.id}</span>
                      </div>
                      <div className="flex justify-between items-center">
                         <span className="text-[10px] font-bold text-gray-400">حالة الإعلان</span>
                         <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-[10px] font-black">ساري المفعول</span>
                      </div>
                      <button 
                        onClick={() => copyReference(`${selectedNotice.number}/${selectedNotice.year}`)}
                        className="w-full flex items-center justify-between p-3 bg-white rounded-xl border border-gray-200 hover:border-[#1FA4A9] transition-all group"
                      >
                         <span className="text-[10px] font-black text-gray-400">رقم الإعلان للبيانات</span>
                         {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-[#1FA4A9] opacity-0 group-hover:opacity-100 transition-opacity" />}
                      </button>
                   </div>
                </div>

                {qrCodeDataUrl && (
                  <div className="bg-gray-50 rounded-[2.5rem] p-8 border border-gray-100 flex flex-col items-center text-center">
                    <div className="bg-white p-4 rounded-3xl shadow-lg border-4 border-gray-100 mb-6 cursor-pointer hover:scale-105 transition-transform" onClick={() => setIsQRModalOpen(true)}>
                      <img src={qrCodeDataUrl} alt="QR Code" className="w-40 h-40" />
                    </div>
                    <h5 className="text-xs font-black text-[#0B2C3D] mb-2 uppercase tracking-widest">رابط الإعلان الرسمي</h5>
                    <p className="text-[10px] text-gray-400 font-bold leading-relaxed px-4">امسح الرمز للوصول السريع للمصدر الأصلي وتحميل نسخة PDF مباشرة على هاتفك.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {filteredNotices.length === 0 && (
        <div className="bg-white p-20 rounded-[3rem] text-center border border-gray-100 shadow-sm mt-8">
          <Search size={64} className="mx-auto text-gray-100 mb-6" />
          <h3 className="text-xl font-black text-[#0B2C3D]/40">لم نجد نتائج تطابق بحثك</h3>
        </div>
      )}
    </div>
  );
};
