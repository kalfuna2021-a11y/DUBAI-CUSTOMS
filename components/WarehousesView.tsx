
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Warehouse, Coins, ReceiptText, Search, Plus, Filter, 
  ArrowRightLeft, Package, User, Clock, CheckCircle2, 
  ShieldCheck, AlertCircle, Info, Hash, Scale, FileText,
  ChevronDown, ArrowUpRight, ArrowDownRight, LayoutGrid, Database, X, Zap, Save, Calculator,
  Edit3, Trash2, PencilLine, Activity, Timer, Loader2, History, UserCheck, RefreshCw, FileInput, ShieldX,
  ArrowUp,
  ArrowDown,
  SortAsc,
  SortDesc,
  MapPin,
  ClipboardList,
  FileSearch,
  Settings2
} from 'lucide-react';
import { MOCK_WAREHOUSE_DATA, MOCK_GOLD_WAREHOUSE_DATA, WAREHOUSE_PROCEDURES, GOLD_RATES_DATA } from '../constants';
import { WarehouseRecord, GoldWarehouseRecord, WarehouseHistoryEntry } from '../types';
import { ConfirmModal } from './ConfirmModal';

type RecordStatus = 'Completed' | 'Pending' | 'Under Inspection';
type SortOrder = 'desc' | 'asc';

export const WarehousesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'gold' | 'revenue' | 'procedures' | 'history'>('general');
  
  // States for General and Gold Records
  const [generalRecords, setGeneralRecords] = useState<WarehouseRecord[]>(MOCK_WAREHOUSE_DATA as WarehouseRecord[]);
  const [goldRecords, setGoldRecords] = useState<GoldWarehouseRecord[]>(MOCK_GOLD_WAREHOUSE_DATA as GoldWarehouseRecord[]);
  
  // History State with initial mock data
  const [historyLogs, setHistoryLogs] = useState<WarehouseHistoryEntry[]>([
    {
      id: 'LOG-001',
      recordId: 'W-001',
      recordType: 'General',
      action: 'Created',
      details: 'تسجيل دخول مبدئي لشحنة قطع غيار إلكترونية.',
      user: 'المفتش سيف',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: 'LOG-002',
      recordId: 'G-001',
      recordType: 'Gold',
      action: 'Updated Status',
      details: 'تم الفسح الجمركي وتحويل الحالة إلى مكتمل.',
      user: 'المفتش سيف',
      timestamp: new Date(Date.now() - 1800000)
    }
  ]);

  // Filters State
  const [generalSearch, setGeneralSearch] = useState('');
  const [goldSearch, setGoldSearch] = useState('');
  const [historySearch, setHistorySearch] = useState('');
  const [generalStatusFilter, setGeneralStatusFilter] = useState<RecordStatus | 'All'>('All');
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);

  // Modals State
  const [isAddGoldModalOpen, setIsAddGoldModalOpen] = useState(false);
  const [isAddGeneralModalOpen, setIsAddGeneralModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Form State
  const [goodsDescriptionInput, setGoodsDescriptionInput] = useState('');
  const [weightInput, setWeightInput] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [selectedKarat, setSelectedKarat] = useState('24K');
  const [selectedStatus, setSelectedStatus] = useState<RecordStatus | GoldWarehouseRecord['status']>('Completed');
  const [generalQtyInput, setGeneralQtyInput] = useState('');
  const [locationInput, setLocationInput] = useState('المستودع المركزي');

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Helper: Logging Function
  const addHistoryLog = (recordId: string, recordType: 'General' | 'Gold', action: WarehouseHistoryEntry['action'], details: string) => {
    const newLog: WarehouseHistoryEntry = {
      id: `LOG-${Date.now()}`,
      recordId,
      recordType,
      action,
      details,
      user: "المفتش سيف",
      timestamp: new Date()
    };
    setHistoryLogs(prev => [newLog, ...prev]);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered Data
  const filteredGeneral = useMemo(() => {
    return generalRecords.filter(r => 
      (r.goodsDescription.includes(generalSearch) || r.id.includes(generalSearch)) &&
      (generalStatusFilter === 'All' || r.status === generalStatusFilter)
    );
  }, [generalRecords, generalSearch, generalStatusFilter]);

  const filteredGold = useMemo(() => {
    return goldRecords.filter(r => 
      r.goodsDescription.includes(goldSearch) || r.id.includes(goldSearch)
    );
  }, [goldRecords, goldSearch]);

  const filteredHistory = useMemo(() => {
    return historyLogs.filter(h => 
      h.recordId.includes(historySearch) || 
      h.details.includes(historySearch) || 
      h.action.includes(historySearch)
    ).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [historyLogs, historySearch]);

  // Operations: Status Change
  const handleUpdateStatus = (id: string, newStatus: RecordStatus, type: 'General' | 'Gold') => {
    if (type === 'General') {
      setGeneralRecords(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    } else {
      setGoldRecords(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
    }
    addHistoryLog(id, type, 'Updated Status', `تغيير الحالة الميدانية إلى: ${getStatusAr(newStatus)}`);
    setActiveDropdownId(null);
  };

  // Operations: Save Record
  const handleSaveRecord = (type: 'General' | 'Gold') => {
    if (type === 'Gold') {
      const newId = editingRecord?.id || `GOLD-${Math.floor(1000 + Math.random() * 9000)}`;
      const weight = parseFloat(weightInput);
      const value = parseFloat(valueInput);
      
      const newRec: GoldWarehouseRecord = {
        id: newId,
        type: 'ENTRY',
        goodsDescription: goodsDescriptionInput,
        quantity: "1 عينة",
        timestamp: new Date(),
        officerName: "المفتش سيف",
        location: locationInput,
        status: selectedStatus,
        weight,
        karat: selectedKarat,
        valueAED: value,
        revenueCollected: value * 0.05,
        securitySealId: `SEAL-${Math.random().toString(36).substring(7).toUpperCase()}`
      };

      if (editingRecord) {
        setGoldRecords(prev => prev.map(r => r.id === editingRecord.id ? newRec : r));
        addHistoryLog(newId, 'Gold', 'Edited', `تعديل بيانات عهدة الذهب: ${goodsDescriptionInput}`);
      } else {
        setGoldRecords(prev => [newRec, ...prev]);
        addHistoryLog(newId, 'Gold', 'Created', `تسجيل عهدة ذهب جديدة: ${goodsDescriptionInput}`);
      }
      setIsAddGoldModalOpen(false);
    } else {
      const newId = editingRecord?.id || `W-${Math.floor(100 + Math.random() * 900)}`;
      const newRec: WarehouseRecord = {
        id: newId,
        type: 'ENTRY',
        goodsDescription: goodsDescriptionInput,
        quantity: generalQtyInput,
        timestamp: new Date(),
        officerName: "المفتش سيف",
        location: locationInput,
        status: selectedStatus
      };
      
      if (editingRecord) {
        setGeneralRecords(prev => prev.map(r => r.id === editingRecord.id ? newRec : r));
        addHistoryLog(newId, 'General', 'Edited', `تعديل بيانات بضاعة عامة: ${goodsDescriptionInput}`);
      } else {
        setGeneralRecords(prev => [newRec, ...prev]);
        addHistoryLog(newId, 'General', 'Created', `تسجيل دخول بضائع عامة: ${goodsDescriptionInput}`);
      }
      setIsAddGeneralModalOpen(false);
    }
    resetForm();
  };

  const executeDelete = () => {
    if (!confirmDeleteId) return;
    const isGold = goldRecords.some(r => r.id === confirmDeleteId);
    if (isGold) {
      setGoldRecords(prev => prev.filter(r => r.id !== confirmDeleteId));
      addHistoryLog(confirmDeleteId, 'Gold', 'Deleted', 'حذف سجل العهدة من الأرشيف.');
    } else {
      setGeneralRecords(prev => prev.filter(r => r.id !== confirmDeleteId));
      addHistoryLog(confirmDeleteId, 'General', 'Deleted', 'حذف سجل البضاعة من الأرشيف.');
    }
    setConfirmDeleteId(null);
  };

  const resetForm = () => {
    setEditingRecord(null);
    setGoodsDescriptionInput('');
    setWeightInput('');
    setValueInput('');
    setGeneralQtyInput('');
    setSelectedKarat('24K');
    setSelectedStatus('Completed');
    setLocationInput('المستودع المركزي');
  };

  const getStatusAr = (status: RecordStatus | GoldWarehouseRecord['status']) => {
    switch (status) {
      case 'Completed': return 'مكتمل';
      case 'Pending': return 'قيد الانتظار';
      case 'Under Inspection': return 'تحت التفتيش';
      case 'Received': return 'مستلم';
      case 'Under Analysis': return 'قيد التحليل';
      case 'Certified': return 'معتمد';
      case 'Rejected': return 'مرفوض';
      default: return status;
    }
  };

  const getStatusColor = (status: RecordStatus | GoldWarehouseRecord['status']) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Under Inspection': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Received': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Under Analysis': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Certified': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Rejected': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto animate-fade-in bg-[#F2F4F6] min-h-screen pb-24 font-tajawal">
      
      <ConfirmModal 
        isOpen={confirmDeleteId !== null}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={executeDelete}
        title="تأكيد حذف السجل"
        message="هل أنت متأكد من حذف هذا السجل نهائياً؟ سيتم توثيق عملية الحذف في سجل العمليات."
        confirmText="تأكيد الحذف"
        type="danger"
      />

      <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-3 mb-4 bg-[#0B2C3D] bg-opacity-10 px-6 py-2 rounded-full border border-[#0B2C3D] border-opacity-20 shadow-sm">
            <Warehouse className="text-[#0B2C3D]" size={20} />
            <span className="text-sm font-bold text-[#0B2C3D]">إدارة المخازن والعهد</span>
          </div>
          <h1 className="text-4xl font-extrabold text-[#0B2C3D] mb-3">مركز العمليات اللوجستية</h1>
          <p className="text-gray-500 text-lg max-w-2xl font-medium">نظام تتبع التحركات المخزنية والرقابة على العهد الثمينة وسجل العمليات.</p>
        </div>
        
        <nav className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-gray-200 shrink-0 overflow-x-auto no-scrollbar">
          {[
            { id: 'general', label: 'المخازن العامة', icon: Warehouse },
            { id: 'gold', label: 'مخزن الذهب', icon: Coins },
            { id: 'history', label: 'سجل العمليات', icon: History },
            { id: 'revenue', label: 'الإيرادات', icon: ReceiptText },
            { id: 'procedures', label: 'الإجراءات', icon: FileText }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2.5 rounded-xl text-xs font-black transition-all flex items-center gap-2 whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-[#1FA4A9] text-white shadow-lg' 
                  : 'text-gray-400 hover:text-[#0B2C3D] hover:bg-gray-50'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {activeTab === 'general' && (
        <div className="space-y-8 animate-fade-in">
          <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                type="text"
                value={generalSearch}
                onChange={(e) => setGeneralSearch(e.target.value)}
                placeholder="بحث في سجل البضائع..."
                className="w-full bg-gray-50 border-none rounded-2xl pr-12 pl-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]"
              />
            </div>
            <button 
              onClick={() => { resetForm(); setIsAddGeneralModalOpen(true); }}
              className="bg-[#0B2C3D] text-[#C9A24D] px-8 py-4 rounded-2xl font-black shadow-xl flex items-center gap-3 hover:bg-[#1a3d50] transition-all"
            >
              <Plus size={20} /> تسجيل دخول بضاعة
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredGeneral.map((record) => (
              <div key={record.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group relative overflow-hidden flex flex-col">
                <div className={`absolute top-0 right-0 w-2 h-full ${record.type === 'ENTRY' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-[#1FA4A9] shadow-inner"><Package size={24} /></div>
                    <div>
                      <span className="text-[10px] font-black text-gray-400 uppercase"># {record.id}</span>
                      <h3 className="font-black text-[#0B2C3D]">{record.goodsDescription}</h3>
                    </div>
                  </div>
                  <span className={`px-4 py-1.5 rounded-full text-[10px] font-black border ${getStatusColor(record.status)}`}>
                    {getStatusAr(record.status)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-[9px] font-black text-gray-400 uppercase mb-1">الكمية</p>
                    <p className="text-sm font-bold text-[#0B2C3D]">{record.quantity}</p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="text-[9px] font-black text-gray-400 uppercase mb-1">الموقع</p>
                    <p className="text-sm font-bold text-[#0B2C3D]">{record.location}</p>
                  </div>
                </div>
                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                   <div className="flex items-center gap-2 text-gray-400">
                      <Clock size={14} />
                      <span className="text-[10px] font-bold">{record.timestamp.toLocaleDateString('ar-EG')}</span>
                   </div>
                   <div className="flex gap-2">
                      <button onClick={() => { setEditingRecord(record); setGoodsDescriptionInput(record.goodsDescription); setGeneralQtyInput(record.quantity); setLocationInput(record.location); setSelectedStatus(record.status); setIsAddGeneralModalOpen(true); }} className="p-2 text-gray-400 hover:text-[#1FA4A9] transition-colors"><Edit3 size={16}/></button>
                      <button onClick={() => setConfirmDeleteId(record.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'gold' && (
        <div className="space-y-8 animate-fade-in">
          <div className="bg-[#0B2C3D] p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-[#C9A24D] opacity-10 rounded-full -mr-32 -mt-32"></div>
             <div className="relative z-10 flex items-center gap-6">
                <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-[#C9A24D] border border-white/10"><Coins size={40} /></div>
                <div>
                   <h2 className="text-3xl font-black">مخزن العهد الثمينة</h2>
                   <p className="text-blue-100/60 font-bold">رقابة دقيقة على سبائك الذهب والمعادن الثمينة المحجوزة.</p>
                </div>
             </div>
             <button 
              onClick={() => { resetForm(); setIsAddGoldModalOpen(true); }}
              className="bg-[#C9A24D] text-[#0B2C3D] px-10 py-4 rounded-2xl font-black shadow-xl hover:scale-105 transition-all relative z-10"
             >
               + تسجيل عهدة جديدة
             </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {filteredGold.map((record) => (
              <div key={record.id} className="bg-white rounded-[3rem] p-10 shadow-sm border border-gray-100 hover:shadow-xl transition-all flex flex-col lg:flex-row gap-10">
                <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-[#C9A24D]/10 text-[#C9A24D] rounded-2xl flex items-center justify-center"><Scale size={28} /></div>
                        <div>
                           <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{record.id}</span>
                           <h3 className="text-2xl font-black text-[#0B2C3D]">{record.goodsDescription}</h3>
                        </div>
                     </div>
                     <span className={`px-5 py-2 rounded-full text-[11px] font-black border ${getStatusColor(record.status)}`}>{getStatusAr(record.status)}</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-1">الوزن</p>
                        <p className="text-lg font-black text-[#0B2C3D]">{record.weight} جرام</p>
                     </div>
                     <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-1">العيار</p>
                        <p className="text-lg font-black text-[#C9A24D]">{record.karat}</p>
                     </div>
                     <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <p className="text-[10px] font-black text-gray-400 uppercase mb-1">القيمة السوقية</p>
                        <p className="text-lg font-black text-green-600">{record.valueAED.toLocaleString()} د.إ</p>
                     </div>
                     <div className="p-4 bg-[#0B2C3D] rounded-2xl text-white">
                        <p className="text-[10px] font-black text-[#C9A24D] uppercase mb-1">الإيراد</p>
                        <p className="text-lg font-black">{record.revenueCollected.toLocaleString()} د.إ</p>
                     </div>
                  </div>
                </div>
                <div className="lg:w-64 flex flex-col justify-center gap-4">
                   <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100 space-y-3">
                      <div className="flex items-center gap-3 text-gray-500"><User size={14} /><span className="text-xs font-bold">{record.officerName}</span></div>
                      <div className="flex items-center gap-3 text-gray-500"><MapPin size={14} /><span className="text-xs font-bold">{record.location}</span></div>
                   </div>
                   <div className="flex gap-2">
                      <button onClick={() => { setEditingRecord(record); setGoodsDescriptionInput(record.goodsDescription); setWeightInput(record.weight.toString()); setValueInput(record.valueAED.toString()); setSelectedKarat(record.karat); setSelectedStatus(record.status); setIsAddGoldModalOpen(true); }} className="flex-1 bg-[#1FA4A9] text-white py-3 rounded-xl font-black text-xs">تعديل</button>
                      <button onClick={() => setConfirmDeleteId(record.id)} className="flex-1 bg-red-50 text-red-500 py-3 rounded-xl font-black text-xs">حذف</button>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="animate-fade-in space-y-8">
           <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="relative flex-1">
                 <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                 <input 
                  type="text" 
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="ابحث في سجل العمليات (المعرف، الإجراء، الموظف)..."
                  className="w-full bg-gray-50 border-none rounded-2xl pr-12 pl-6 py-4 font-bold text-[#0B2C3D] outline-none"
                 />
              </div>
           </div>

           <div className="bg-white rounded-[3rem] shadow-sm border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                 <table className="w-full text-right border-collapse">
                    <thead>
                       <tr className="bg-gray-50 border-b border-gray-100">
                          <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">التاريخ والوقت</th>
                          <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">المعرف</th>
                          <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">الإجراء</th>
                          <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">الموظف</th>
                          <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">التفاصيل</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                       {filteredHistory.map((log) => (
                          <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                             <td className="px-8 py-6 whitespace-nowrap text-[11px] font-bold text-gray-500">
                                {log.timestamp.toLocaleString('ar-EG')}
                             </td>
                             <td className="px-8 py-6 whitespace-nowrap">
                                <span className={`px-2 py-0.5 rounded-lg text-[10px] font-black ${log.recordType === 'Gold' ? 'bg-[#C9A24D]/10 text-[#C9A24D]' : 'bg-[#1FA4A9]/10 text-[#1FA4A9]'}`}>
                                   {log.recordId}
                                </span>
                             </td>
                             <td className="px-8 py-6 whitespace-nowrap">
                                <div className="flex items-center gap-2">
                                   <div className={`w-2 h-2 rounded-full ${log.action === 'Created' ? 'bg-green-500' : log.action === 'Deleted' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                                   <span className="text-xs font-black text-[#0B2C3D]">{log.action}</span>
                                </div>
                             </td>
                             <td className="px-8 py-6 whitespace-nowrap text-sm font-bold text-gray-600">{log.user}</td>
                             <td className="px-8 py-6 text-xs text-gray-400 font-medium">{log.details}</td>
                          </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      )}

      {/* Gold/General Entry Modals */}
      {(isAddGoldModalOpen || isAddGeneralModalOpen) && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#0B2C3D]/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white w-full max-w-xl rounded-[3rem] shadow-2xl overflow-hidden flex flex-col relative">
             <div className="p-8 bg-[#0B2C3D] text-white flex items-center justify-between border-b-8 border-[#C9A24D]">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-[#C9A24D] rounded-2xl flex items-center justify-center text-[#0B2C3D]"><Plus size={24} /></div>
                   <h3 className="text-2xl font-black">{editingRecord ? 'تعديل السجل' : isAddGoldModalOpen ? 'تسجيل عهدة ذهب' : 'تسجيل بضاعة عامة'}</h3>
                </div>
                <button onClick={() => { setIsAddGoldModalOpen(false); setIsAddGeneralModalOpen(false); resetForm(); }} className="p-2 hover:bg-white/10 rounded-xl transition-all"><X size={24} /></button>
             </div>

             <div className="p-10 space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">وصف البضاعة</label>
                   <input type="text" value={goodsDescriptionInput} onChange={(e) => setGoodsDescriptionInput(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]" />
                </div>

                {isAddGoldModalOpen ? (
                  <>
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الوزن (جرام)</label>
                          <input type="number" value={weightInput} onChange={(e) => setWeightInput(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]" />
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">العيار</label>
                          <select value={selectedKarat} onChange={(e) => setSelectedKarat(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none">
                             {GOLD_RATES_DATA.map(r => <option key={r.carat} value={r.carat}>{r.carat}</option>)}
                          </select>
                       </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">القيمة التقديرية (د.إ)</label>
                       <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]" />
                    </div>
                  </>
                ) : (
                  <div className="space-y-2">
                     <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الكمية (عدد/وزن)</label>
                     <input type="text" value={generalQtyInput} onChange={(e) => setGeneralQtyInput(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]" />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الموقع</label>
                      <input type="text" value={locationInput} onChange={(e) => setLocationInput(e.target.value)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none focus:ring-2 focus:ring-[#1FA4A9]" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">الحالة</label>
                      <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value as any)} className="w-full bg-[#F2F4F6] border-none rounded-2xl px-6 py-4 font-bold text-[#0B2C3D] outline-none">
                         {isAddGoldModalOpen ? (
                           <>
                             <option value="Received">مستلم</option>
                             <option value="Under Analysis">قيد التحليل</option>
                             <option value="Certified">معتمد</option>
                             <option value="Rejected">مرفوض</option>
                           </>
                         ) : (
                           <>
                             <option value="Completed">مكتمل</option>
                             <option value="Pending">قيد الانتظار</option>
                             <option value="Under Inspection">تحت التفتيش</option>
                           </>
                         )}
                      </select>
                   </div>
                </div>

                <button 
                  onClick={() => handleSaveRecord(isAddGoldModalOpen ? 'Gold' : 'General')}
                  className="w-full bg-[#0B2C3D] text-[#C9A24D] py-5 rounded-2xl font-black text-lg shadow-xl mt-6 active:scale-95 transition-transform"
                >
                   {editingRecord ? 'تحديث البيانات' : 'اعتماد السجل جمركياً'}
                </button>
             </div>
          </div>
        </div>
      )}

      {activeTab === 'revenue' && (
        <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-gray-200 animate-fade-in">
           <ReceiptText size={64} className="mx-auto text-gray-200 mb-6" />
           <h3 className="text-2xl font-black text-gray-400">تقارير الإيرادات الجمركية</h3>
           <p className="text-gray-400 mt-2">جاري مزامنة بيانات التحصيل من نظام مرسال 2...</p>
        </div>
      )}

      {activeTab === 'procedures' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
           {WAREHOUSE_PROCEDURES.map((proc, i) => (
             <div key={i} className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
                <h3 className="text-xl font-black text-[#0B2C3D] mb-6 flex items-center gap-3"><FileSearch className="text-[#1FA4A9]" /> {proc.title}</h3>
                <div className="space-y-4">
                   {proc.steps.map((step, idx) => (
                     <div key={idx} className="flex items-center gap-4 text-sm font-bold text-gray-600"><span className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center text-[10px] font-black border border-gray-100">{idx+1}</span>{step}</div>
                   ))}
                </div>
             </div>
           ))}
        </div>
      )}
    </div>
  );
};
