
import React, { useState, useEffect, useRef } from 'react';
import { 
  LayoutDashboard, CheckSquare, AlertTriangle, Archive, Settings as SettingsIcon, 
  Search, Bell, Moon, Sun, Lock, Plus, Filter, FileText, 
  Calendar, Printer, Send, Trash2, Users, Eye, RotateCcw, X, Save, Download, Check, Info, Upload,
  ChevronLeft, ChevronRight, Shield, ArrowRight, ShieldCheck, Clock, Database, UserCog, Globe, HelpCircle, LogOut, Siren, ClipboardList, PlusCircle, UserPlus, Car, FileBox, Edit2, XCircle, Image as ImageIcon, Kanban, List as ListIcon, GripVertical, FileSpreadsheet, Clock as ClockIcon
} from 'lucide-react';
import { 
  Status, Task, Accident, AccidentStatus, AccidentType, AppSettings, Party, ToastData, RecurringTaskTemplate, RecurrenceFrequency 
} from './types';
import { Card, Button, Input, Select, Badge, Modal, TableHeader, TableCell, StatCard } from './components/UI';
import { ActivityChart, StatusPieChart, TypeBarChart } from './components/Charts';

// --- Constants ---
const WILAYA_GROUPS = [
  'المجموعة الإقليمية للدرك الوطني بأدرار', 'المجموعة الإقليمية للدرك الوطني بالشلف', 'المجموعة الإقليمية للدرك الوطني بالأغواط', 
  'المجموعة الإقليمية للدرك الوطني بأم‌البواقي', 'المجموعة الإقليمية للدرك الوطني بباتنة', 'المجموعة الإقليمية للدرك الوطني ببجاية', 
  'المجموعة الإقليمية للدرك الوطني ببسكرة', 'المجموعة الإقليمية للدرك الوطني ببشار', 'المجموعة الإقليمية للدرك الوطني بالبليدة', 
  'المجموعة الإقليمية للدرك الوطني بالبويرة', 'المجموعة الإقليمية للدرك الوطني بتمنراست', 'المجموعة الإقليمية للدرك الوطني بتبسة', 
  'المجموعة الإقليمية للدرك الوطني بتلمسان', 'المجموعة الإقليمية للدرك الوطني بتيارت', 'المجموعة الإقليمية للدرك الوطني بتيزي‌وزو', 
  'المجموعة الإقليمية للدرك الوطني بالجزائر', 'المجموعة الإقليمية للدرك الوطني بالجلفة', 'المجموعة الإقليمية للدرك الوطني بجيجل', 
  'المجموعة الإقليمية للدرك الوطني بسطيف', 'المجموعة الإقليمية للدرك الوطني بسعيدة', 'المجموعة الإقليمية للدرك الوطني بسكيكدة', 
  'المجموعة الإقليمية للدرك الوطني بسيدي‌بلعباس', 'المجموعة الإقليمية للدرك الوطني بعنابة', 'المجموعة الإقليمية للدرك الوطني بقالمة', 
  'المجموعة الإقليمية للدرك الوطني بقسنطينة', 'المجموعة الإقليمية للدرك الوطني بالمدية', 'المجموعة الإقليمية للدرك الوطني بمستغانم', 
  'المجموعة الإقليمية للدرك الوطني بالمسيلة', 'المجموعة الإقليمية للدرك الوطني بمعسكر', 'المجموعة الإقليمية للدرك الوطني بورقلة', 
  'المجموعة الإقليمية للدرك الوطني بوهران', 'المجموعة الإقليمية للدرك الوطني بالبيض', 'المجموعة الإقليمية للدرك الوطني بإليزي', 
  'المجموعة الإقليمية للدرك الوطني ببرج‌بوعريريج', 'المجموعة الإقليمية للدرك الوطني ببومرداس', 'المجموعة الإقليمية للدرك الوطني بالطارف', 
  'المجموعة الإقليمية للدرك الوطني بتندوف', 'المجموعة الإقليمية للدرك الوطني بتيسمسيلت', 'المجموعة الإقليمية للدرك الوطني بالوادي', 
  'المجموعة الإقليمية للدرك الوطني بخنشلة', 'المجموعة الإقليمية للدرك الوطني بسوق‌أهراس', 'المجموعة الإقليمية للدرك الوطني بتيبازة', 
  'المجموعة الإقليمية للدرك الوطني بميلة', 'المجموعة الإقليمية للدرك الوطني بعين‌الدفلة', 'المجموعة الإقليمية للدرك الوطني بالنعامة', 
  'المجموعة الإقليمية للدرك الوطني بعين‌تموشنت', 'المجموعة الإقليمية للدرك الوطني بغرداية', 'المجموعة الإقليمية للدرك الوطني بغليزان', 
  'المجموعة الإقليمية للدرك الوطني بالمغير', 'المجموعة الإقليمية للدرك الوطني بالمنيعة', 'المجموعة الإقليمية للدرك الوطني بأولاد‌جلال', 
  'المجموعة الإقليمية للدرك الوطني ببرج‌باجي‌مختار', 'المجموعة الإقليمية للدرك الوطني ببني‌عباس', 'المجموعة الإقليمية للدرك الوطني بتيميمون', 
  'المجموعة الإقليمية للدرك الوطني بتوقرت', 'المجموعة الإقليمية للدرك الوطني بجانت', 'المجموعة الإقليمية للدرك الوطني بعين‌صالح', 
  'المجموعة الإقليمية للدرك الوطني بعين‌قزام'
];

const FREQUENCY_LABELS: Record<RecurrenceFrequency, string> = {
  'semi-monthly': 'نصف شهرية (14 وآخر الشهر)',
  'monthly': 'شهرية (آخر الشهر)',
  'quarterly': 'ثلاثية (مارس، جوان، سبتمبر، ديسمبر)',
  'biannual': 'سداسية (جوان، ديسمبر)',
  'annual': 'سنوية (ديسمبر)'
};

const ACCIDENT_NATURES = ['عسكري', 'درك وطني', 'مدني طرفه عسكري', 'مدني طرفه دركي', 'آخر'];

const CSV_HEADERS_MAP: Record<string, string> = {
    id: 'المعرف', title: 'العنوان', reference: 'المرجع', referenceDate: 'تاريخ المرجع', source: 'المصدر',
    deadline: 'آخر أجل', assignee: 'المكلف', status: 'الحالة', notes: 'الملاحظات', createdAt: 'تاريخ الإنشاء',
    completedAt: 'تاريخ الإتمام', reportNumber: 'رقم المحضر', reportDate: 'تاريخ المحضر', unit: 'الوحدة',
    type: 'النوع', nature: 'الطبيعة', casualties: 'الخسائر', parties: 'الأطراف', dispatchNumber: 'رقم الإرسال',
    dispatchDate: 'تاريخ الإرسال', isRecurring: 'مهمة دورية', recurringId: 'معرف التكرار'
};

const STATUS_TRANSLATIONS: Record<string, string> = {
    [Status.PENDING]: 'غير منجزة',
    [Status.DONE]: 'منجزة',
    [Status.LATE]: 'متأخرة',
    [Status.ARCHIVED]: 'مؤرشفة',
    [AccidentStatus.DRAFT]: 'قيد الإنجاز',
    [AccidentStatus.SENT]: 'مرسلة',
};

const INITIAL_SETTINGS: AppSettings = {
  groupName: '', adminPassword: '', ranks: [], units: [], assignees: [], recurringTemplates: [], isSetup: false,
};

// --- Helper Functions ---
const generateId = () => Math.random().toString(36).substr(2, 9);
const formatDate = (date: string) => { if(!date) return '-'; return new Date(date).toLocaleDateString('en-GB'); };

// Data Obfuscation (Simple Encryption for LocalStorage)
const secureStorage = {
    encrypt: (data: string) => {
        try { return btoa(unescape(encodeURIComponent(data))); } catch { return data; }
    },
    decrypt: (data: string) => {
        try { return decodeURIComponent(escape(atob(data))); } catch { return data; }
    }
};

const useStickyState = <T,>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const [value, setValue] = useState<T>(() => {
    try {
      const stickyValue = window.localStorage.getItem(key);
      return stickyValue !== null ? JSON.parse(secureStorage.decrypt(stickyValue)) : defaultValue;
    } catch (err) {
      return defaultValue;
    }
  });

  useEffect(() => {
    const stringified = JSON.stringify(value);
    window.localStorage.setItem(key, secureStorage.encrypt(stringified));
  }, [key, value]);

  return [value, setValue];
};

const translateHeadersAndExport = (data: any[], filename: string, selectedColumns?: string[]) => {
    if (!data.length) return;
    
    const translatedData = data.map(item => {
        const newItem: any = {};
        const keysToExport = selectedColumns && selectedColumns.length > 0 ? selectedColumns : Object.keys(item);
        
        keysToExport.forEach(key => {
            if (!(key in item) && selectedColumns) {
               const arabicKey = CSV_HEADERS_MAP[key] || key;
               newItem[arabicKey] = '';
               return; 
            }
            if (!(key in item)) return;

            const arabicKey = CSV_HEADERS_MAP[key] || key;
            let value = item[key];
            if (key === 'status' && STATUS_TRANSLATIONS[value]) value = STATUS_TRANSLATIONS[value];
            if (key === 'casualties' && typeof value === 'object') value = `${value.dead} قتلى، ${value.injured} جرحى`;
            if (key === 'parties' && Array.isArray(value)) value = value.map((p: any) => `${p.name} (${p.rank})`).join(' - ');
            if (typeof value === 'object' && value !== null && key !== 'attachment') value = JSON.stringify(value);
            if (key === 'attachment') value = value ? 'مرفق صورة' : 'لا يوجد';
            newItem[arabicKey] = value;
        });
        return newItem;
    });

    const headers = Object.keys(translatedData[0]);
    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers.join(",") + "\n" + translatedData.map(e => headers.map(h => {
            const val = e[h];
            return `"${String(val || '').replace(/"/g, '""')}"`;
        }).join(",")).join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

const calculateNextDeadline = (freq: RecurrenceFrequency): string => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth(); 
    const day = now.getDate();
    const getLastDay = (y: number, m: number) => new Date(y, m + 1, 0).getDate();

    if (freq === 'semi-monthly') return day <= 14 ? new Date(year, month, 14).toISOString() : new Date(year, month, getLastDay(year, month)).toISOString();
    if (freq === 'monthly') return new Date(year, month, getLastDay(year, month)).toISOString();
    if (freq === 'quarterly') {
        const quarters = [2, 5, 8, 11];
        for (let m of quarters) if (month <= m) return new Date(year, m, getLastDay(year, m)).toISOString();
        return new Date(year + 1, 2, 31).toISOString();
    }
    if (freq === 'biannual') return month <= 5 ? new Date(year, 5, 30).toISOString() : new Date(year, 11, 31).toISOString();
    if (freq === 'annual') return new Date(year, 11, 31).toISOString();
    return new Date().toISOString();
};

// --- Sub-components ---

const FooterClock = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    useEffect(() => { const timer = setInterval(() => setCurrentTime(new Date()), 1000); return () => clearInterval(timer); }, []);
    return (
        <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 mb-4 glass-panel px-6 py-2 rounded-full shadow-lg flex items-center gap-4 z-30">
            <Clock className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold font-mono text-slate-700 dark:text-slate-200 num-latin tracking-widest">{currentTime.toLocaleTimeString('en-GB')}</span>
            <div className="w-px h-4 bg-slate-300 dark:bg-slate-600"></div>
            <span className="text-xs text-slate-500 dark:text-slate-400 num-latin">{currentTime.toLocaleDateString('en-GB')}</span>
        </div>
    );
};

const ListEditor: React.FC<{ title: string; items: string[]; onUpdate: (newItems: string[]) => void; placeholder?: string }> = ({ title, items, onUpdate, placeholder }) => {
  const [newValue, setNewValue] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleAdd = () => { if(newValue.trim()) { onUpdate([...items, newValue.trim()]); setNewValue(''); } };
  const handleRemove = (index: number) => { onUpdate(items.filter((_, i) => i !== index)); };
  const startEdit = (index: number, val: string) => { setEditingIndex(index); setEditValue(val); };
  const saveEdit = (index: number) => { if(editValue.trim()) { const newItems = [...items]; newItems[index] = editValue.trim(); onUpdate(newItems); setEditingIndex(null); } };

  return (
    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
      <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-3">{title}</h4>
      <div className="flex gap-2 mb-3">
        <Input placeholder={placeholder || "إضافة عنصر جديد..."} value={newValue} onChange={(e) => setNewValue(e.target.value)} onKeyDown={(e) => { if(e.key === 'Enter') handleAdd(); }} className="mb-0" />
        <Button size="sm" onClick={handleAdd} icon={<Plus className="w-4 h-4" />} />
      </div>
      <div className="max-h-40 overflow-y-auto space-y-2 custom-scrollbar">
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between items-center p-2 bg-white dark:bg-slate-700 rounded-lg text-sm shadow-sm group animate-slide-in-left">
            {editingIndex === idx ? (
                <div className="flex gap-2 w-full"><input className="flex-1 bg-slate-100 dark:bg-slate-800 rounded px-2 py-1 outline-none border border-blue-400" value={editValue} onChange={(e) => setEditValue(e.target.value)} autoFocus /><button onClick={() => saveEdit(idx)} className="text-green-500"><Check size={16}/></button><button onClick={() => setEditingIndex(null)} className="text-red-500"><X size={16}/></button></div>
            ) : (
                <><span>{item}</span><div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity"><button onClick={() => startEdit(idx, item)} className="text-blue-400 hover:text-blue-600"><Edit2 className="w-4 h-4" /></button><button onClick={() => handleRemove(idx)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button></div></>
            )}
          </div>
        ))}
        {items.length === 0 && <p className="text-xs text-slate-400 text-center py-2">القائمة فارغة، أضف عناصر جديدة</p>}
      </div>
    </div>
  );
};

// --- Setup Wizard ---
const SetupWizard: React.FC<{ onComplete: (settings: AppSettings) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_SETTINGS);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isManualGroup, setIsManualGroup] = useState(false);

  const handleNext = () => {
    if (step === 1 && !formData.groupName) { alert('يرجى اختيار اسم المجموعة'); return; }
    if (step === 2) {
        if (password.length < 4) { alert('كلمة المرور قصيرة جداً'); return; }
        if (password !== confirmPassword) { alert('كلمات المرور غير متطابقة'); return; }
        setFormData({ ...formData, adminPassword: password });
    }
    if (step === 3 && formData.units.length === 0 && !window.confirm('لم تقم بإضافة أي وحدات. هل أنت متأكد؟')) return;
    if (step === 4 && formData.ranks.length === 0 && !window.confirm('لم تقم بإضافة أي رتب. هل أنت متأكد؟')) return;
    if (step === 5) {
        if (formData.assignees.length === 0 && !window.confirm('لم تقم بإضافة أي مكلفين. هل أنت متأكد؟')) return;
        onComplete({ ...formData, isSetup: true, adminPassword: password });
    } else setStep(step + 1);
  };

  const updateList = (key: 'units' | 'ranks' | 'assignees', newItems: string[]) => { setFormData({ ...formData, [key]: newItems }); };

  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center">
       <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"></div>
       <div className="relative glass-panel w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[550px]">
          <div className="w-full md:w-1/3 bg-blue-600/90 p-8 flex flex-col text-white justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/30"></div>
              <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6 backdrop-blur-sm"><ShieldCheck className="w-7 h-7 text-white" /></div>
                  <h2 className="text-2xl font-bold mb-2">مكتب أمن الطرقات</h2>
                  <p className="text-blue-100 text-sm leading-relaxed">إعداد النظام لأول مرة</p>
              </div>
              <div className="relative z-10 space-y-4">
                  {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all num-latin ${step >= i ? 'bg-white text-blue-600' : 'bg-blue-800/50 text-blue-300'}`}>{step > i ? <Check className="w-4 h-4" /> : i}</div>
                          <span className={`text-sm font-medium ${step === i ? 'text-white' : 'text-blue-300'}`}>{i === 1 ? 'معلومات الوحدة' : i === 2 ? 'الأمان والدخول' : i === 3 ? 'الوحدات الفرعية' : i === 4 ? 'الرتب العسكرية' : 'المكلفين بالمهام'}</span>
                      </div>
                  ))}
              </div>
          </div>
          <div className="flex-1 p-10 bg-white dark:bg-slate-800 flex flex-col">
              <div className="flex-1">
                  {step === 1 && (
                      <div className="space-y-6 animate-slide-in-left">
                          <h3 className="text-xl font-bold text-slate-800 dark:text-white">تعريف المجموعة</h3>
                          <div className="space-y-3">
                            <select className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-3 text-sm outline-none focus:border-blue-500" value={isManualGroup ? 'manual' : formData.groupName} onChange={(e) => { if (e.target.value === 'manual') { setIsManualGroup(true); setFormData({...formData, groupName: ''}); } else { setIsManualGroup(false); setFormData({...formData, groupName: e.target.value}); } }}>
                                <option value="" disabled>-- اختر المجموعة الإقليمية --</option>
                                {WILAYA_GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                                <option value="manual" className="font-bold text-blue-600">+++ حجز الاسم يدوياً +++</option>
                            </select>
                            {isManualGroup && <div className="animate-fade-in pt-2"><Input placeholder="أدخل الاسم الكامل للمجموعة..." value={formData.groupName} onChange={e => setFormData({...formData, groupName: e.target.value})} autoFocus /></div>}
                          </div>
                      </div>
                  )}
                  {step === 2 && (
                      <div className="space-y-6 animate-slide-in-left">
                          <h3 className="text-xl font-bold text-slate-800 dark:text-white">تأمين النظام</h3>
                          <Input type="password" label="كلمة المرور الجديدة" value={password} onChange={e => setPassword(e.target.value)} autoFocus />
                          <Input type="password" label="تأكيد كلمة المرور" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                      </div>
                  )}
                  {step === 3 && <div className="space-y-6 animate-slide-in-left"><h3 className="text-xl font-bold text-slate-800 dark:text-white">الوحدات المحققة</h3><ListEditor title="قائمة الوحدات" items={formData.units} onUpdate={(items) => updateList('units', items)} /></div>}
                  {step === 4 && <div className="space-y-6 animate-slide-in-left"><h3 className="text-xl font-bold text-slate-800 dark:text-white">الرتب العسكرية</h3><ListEditor title="قائمة الرتب" items={formData.ranks} onUpdate={(items) => updateList('ranks', items)} /></div>}
                  {step === 5 && <div className="space-y-6 animate-slide-in-left"><h3 className="text-xl font-bold text-slate-800 dark:text-white">المكلفين بالمهام</h3><ListEditor title="قائمة المكلفين" items={formData.assignees} onUpdate={(items) => updateList('assignees', items)} /></div>}
              </div>
              <div className="mt-8 flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-700">
                  {step > 1 ? (<Button variant="ghost" onClick={() => setStep(step - 1)}>سابق</Button>) : (<div></div>)}
                  <Button onClick={handleNext} className="px-8">{step === 5 ? 'إنهاء وبدء الاستخدام' : 'التالي'}</Button>
              </div>
          </div>
       </div>
    </div>
  );
};

// --- Login Screen (Redesigned) ---
const LoginScreen: React.FC<{ groupName: string; onLogin: (pass: string) => boolean; toasts: ToastData[] }> = ({ groupName, onLogin, toasts }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const handleSubmit = (e?: React.FormEvent) => { e?.preventDefault(); if (!onLogin(password)) { setError(true); setTimeout(() => setError(false), 500); } };

    return (
      <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500 rounded-full blur-[100px] animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
            <div className="w-24 h-24 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl flex items-center justify-center mb-6">
                <Shield className="w-12 h-12 text-blue-300 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
            </div>
            <div className="glass-panel px-8 py-10 rounded-3xl w-full max-w-md text-center shadow-2xl border-t border-white/20 bg-white/5">
                <h1 className="text-3xl font-black text-white mb-2 tracking-tight">مكتب أمن الطرقات</h1>
                <p className="text-blue-200 mb-8 text-sm opacity-80 font-medium">{groupName}</p>
                <form onSubmit={handleSubmit} className="w-full space-y-5">
                    <div className={`relative transition-transform ${error ? 'animate-shake' : ''}`}>
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Lock className="h-5 w-5 text-blue-300/50" /></div>
                        <input type="password" placeholder="كلمة المرور" className="w-full bg-black/30 hover:bg-black/40 focus:bg-black/40 backdrop-blur-xl border border-white/10 focus:border-blue-500/50 text-white placeholder-blue-200/30 rounded-xl pl-12 pr-4 py-4 text-center text-lg tracking-[0.2em] outline-none transition-all shadow-inner" value={password} onChange={(e) => setPassword(e.target.value)} autoFocus />
                    </div>
                    <Button className="w-full py-4 text-lg bg-blue-600 hover:bg-blue-500 border-none shadow-[0_0_20px_rgba(37,99,235,0.3)] group text-white">
                        <span className="me-2">تسجيل الدخول</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </form>
                <div className="mt-8 pt-6 border-t border-white/5"><p className="text-xs text-blue-200/40 font-mono">SECURE LOCAL SYSTEM v1.2.0</p></div>
            </div>
        </div>
        <style>{`@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(5px); } 75% { transform: translateX(-5px); } } .animate-shake { animation: shake 0.3s ease-in-out; }`}</style>
        {toasts.map(t => (<div key={t.id} className="fixed bottom-5 left-5 bg-red-500/90 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md animate-bounce"><AlertTriangle className="w-5 h-5" /> {t.message}</div>))}
      </div>
    );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tasks' | 'accidents' | 'archive' | 'settings'>('dashboard');
  const [tasksViewMode, setTasksViewMode] = useState<'list' | 'kanban'>('list');

  const [darkMode, setDarkMode] = useStickyState<boolean>('app-theme', false);
  const [settings, setSettings] = useStickyState<AppSettings>('app-settings', INITIAL_SETTINGS);
  const [tasks, setTasks] = useStickyState<Task[]>('app-tasks', []);
  const [accidents, setAccidents] = useStickyState<Accident[]>('app-accidents', []);

  const [locked, setLocked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  
  // Global Search & Highlighting State
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [globalSearchResults, setGlobalSearchResults] = useState<{id: string, type: 'task' | 'accident', title: string, sub: string}[]>([]);
  const [highlightedItemId, setHighlightedItemId] = useState<string | null>(null);

  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isAccidentModalOpen, setIsAccidentModalOpen] = useState(false);
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  
  // Advanced Export State
  const [exportConfig, setExportConfig] = useState<{ type: 'tasks' | 'accidents' | 'both', columns: string[] }>({ type: 'both', columns: [] });
  const [exportRange, setExportRange] = useState({ from: '', to: '' });

  // View Local Filters
  const [searchQuery, setSearchQuery] = useState(''); // Local view search (kept for list filtering)
  const [accidentFilterStatus, setAccidentFilterStatus] = useState('all');
  const [accidentFilterUnit, setAccidentFilterUnit] = useState('all');
  const [taskFilterStatus, setTaskFilterStatus] = useState('all');

  // Archive Filters
  const [archiveFilterType, setArchiveFilterType] = useState<'all' | 'tasks' | 'accidents'>('all');
  const [archiveFilterYear, setArchiveFilterYear] = useState<string>('all');
  const [archiveSearchQuery, setArchiveSearchQuery] = useState('');
  const [archiveDateRange, setArchiveDateRange] = useState({ from: '', to: '' });

  const [confirmationState, setConfirmationState] = useState<{ isOpen: boolean; title: string; message: string; type: 'danger' | 'success' | 'warning'; onConfirm: () => void; }>({ isOpen: false, title: '', message: '', type: 'warning', onConfirm: () => {} });

  const [editingItem, setEditingItem] = useState<any>(null);
  const [viewingItem, setViewingItem] = useState<any>(null);
  
  const [tempTask, setTempTask] = useState<Partial<Task>>({});
  const [tempAccident, setTempAccident] = useState<Partial<Accident>>({ parties: [], casualties: { injured: 0, dead: 0 } });
  const [tempParty, setTempParty] = useState<Partial<Party>>({});
  const [tempSend, setTempSend] = useState<{ number: string; date: string }>({ number: '', date: new Date().toISOString().split('T')[0] });
  const [noteInput, setNoteInput] = useState('');

  const [settingsTab, setSettingsTab] = useState<'general' | 'users' | 'data' | 'automation' | 'system' | 'about'>('general');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  
  const AVAILABLE_COLUMNS = [
      { value: 'title', label: 'العنوان / الرقم' },
      { value: 'reportNumber', label: 'رقم المحضر' },
      { value: 'assignee', label: 'المكلف' },
      { value: 'status', label: 'الحالة' },
      { value: 'deadline', label: 'آخر أجل' },
      { value: 'reportDate', label: 'تاريخ المحضر' },
      { value: 'unit', label: 'الوحدة' },
      { value: 'casualties', label: 'الخسائر' },
      { value: 'notes', label: 'الملاحظات' }
  ];

  // Derived state for notifications
  const upcomingTasks = tasks.filter(t => {
      if (t.status !== Status.PENDING) return false;
      const today = new Date();
      today.setHours(0,0,0,0);
      const deadline = new Date(t.deadline);
      deadline.setHours(0,0,0,0);
      const diffTime = deadline.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays >= 0 && diffDays <= 2; // Tasks due within next 2 days
  });

  // --- Effects ---
  useEffect(() => { if (darkMode) document.documentElement.classList.add('dark'); else document.documentElement.classList.remove('dark'); }, [darkMode]);

  // Global Instant Search Logic
  useEffect(() => {
      if (!globalSearchQuery.trim()) {
          setGlobalSearchResults([]);
          return;
      }
      const lowerQ = globalSearchQuery.toLowerCase();
      const taskHits = tasks.filter(t => t.title.toLowerCase().includes(lowerQ) || t.assignee.toLowerCase().includes(lowerQ))
                            .map(t => ({ id: t.id, type: 'task' as const, title: t.title, sub: `مهمة - ${t.assignee}` }));
      const accidentHits = accidents.filter(a => a.reportNumber.toLowerCase().includes(lowerQ) || a.unit.toLowerCase().includes(lowerQ) || a.assignee.toLowerCase().includes(lowerQ))
                                    .map(a => ({ id: a.id, type: 'accident' as const, title: `محضر رقم ${a.reportNumber}`, sub: `حادث - ${a.unit}` }));
      
      setGlobalSearchResults([...taskHits, ...accidentHits].slice(0, 8)); // Limit to 8 results
  }, [globalSearchQuery, tasks, accidents]);

  // Auto-update Late Tasks & Accidents
  useEffect(() => {
      const checkLateItems = () => {
        const todayDate = new Date();
        const todayStr = todayDate.toLocaleDateString('en-CA'); 

        setTasks(prevTasks => prevTasks.map(t => {
            if (t.status === Status.PENDING && t.deadline < todayStr) {
                return { ...t, status: Status.LATE };
            }
            return t;
        }));

        setAccidents(prevAccidents => prevAccidents.map(a => {
            if (a.status === AccidentStatus.DRAFT) {
                const reportDate = new Date(a.reportDate);
                const diffTime = Math.abs(todayDate.getTime() - reportDate.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
                
                if (diffDays > 7) {
                    return { ...a, status: AccidentStatus.LATE };
                }
            }
            return a;
        }));
      };

      checkLateItems();
  }, [setTasks, setAccidents]);

  // Recurring Tasks Logic
  useEffect(() => {
      if (!settings.isSetup || !settings.recurringTemplates) return;
      const checkAndGenerateRecurringTasks = () => {
          const newTasks: Task[] = [];
          let generatedCount = 0;
          settings.recurringTemplates.forEach(template => {
              const nextDeadline = calculateNextDeadline(template.frequency);
              const nextDeadlineDate = nextDeadline.split('T')[0];
              const exists = tasks.some(t => t.recurringId === template.id && t.deadline.split('T')[0] === nextDeadlineDate && t.status !== Status.ARCHIVED);
              if (!exists) {
                  newTasks.push({
                      id: generateId(), title: template.title, assignee: template.assignee || 'غير محدد', deadline: nextDeadline, status: Status.PENDING,
                      createdAt: new Date().toISOString(), isRecurring: true, recurringId: template.id, source: 'النظام الآلي', notes: ['تم إنشاء هذه المهمة تلقائياً وفق الجدول الزمني.']
                  });
                  generatedCount++;
              }
          });
          if (generatedCount > 0) { setTasks(prev => [...newTasks, ...prev]); showToast(`تم إنشاء ${generatedCount} مهام دورية تلقائياً`, 'info'); }
      };
      checkAndGenerateRecurringTasks();
  }, [settings.recurringTemplates]);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = generateId(); setToasts(prev => [...prev, { id, message, type }]); setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };
  const openConfirmation = (title: string, message: string, type: 'danger' | 'success' | 'warning', onConfirm: () => void) => { setConfirmationState({ isOpen: true, title, message, type, onConfirm }); };
  const handleLogin = (password: string) => { if (password === (settings.adminPassword || 'admin')) { setIsAuthenticated(true); setLocked(false); return true; } showToast('كلمة المرور غير صحيحة', 'error'); return false; };
  const handleLogout = () => { openConfirmation('تسجيل الخروج', 'هل أنت متأكد من رغبتك في إنهاء جلسة العمل؟', 'warning', () => { setLocked(true); setConfirmationState({ ...confirmationState, isOpen: false }); }); };

  const getStatusBadgeVariant = (status: Status | string) => {
      switch(status) {
          case Status.DONE: case AccidentStatus.DONE: return 'green';
          case Status.LATE: case AccidentStatus.LATE: return 'red';
          case Status.PENDING: case AccidentStatus.SENT: return 'blue';
          case AccidentStatus.DRAFT: return 'orange';
          default: return 'gray';
      }
  };

  const handleNavigateResult = (item: {id: string, type: 'task' | 'accident'}) => {
      setGlobalSearchQuery('');
      setGlobalSearchResults([]);
      setHighlightedItemId(item.id);
      setActiveTab(item.type === 'task' ? 'tasks' : 'accidents');
      setTimeout(() => setHighlightedItemId(null), 3000);
  };

  const handleAdvancedExport = () => {
      let dataToExport: any[] = [];
      const filterByDate = (item: any) => {
          const date = item.createdAt || item.reportDate;
          if (exportRange.from && date < exportRange.from) return false;
          if (exportRange.to && date > exportRange.to) return false;
          return true;
      };

      if (exportConfig.type === 'tasks' || exportConfig.type === 'both') {
          dataToExport = [...dataToExport, ...tasks.filter(filterByDate)];
      }
      if (exportConfig.type === 'accidents' || exportConfig.type === 'both') {
          dataToExport = [...dataToExport, ...accidents.filter(filterByDate)];
      }

      translateHeadersAndExport(dataToExport, 'Custom_Report.csv', exportConfig.columns);
      setIsExportModalOpen(false);
      showToast('تم تصدير التقرير المخصص بنجاح', 'success');
  };

  const handlePrint = (item: any, type: 'task' | 'accident' | 'report') => {
     const groupName = settings.groupName;
     const date = new Date().toLocaleDateString('en-GB');
     
     let content = '';
     if (type === 'task') {
         content = `
            <div class="details-box">
                <h3 style="text-align:center; text-decoration: underline;">بطاقة مهمة</h3>
                <table class="info-table">
                    <tr><th>العنوان:</th><td>${item.title}</td></tr>
                    <tr><th>المرجع:</th><td>${item.reference || '-'} (${formatDate(item.referenceDate)})</td></tr>
                    <tr><th>المصدر:</th><td>${item.source || '-'}</td></tr>
                    <tr><th>المكلف:</th><td>${item.assignee}</td></tr>
                    <tr><th>آخر أجل:</th><td>${formatDate(item.deadline)}</td></tr>
                    <tr><th>الحالة:</th><td>${STATUS_TRANSLATIONS[item.status]}</td></tr>
                </table>
                <div class="notes"><strong>الملاحظات:</strong><ul>${item.notes?.map((n: string) => `<li>${n}</li>`).join('') || '<li>لا توجد ملاحظات</li>'}</ul></div>
            </div>`;
     } else if (type === 'accident') {
         content = `
            <div class="details-box">
                <h3 style="text-align:center; text-decoration: underline;">محضر حادث مرور</h3>
                 <table class="info-table">
                    <tr><th>رقم المحضر:</th><td>${item.reportNumber}</td></tr>
                    <tr><th>تاريخ المحضر:</th><td>${formatDate(item.reportDate)}</td></tr>
                    <tr><th>الوحدة المحققة:</th><td>${item.unit}</td></tr>
                    <tr><th>المكلف بالإنجاز:</th><td>${item.assignee || '-'}</td></tr>
                    <tr><th>النوع:</th><td>${item.type} (${item.nature})</td></tr>
                    <tr><th>الخسائر:</th><td>${item.casualties.dead} قتلى، ${item.casualties.injured} جرحى</td></tr>
                    ${item.status === AccidentStatus.SENT ? `<tr><th>الإرسال:</th><td>رقم ${item.dispatchNumber} بتاريخ ${formatDate(item.dispatchDate)}</td></tr>` : ''}
                </table>
                <h4>الأطراف المعنية:</h4>
                <table class="data-table"><thead><tr><th>الاسم</th><th>الرتبة</th><th>الوحدة</th></tr></thead><tbody>${item.parties?.map((p: any) => `<tr><td>${p.name}</td><td>${p.rank}</td><td>${p.unit}</td></tr>`).join('') || '<tr><td colspan="3">لا يوجد أطراف</td></tr>'}</tbody></table>
                <div class="notes"><strong>الملاحظات:</strong><ul>${item.notes?.map((n: string) => `<li>${n}</li>`).join('') || '<li>لا توجد ملاحظات</li>'}</ul></div>
                ${item.attachment ? `<div class="attachment"><h4>المرفقات:</h4><img src="${item.attachment}" style="max-width:100%; max-height:300px; border:1px solid #ccc;" /></div>` : ''}
            </div>`;
     }

     const html = `
        <html dir="rtl" lang="ar">
        <head><title>طباعة</title>
            <style>
                body { font-family: 'Cairo', sans-serif; padding: 40px; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #000; padding-bottom: 10px; }
                .info-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
                .info-table th { text-align: right; padding: 8px; width: 150px; font-weight: bold; border-bottom: 1px solid #eee; }
                .info-table td { padding: 8px; border-bottom: 1px solid #eee; }
                .data-table { width: 100%; border-collapse: collapse; margin-top: 10px; border: 1px solid #ccc; }
                .data-table th, .data-table td { border: 1px solid #ccc; padding: 8px; text-align: center; }
                .notes, .attachment { margin-top: 20px; background: #f9f9f9; padding: 10px; border-radius: 5px; }
            </style>
        </head>
        <body>
            <div class="header"><h1>مكتب أمن الطرقات</h1><h2>${groupName}</h2><p style="font-size: 12px; color: #666;">تاريخ الطباعة: ${date}</p></div>
            ${content}
        </body></html>`;
     
     const iframe = document.createElement('iframe');
     iframe.style.cssText = 'position:absolute;width:0;height:0;border:0';
     document.body.appendChild(iframe);
     const doc = iframe.contentWindow?.document;
     if (doc) { doc.open(); doc.write(html); doc.close(); setTimeout(() => { iframe.contentWindow?.focus(); iframe.contentWindow?.print(); document.body.removeChild(iframe); }, 500); }
  };

  const handleAddNote = () => {
      if (!noteInput.trim() || !viewingItem) return;
      const newNotes = [...(viewingItem.notes || []), noteInput.trim()];
      if (viewingItem.status) { // Is Task (has Status enum)
          const updated = { ...viewingItem, notes: newNotes };
          setTasks(prev => prev.map(t => t.id === viewingItem.id ? updated : t));
          setViewingItem(updated);
      } else { // Is Accident
          const updated = { ...viewingItem, notes: newNotes };
          setAccidents(prev => prev.map(a => a.id === viewingItem.id ? updated : a));
          setViewingItem(updated);
      }
      setNoteInput('');
      showToast('تمت إضافة الملاحظة', 'success');
  };

  const handleTaskAction = () => {
    if(!tempTask.title || !tempTask.deadline) { showToast('يرجى ملء الحقول الإجبارية', 'error'); return; }
    const task: Task = {
        id: editingItem ? editingItem.id : generateId(),
        title: tempTask.title!,
        reference: tempTask.reference,
        referenceDate: tempTask.referenceDate,
        source: tempTask.source,
        deadline: tempTask.deadline!,
        assignee: tempTask.assignee || settings.assignees[0] || 'غير محدد',
        status: editingItem ? editingItem.status : Status.PENDING,
        createdAt: editingItem ? editingItem.createdAt : new Date().toISOString(),
        notes: editingItem ? editingItem.notes : [],
    };
    if (editingItem) setTasks(prev => prev.map(t => t.id === task.id ? task : t)); else setTasks(prev => [task, ...prev]);
    setIsTaskModalOpen(false); showToast(editingItem ? 'تم تحديث المهمة' : 'تمت إضافة المهمة', 'success');
  };

  const handleAccidentAction = () => {
    if(!tempAccident.reportNumber || !tempAccident.reportDate || !tempAccident.unit || !tempAccident.assignee) { showToast('يرجى ملء الحقول الإجبارية', 'error'); return; }
    const accident: Accident = {
        id: editingItem ? editingItem.id : generateId(),
        reportNumber: tempAccident.reportNumber!,
        reportDate: tempAccident.reportDate!,
        unit: tempAccident.unit!,
        type: tempAccident.type || AccidentType.MATERIAL,
        nature: tempAccident.nature || 'درك وطني',
        assignee: tempAccident.assignee!,
        status: editingItem ? editingItem.status : AccidentStatus.DRAFT,
        casualties: tempAccident.casualties || { injured: 0, dead: 0 },
        parties: tempAccident.parties || [],
        createdAt: editingItem ? editingItem.createdAt : new Date().toISOString(),
        notes: editingItem ? editingItem.notes : [],
        attachment: tempAccident.attachment,
    };
    if (editingItem) setAccidents(prev => prev.map(a => a.id === accident.id ? accident : a)); else setAccidents(prev => [accident, ...prev]);
    setIsAccidentModalOpen(false); showToast(editingItem ? 'تم تحديث الحادث' : 'تمت إضافة الحادث', 'success');
  };

  const handleRestore = (item: any, type: 'task' | 'accident') => {
      openConfirmation('استرجاع من الأرشيف', 'هل أنت متأكد؟ سيتم إعادة العنصر للقائمة النشطة.', 'warning', () => {
          if (type === 'task') {
              setTasks(prev => prev.map(t => t.id === item.id ? { ...t, status: Status.DONE } : t));
          } else {
              setAccidents(prev => prev.map(a => a.id === item.id ? { ...a, status: AccidentStatus.DONE, dispatchNumber: undefined, dispatchDate: undefined } : a));
          }
          showToast('تم استرجاع العنصر', 'success');
          setConfirmationState({...confirmationState, isOpen: false});
      });
  };

  const handleDelete = (id: string, type: 'task' | 'accident') => {
      openConfirmation('حذف نهائي', 'هذا الإجراء لا يمكن التراجع عنه. هل أنت متأكد؟', 'danger', () => {
          if (type === 'task') setTasks(prev => prev.filter(t => t.id !== id));
          else setAccidents(prev => prev.filter(a => a.id !== id));
          showToast('تم الحذف بنجاح', 'success');
          setConfirmationState({...confirmationState, isOpen: false});
          if(viewingItem?.id === id) setIsDetailsModalOpen(false);
      });
  };

  const lateTasks = tasks.filter(t => t.status === Status.LATE);
  const lateAccidents = accidents.filter(a => a.status === AccidentStatus.LATE);

  if (!settings.isSetup) return <SetupWizard onComplete={setSettings} />;
  if (!isAuthenticated || locked) return <LoginScreen groupName={settings.groupName} onLogin={handleLogin} toasts={toasts} />;

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-[#0f0f11] overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside className="w-72 bg-white/80 dark:bg-[#151517] border-e border-slate-200 dark:border-slate-800 flex flex-col backdrop-blur-xl relative z-20">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg shadow-blue-500/30"><Shield className="w-8 h-8 text-white" /></div>
            <h1 className="text-xl font-black text-slate-800 dark:text-white tracking-tight">مكتب أمن الطرقات</h1>
            <p className="text-xs text-slate-500 mt-1 font-medium px-2">{settings.groupName}</p>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'الرئيسية', icon: <LayoutDashboard size={20} /> },
            { id: 'tasks', label: 'إدارة المهام', icon: <CheckSquare size={20} /> },
            { id: 'accidents', label: 'تسيير حوادث المرور', icon: <Car size={20} /> },
            { id: 'archive', label: 'الأرشيف', icon: <Archive size={20} /> },
            { id: 'settings', label: 'الإعدادات', icon: <SettingsIcon size={20} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center justify-start gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 font-medium text-start ${
                activeTab === item.id 
                ? 'bg-[#007AFF] text-white shadow-lg shadow-blue-500/25' 
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#151517]/80 backdrop-blur-md z-10">
          <div className="flex-1 max-w-xl relative">
             <div className="relative">
                 <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                 <input 
                    type="text" 
                    placeholder="بحث فوري (مهام، حوادث، مكلفين)..." 
                    className="w-full bg-slate-100 dark:bg-black/20 border-0 rounded-2xl px-10 py-3 text-sm focus:ring-2 focus:ring-blue-500/50 transition-all outline-none"
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                 />
             </div>
             {globalSearchResults.length > 0 && (
                 <div className="absolute top-full mt-2 w-full bg-white dark:bg-[#1e1e1e] rounded-xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50">
                     {globalSearchResults.map(res => (
                         <div key={res.id} onClick={() => handleNavigateResult(res)} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer border-b border-slate-50 dark:border-slate-800 last:border-0">
                             <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{res.title}</p>
                             <p className="text-xs text-slate-500">{res.sub}</p>
                         </div>
                     ))}
                 </div>
             )}
          </div>
          <div className="flex items-center gap-4">
             <div className="relative">
                <button className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative text-slate-600 dark:text-slate-300" onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}>
                    <Bell className="w-5 h-5" />
                    {(lateTasks.length > 0 || lateAccidents.length > 0 || upcomingTasks.length > 0) && (
                        <span className={`absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900 ${lateTasks.length > 0 || lateAccidents.length > 0 ? 'bg-red-500' : 'bg-orange-500'}`}></span>
                    )}
                </button>
                {isNotificationsOpen && (
                    <div className="absolute left-0 mt-3 w-80 bg-white dark:bg-[#1e1e1e] rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden z-50 animate-fade-in origin-top-left">
                        <div className="p-4 border-b border-slate-100 dark:border-slate-700 font-bold text-slate-800 dark:text-white flex justify-between"><span>الإشعارات</span><span className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-full">{lateTasks.length + lateAccidents.length + upcomingTasks.length}</span></div>
                        <div className="max-h-64 overflow-y-auto custom-scrollbar">
                            {lateTasks.length > 0 && (
                                <div onClick={() => { setTaskFilterStatus('late'); setActiveTab('tasks'); setIsNotificationsOpen(false); }} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer border-b border-slate-100 dark:border-slate-700 transition-colors group">
                                    <div className="flex justify-between items-center mb-1"><span className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> مهام متأخرة</span><Badge variant="red">{lateTasks.length}</Badge></div>
                                    <p className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">يوجد {lateTasks.length} مهام تجاوزت الآجال المحددة</p>
                                </div>
                            )}
                            {upcomingTasks.length > 0 && (
                                <div onClick={() => { setTaskFilterStatus('upcoming'); setActiveTab('tasks'); setIsNotificationsOpen(false); }} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer border-b border-slate-100 dark:border-slate-700 transition-colors group">
                                    <div className="flex justify-between items-center mb-1"><span className="text-sm font-bold text-orange-600 dark:text-orange-400 flex items-center gap-2"><ClockIcon className="w-4 h-4" /> مهام قريبة الأجل</span><Badge variant="orange">{upcomingTasks.length}</Badge></div>
                                    <p className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">مهام تنتهي صلاحيتها خلال 48 ساعة</p>
                                </div>
                            )}
                            {lateAccidents.length > 0 && (
                                <div onClick={() => { setAccidentFilterStatus('late'); setActiveTab('accidents'); setIsNotificationsOpen(false); }} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer transition-colors group">
                                    <div className="flex justify-between items-center mb-1"><span className="text-sm font-bold text-red-600 dark:text-red-400 flex items-center gap-2"><Siren className="w-4 h-4" /> حوادث متأخرة</span><Badge variant="red">{lateAccidents.length}</Badge></div>
                                    <p className="text-xs text-slate-500 group-hover:text-slate-700 transition-colors">يوجد {lateAccidents.length} حوادث لم يتم إرسالها منذ أسبوع</p>
                                </div>
                            )}
                            {lateTasks.length === 0 && lateAccidents.length === 0 && upcomingTasks.length === 0 && <div className="p-8 text-center text-slate-400 text-sm">لا توجد تنبيهات جديدة</div>}
                        </div>
                    </div>
                )}
             </div>
             <button onClick={() => setDarkMode(!darkMode)} className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-300">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             </button>
             <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
             <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20 rounded-xl transition-colors font-medium text-sm">
                 <LogOut className="w-4 h-4" />
                 <span>خروج</span>
             </button>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8 pb-20 custom-scrollbar scroll-smooth">
          
          {/* Dashboard View */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
               <div className="flex justify-between items-end">
                   <div>
                       <h2 className="text-3xl font-black text-slate-800 dark:text-white tracking-tight mb-2">لوحة القيادة</h2>
                       <p className="text-slate-500 dark:text-slate-400">نظرة شاملة على نشاط الوحدة والمهام العالقة</p>
                   </div>
                   <div className="flex gap-2">
                       <Button variant="secondary" size="sm" onClick={() => setIsExportModalOpen(true)} icon={<Download className="w-4 h-4" />}>تصدير تقرير</Button>
                   </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                 <StatCard title="المهام الجارية" value={tasks.filter(t => t.status === Status.PENDING).length} icon={<Clock className="w-6 h-6 text-blue-600" />} color="text-blue-600" />
                 <StatCard title="المهام المتأخرة" value={lateTasks.length} icon={<AlertTriangle className="w-6 h-6 text-red-600" />} color="text-red-600" />
                 <StatCard title="الحوادث قيد الإنجاز" value={accidents.filter(a => a.status === AccidentStatus.DRAFT).length} icon={<Edit2 className="w-6 h-6 text-orange-600" />} color="text-orange-600" />
                 <StatCard title="الحوادث المتأخرة" value={lateAccidents.length} icon={<Siren className="w-6 h-6 text-red-600" />} color="text-red-600" />
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <Card title="تحليل النشاط الأسبوعي" className="lg:col-span-2">
                   <ActivityChart data={[
                       { name: 'السبت', tasks: 4, accidents: 1 }, { name: 'الأحد', tasks: 3, accidents: 2 }, { name: 'الاثنين', tasks: 6, accidents: 1 },
                       { name: 'الثلاثاء', tasks: 8, accidents: 3 }, { name: 'الأربعاء', tasks: 5, accidents: 0 }, { name: 'الخميس', tasks: 7, accidents: 2 },
                       { name: 'الجمعة', tasks: 2, accidents: 4 }
                   ]} />
                 </Card>
                 <Card title="توزيع الحالات">
                     <div className="flex flex-col gap-4">
                         <div className="h-48"><StatusPieChart data={[{ name: 'منجزة', value: tasks.filter(t=>t.status===Status.DONE).length }, { name: 'قيد الإنجاز', value: tasks.filter(t=>t.status===Status.PENDING).length }, { name: 'متأخرة', value: lateTasks.length }]} /></div>
                         <div className="h-48 border-t border-slate-100 pt-4"><StatusPieChart data={[{ name: 'مرسلة', value: accidents.filter(a=>a.status===AccidentStatus.SENT).length }, { name: 'مسودة', value: accidents.filter(a=>a.status===AccidentStatus.DRAFT).length }, { name: 'متأخرة', value: lateAccidents.length }]} /></div>
                     </div>
                 </Card>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                   <Card title="المهام المتأخرة" className="border-t-4 border-t-red-500">
                       {lateTasks.length > 0 ? (
                           <div className="space-y-3">
                               {lateTasks.slice(0, 5).map(t => (
                                   <div key={t.id} className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-500/10 rounded-xl border border-red-100 dark:border-red-500/20">
                                       <div><p className="font-bold text-slate-800 dark:text-red-100 text-sm">{t.title}</p><p className="text-xs text-red-500 mt-1">تجاوزت الأجل: {formatDate(t.deadline)}</p></div>
                                       <Button size="sm" variant="danger" onClick={() => { setViewingItem(t); setIsDetailsModalOpen(true); }}>معاينة</Button>
                                   </div>
                               ))}
                           </div>
                       ) : <div className="text-center py-8 text-slate-400">لا توجد مهام متأخرة، عمل ممتاز!</div>}
                   </Card>
                   <Card title="حوادث المرور المتأخرة" className="border-t-4 border-t-red-500">
                       {lateAccidents.length > 0 ? (
                           <div className="space-y-3">
                               {lateAccidents.slice(0, 5).map(a => (
                                   <div key={a.id} className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-500/10 rounded-xl border border-red-100 dark:border-red-500/20">
                                       <div><p className="font-bold text-slate-800 dark:text-red-100 text-sm">محضر رقم {a.reportNumber}</p><p className="text-xs text-red-500 mt-1">مرت 7 أيام على: {formatDate(a.reportDate)}</p></div>
                                       <Button size="sm" variant="danger" onClick={() => { setViewingItem(a); setIsDetailsModalOpen(true); }}>معاينة</Button>
                                   </div>
                               ))}
                           </div>
                       ) : <div className="text-center py-8 text-slate-400">لا توجد حوادث متأخرة</div>}
                   </Card>
               </div>
            </div>
          )}

          {/* Tasks View */}
          {activeTab === 'tasks' && (
            <div className="animate-slide-in-bottom space-y-6">
               <div className="flex justify-between items-center bg-white/50 dark:bg-[#151517]/50 p-4 rounded-2xl backdrop-blur-sm border border-slate-200 dark:border-slate-800">
                   <div className="flex items-center gap-4 flex-1">
                       <div className="relative flex-1 max-w-md">
                           <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                           <input className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-700 rounded-xl px-10 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" placeholder="بحث في المهام..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                       </div>
                       <div className="flex items-center gap-2">
                           <Filter className="w-4 h-4 text-slate-500" />
                           <select className="bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 font-medium outline-none cursor-pointer" value={taskFilterStatus} onChange={e => setTaskFilterStatus(e.target.value)}>
                               <option value="all">كل الحالات</option>
                               <option value={Status.PENDING}>قيد الإنجاز</option>
                               <option value="upcoming">قريبة الأجل (48 ساعة)</option>
                               <option value={Status.DONE}>منجزة</option>
                               <option value={Status.LATE}>متأخرة</option>
                           </select>
                       </div>
                   </div>
                   <div className="flex gap-3">
                       <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-lg flex">
                           <button onClick={() => setTasksViewMode('list')} className={`p-2 rounded-md transition-all ${tasksViewMode === 'list' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}><ListIcon size={18} /></button>
                           <button onClick={() => setTasksViewMode('kanban')} className={`p-2 rounded-md transition-all ${tasksViewMode === 'kanban' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600' : 'text-slate-500'}`}><Kanban size={18} /></button>
                       </div>
                       <Button onClick={() => { setEditingItem(null); setTempTask({}); setIsTaskModalOpen(true); }} icon={<Plus className="w-4 h-4" />}>مهمة جديدة</Button>
                   </div>
               </div>

               {tasksViewMode === 'list' ? (
                   <div className="bg-white/60 dark:bg-[#151517]/60 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[400px]">
                       <table className="w-full">
                           <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm">
                               <tr>
                                   <TableHeader>العنوان</TableHeader><TableHeader>المكلف</TableHeader><TableHeader>تاريخ الإنشاء</TableHeader><TableHeader>آخر أجل</TableHeader><TableHeader>الحالة</TableHeader><TableHeader>إجراءات</TableHeader>
                               </tr>
                           </thead>
                           <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                               {tasks.filter(t => {
                                   const matchesSearch = t.title.includes(searchQuery) || t.assignee.includes(searchQuery);
                                   const matchesFilter = taskFilterStatus === 'all' ? t.status !== Status.ARCHIVED : 
                                                         taskFilterStatus === 'upcoming' ? upcomingTasks.some(ut => ut.id === t.id) :
                                                         t.status === taskFilterStatus;
                                   return matchesSearch && matchesFilter;
                               }).map(task => (
                                   <tr key={task.id} className={`group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${highlightedItemId === task.id ? 'bg-yellow-100 dark:bg-yellow-900/20' : ''}`}>
                                       <TableCell className="font-bold">{task.title}</TableCell>
                                       <TableCell>{task.assignee}</TableCell>
                                       <TableCell className="num-latin">{formatDate(task.createdAt)}</TableCell>
                                       <TableCell className="num-latin font-medium">{formatDate(task.deadline)}</TableCell>
                                       <TableCell><Badge variant={getStatusBadgeVariant(task.status)}>{STATUS_TRANSLATIONS[task.status]}</Badge></TableCell>
                                       <TableCell>
                                           <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                               <button onClick={() => { setViewingItem(task); setIsDetailsModalOpen(true); }} className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-lg"><Eye size={16} /></button>
                                               <button onClick={() => { setEditingItem(task); setTempTask(task); setIsTaskModalOpen(true); }} className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg"><Edit2 size={16} /></button>
                                               {task.status !== Status.DONE ? (
                                                  <button onClick={() => openConfirmation('إنجاز المهمة', 'هل تم إنجاز المهمة بالفعل؟', 'success', () => { setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: Status.DONE, completedAt: new Date().toISOString() } : t)); setConfirmationState({ ...confirmationState, isOpen: false }); showToast('تم إنجاز المهمة', 'success'); })} className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg"><Check size={16} /></button>
                                               ) : (
                                                  <button onClick={() => openConfirmation('أرشفة المهمة', 'سيتم نقل المهمة للأرشيف.', 'warning', () => { setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: Status.ARCHIVED } : t)); setConfirmationState({ ...confirmationState, isOpen: false }); showToast('تمت الأرشفة', 'success'); })} className="p-1.5 hover:bg-orange-100 text-orange-600 rounded-lg"><Archive size={16} /></button>
                                               )}
                                               <button onClick={() => handleDelete(task.id, 'task')} className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 size={16} /></button>
                                           </div>
                                       </TableCell>
                                   </tr>
                               ))}
                           </tbody>
                       </table>
                       {tasks.filter(t => t.status !== Status.ARCHIVED).length === 0 && (
                           <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                               <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4"><CheckSquare className="w-10 h-10 opacity-50" /></div>
                               <p className="text-lg font-medium">لا توجد أي مهمة حاليا، لغرض الإنجاز</p>
                           </div>
                       )}
                   </div>
               ) : (
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-220px)] overflow-hidden">
                       {[Status.PENDING, Status.LATE, Status.DONE].map(status => (
                           <div key={status} className="flex flex-col bg-slate-100/50 dark:bg-black/20 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 h-full">
                               <div className={`flex justify-between items-center mb-4 pb-3 border-b border-slate-200 dark:border-slate-700 ${status === Status.PENDING ? 'text-blue-600' : status === Status.LATE ? 'text-red-600' : 'text-green-600'}`}>
                                   <h3 className="font-bold">{STATUS_TRANSLATIONS[status]}</h3>
                                   <Badge variant={getStatusBadgeVariant(status)}>{tasks.filter(t => t.status === status).length}</Badge>
                               </div>
                               <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                                   {tasks.filter(t => t.status === status).map(task => (
                                       <div key={task.id} className="bg-white dark:bg-[#1e1e1e] p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-grab active:cursor-grabbing">
                                           <div className="flex justify-between items-start mb-2">
                                               <span className="text-xs font-bold text-slate-400">#{task.reference || 'N/A'}</span>
                                               <div className="flex gap-1">
                                                   <button onClick={() => { setViewingItem(task); setIsDetailsModalOpen(true); }} className="text-slate-400 hover:text-blue-500"><Eye size={14} /></button>
                                               </div>
                                           </div>
                                           <h4 className="font-bold text-slate-800 dark:text-white text-sm mb-2">{task.title}</h4>
                                           <div className="flex items-center justify-between text-xs text-slate-500">
                                                <div className="flex items-center gap-1"><Users size={12} /> {task.assignee}</div>
                                                <div className={`flex items-center gap-1 ${status === Status.LATE ? 'text-red-500 font-bold' : ''}`}><Calendar size={12} /> {formatDate(task.deadline)}</div>
                                           </div>
                                       </div>
                                   ))}
                               </div>
                           </div>
                       ))}
                   </div>
               )}
            </div>
          )}

          {/* Accidents View */}
          {activeTab === 'accidents' && (
              <div className="animate-slide-in-bottom space-y-6">
                <div className="flex justify-between items-center bg-white/50 dark:bg-[#151517]/50 p-4 rounded-2xl backdrop-blur-sm border border-slate-200 dark:border-slate-800">
                   <div className="flex items-center gap-4 flex-1">
                       <div className="relative flex-1 max-w-md">
                           <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                           <input className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-700 rounded-xl px-10 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" placeholder="بحث (رقم المحضر، الوحدة، المكلف)..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                       </div>
                       <div className="flex items-center gap-2">
                           <select className="bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 font-medium outline-none cursor-pointer" value={accidentFilterStatus} onChange={e => setAccidentFilterStatus(e.target.value)}>
                               <option value="all">كل الحالات</option>
                               <option value={AccidentStatus.DRAFT}>قيد الإنجاز</option>
                               <option value={AccidentStatus.SENT}>مرسلة</option>
                               <option value={AccidentStatus.LATE}>متأخرة</option>
                           </select>
                           <select className="bg-transparent border-none text-sm text-slate-600 dark:text-slate-300 font-medium outline-none cursor-pointer" value={accidentFilterUnit} onChange={e => setAccidentFilterUnit(e.target.value)}>
                               <option value="all">كل الوحدات</option>
                               {settings.units.map(u => <option key={u} value={u}>{u}</option>)}
                           </select>
                       </div>
                   </div>
                   <Button onClick={() => { setEditingItem(null); setTempAccident({ parties: [], casualties: { injured: 0, dead: 0 } }); setIsAccidentModalOpen(true); }} icon={<Plus className="w-4 h-4" />}>حادث جديد</Button>
                </div>

                <div className="bg-white/60 dark:bg-[#151517]/60 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[400px]">
                    <table className="w-full">
                        <thead className="bg-slate-50/80 dark:bg-slate-800/80 backdrop-blur-sm">
                            <tr>
                                <TableHeader>رقم المحضر</TableHeader><TableHeader>تاريخ المحضر</TableHeader><TableHeader>الوحدة</TableHeader><TableHeader>المكلف</TableHeader><TableHeader>الحالة</TableHeader><TableHeader>إجراءات</TableHeader>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {accidents.filter(a => {
                                const matchesSearch = a.reportNumber.includes(searchQuery) || a.unit.includes(searchQuery) || a.assignee.includes(searchQuery);
                                const matchesStatus = accidentFilterStatus === 'all' ? a.status !== AccidentStatus.ARCHIVED : a.status === accidentFilterStatus;
                                const matchesUnit = accidentFilterUnit === 'all' ? true : a.unit === accidentFilterUnit;
                                return matchesSearch && matchesStatus && matchesUnit;
                            }).map(accident => (
                                <tr key={accident.id} className={`group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors ${highlightedItemId === accident.id ? 'bg-yellow-100 dark:bg-yellow-900/20' : ''}`}>
                                    <TableCell className="font-bold">{accident.reportNumber}</TableCell>
                                    <TableCell className="num-latin">{formatDate(accident.reportDate)}</TableCell>
                                    <TableCell>{accident.unit}</TableCell>
                                    <TableCell>{accident.assignee}</TableCell>
                                    <TableCell><Badge variant={getStatusBadgeVariant(accident.status)}>{STATUS_TRANSLATIONS[accident.status]}</Badge></TableCell>
                                    <TableCell>
                                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => { setViewingItem(accident); setIsDetailsModalOpen(true); }} className="p-1.5 hover:bg-blue-100 text-blue-600 rounded-lg"><Eye size={16} /></button>
                                            {accident.status === AccidentStatus.DRAFT || accident.status === AccidentStatus.LATE ? (
                                                <>
                                                    <button onClick={() => { setEditingItem(accident); setTempAccident(accident); setIsAccidentModalOpen(true); }} className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg"><Edit2 size={16} /></button>
                                                    <button onClick={() => { setTempAccident(accident); setIsSendModalOpen(true); }} className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg"><Send size={16} /></button>
                                                </>
                                            ) : (
                                                <button onClick={() => openConfirmation('أرشفة الحادث', 'سيتم نقل الملف للأرشيف.', 'warning', () => { setAccidents(prev => prev.map(a => a.id === accident.id ? { ...a, status: AccidentStatus.ARCHIVED } : a)); setConfirmationState({...confirmationState, isOpen: false}); showToast('تمت الأرشفة', 'success'); })} className="p-1.5 hover:bg-orange-100 text-orange-600 rounded-lg"><Archive size={16} /></button>
                                            )}
                                            <button onClick={() => handleDelete(accident.id, 'accident')} className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 size={16} /></button>
                                        </div>
                                    </TableCell>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {accidents.filter(a => a.status !== AccidentStatus.ARCHIVED).length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4"><Car className="w-10 h-10 opacity-50" /></div>
                            <p className="text-lg font-medium">لا توجد حوادث لعرضها</p>
                        </div>
                    )}
                </div>
              </div>
          )}

          {/* Archive View */}
          {activeTab === 'archive' && (
              <div className="animate-slide-in-bottom space-y-6">
                  <div className="bg-white/50 dark:bg-[#151517]/50 p-4 rounded-2xl backdrop-blur-sm border border-slate-200 dark:border-slate-800 flex flex-wrap gap-4 items-center">
                      <div className="flex-1 relative min-w-[200px]">
                         <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                         <input className="w-full bg-white dark:bg-black/20 border border-slate-200 dark:border-slate-700 rounded-xl px-10 py-2 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" placeholder="بحث شامل في الأرشيف..." value={archiveSearchQuery} onChange={e => setArchiveSearchQuery(e.target.value)} />
                      </div>
                      <Select className="w-40 mb-0" options={[{value: 'all', label: 'كل الأنواع'}, {value: 'tasks', label: 'مهام'}, {value: 'accidents', label: 'حوادث'}]} value={archiveFilterType} onChange={e => setArchiveFilterType(e.target.value as any)} />
                      <Select className="w-32 mb-0" options={[{value: 'all', label: 'كل السنوات'}, ...Array.from(new Set([...tasks, ...accidents].map(i => (i.createdAt || '').split('-')[0]))).filter(y => y).map(y => ({value: y, label: y}))]} value={archiveFilterYear} onChange={e => setArchiveFilterYear(e.target.value)} />
                      <div className="flex gap-2">
                        <Input type="date" className="mb-0 w-36" value={archiveDateRange.from} onChange={e => setArchiveDateRange({...archiveDateRange, from: e.target.value})} />
                        <span className="self-center text-slate-400">-</span>
                        <Input type="date" className="mb-0 w-36" value={archiveDateRange.to} onChange={e => setArchiveDateRange({...archiveDateRange, to: e.target.value})} />
                      </div>
                  </div>

                  <div className="bg-white/60 dark:bg-[#151517]/60 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                      <table className="w-full">
                          <thead className="bg-slate-50/80 dark:bg-slate-800/80">
                              <tr><TableHeader>النوع</TableHeader><TableHeader>المعرف / العنوان</TableHeader><TableHeader>تاريخ الإنشاء</TableHeader><TableHeader>الحالة السابقة</TableHeader><TableHeader>إجراءات</TableHeader></tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {[...tasks.filter(t => t.status === Status.ARCHIVED).map(t => ({...t, type: 'task'})), 
                                ...accidents.filter(a => a.status === AccidentStatus.ARCHIVED).map(a => ({...a, type: 'accident'}))]
                                .filter((item: any) => {
                                    const matchType = archiveFilterType === 'all' || item.type === archiveFilterType;
                                    const matchYear = archiveFilterYear === 'all' || item.createdAt.startsWith(archiveFilterYear);
                                    const matchSearch = JSON.stringify(item).toLowerCase().includes(archiveSearchQuery.toLowerCase());
                                    const matchDate = (!archiveDateRange.from || item.createdAt >= archiveDateRange.from) && (!archiveDateRange.to || item.createdAt <= archiveDateRange.to);
                                    return matchType && matchYear && matchSearch && matchDate;
                                })
                                .map((item: any) => (
                                  <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                      <TableCell>{item.type === 'task' ? <Badge variant="blue">مهمة</Badge> : <Badge variant="orange">حادث</Badge>}</TableCell>
                                      <TableCell className="font-medium">{item.title || item.reportNumber}</TableCell>
                                      <TableCell className="num-latin">{formatDate(item.createdAt)}</TableCell>
                                      <TableCell><span className="text-xs text-slate-500">مؤرشف</span></TableCell>
                                      <TableCell>
                                          <div className="flex gap-2">
                                              <button onClick={() => { setViewingItem(item); setIsDetailsModalOpen(true); }} className="p-1.5 hover:bg-slate-200 text-slate-600 rounded-lg"><Eye size={16} /></button>
                                              <button onClick={() => handleRestore(item, item.type)} className="p-1.5 hover:bg-green-100 text-green-600 rounded-lg"><RotateCcw size={16} /></button>
                                              <button onClick={() => handleDelete(item.id, item.type)} className="p-1.5 hover:bg-red-100 text-red-600 rounded-lg"><Trash2 size={16} /></button>
                                          </div>
                                      </TableCell>
                                  </tr>
                              ))}
                          </tbody>
                      </table>
                  </div>
              </div>
          )}

          {/* Settings View */}
          {activeTab === 'settings' && (
            <div className="animate-slide-in-bottom">
               <div className="flex h-[calc(100vh-140px)] bg-white/60 dark:bg-[#151517]/60 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                   <div className="w-64 bg-slate-50/50 dark:bg-black/20 border-e border-slate-100 dark:border-slate-800 p-4 space-y-1">
                       {[
                           {id: 'general', label: 'إعدادات الموقع', icon: <Globe size={18}/>},
                           {id: 'users', label: 'إدارة المستخدمين', icon: <Users size={18}/>},
                           {id: 'data', label: 'البيانات المخصصة', icon: <Database size={18}/>},
                           {id: 'automation', label: 'المهام التلقائية', icon: <ClockIcon size={18}/>},
                           {id: 'system', label: 'بيانات النظام', icon: <SettingsIcon size={18}/>},
                           {id: 'about', label: 'حول المشروع', icon: <HelpCircle size={18}/>}
                       ].map(tab => (
                           <button key={tab.id} onClick={() => setSettingsTab(tab.id as any)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${settingsTab === tab.id ? 'bg-white dark:bg-slate-800 shadow-sm text-blue-600' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
                               {tab.icon} {tab.label}
                           </button>
                       ))}
                   </div>
                   <div className="flex-1 p-8 overflow-y-auto custom-scrollbar">
                       {settingsTab === 'general' && (
                           <div className="max-w-xl space-y-8 animate-fade-in">
                               <div><h3 className="text-lg font-bold mb-4">معلومات الوحدة</h3><Select label="اسم المجموعة الإقليمية" options={[...WILAYA_GROUPS.map(g => ({value: g, label: g})), {value: 'manual', label: 'تخصيص يدوي'}]} value={WILAYA_GROUPS.includes(settings.groupName) ? settings.groupName : 'manual'} onChange={e => { if(e.target.value !== 'manual') setSettings({...settings, groupName: e.target.value})}} />
                               {!WILAYA_GROUPS.includes(settings.groupName) && <Input label="الاسم المخصص" value={settings.groupName} onChange={e => setSettings({...settings, groupName: e.target.value})} />}</div>
                               <div className="pt-6 border-t border-slate-200 dark:border-slate-700"><h3 className="text-lg font-bold mb-4">تغيير كلمة المرور</h3><Input type="password" label="كلمة المرور الحالية" /><Input type="password" label="كلمة المرور الجديدة" /><Input type="password" label="تأكيد كلمة المرور الجديدة" /><div className="flex justify-end mt-4"><Button>تحديث كلمة المرور</Button></div></div>
                           </div>
                       )}
                       {settingsTab === 'users' && <div className="max-w-2xl animate-fade-in"><h3 className="text-lg font-bold mb-6">قائمة المكلفين بالمهام</h3><ListEditor title="المكلفين" items={settings.assignees} onUpdate={items => setSettings({...settings, assignees: items})} placeholder="اسم المكلف / الرتبة..." /></div>}
                       {settingsTab === 'data' && <div className="max-w-2xl space-y-8 animate-fade-in"><div><h3 className="text-lg font-bold mb-4">الرتب العسكرية</h3><ListEditor title="الرتب" items={settings.ranks} onUpdate={items => setSettings({...settings, ranks: items})} /></div><div><h3 className="text-lg font-bold mb-4">الوحدات الفرعية</h3><ListEditor title="الوحدات" items={settings.units} onUpdate={items => setSettings({...settings, units: items})} /></div></div>}
                       {settingsTab === 'automation' && <div className="max-w-3xl animate-fade-in"><h3 className="text-lg font-bold mb-6">قوالب المهام التلقائية</h3><div className="space-y-6">{Object.entries(FREQUENCY_LABELS).map(([freq, label]) => (<div key={freq} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700"><h4 className="font-bold text-sm text-blue-600 mb-3">{label}</h4><ListEditor title={`مهام ${label}`} items={settings.recurringTemplates.filter(t => t.frequency === freq).map(t => t.title)} onUpdate={(titles) => { const otherTemplates = settings.recurringTemplates.filter(t => t.frequency !== freq); const newTemplates = titles.map(title => ({ id: generateId(), title, frequency: freq as RecurrenceFrequency, assignee: '' })); setSettings({...settings, recurringTemplates: [...otherTemplates, ...newTemplates]}); }} placeholder="عنوان المهمة الدورية..." /></div>))}</div></div>}
                       {settingsTab === 'system' && (
                           <div className="max-w-xl space-y-8 animate-fade-in">
                               <div><h3 className="text-lg font-bold mb-4">النسخ الاحتياطي</h3><div className="flex gap-4"><Button variant="secondary" onClick={() => { const data = JSON.stringify({ settings, tasks, accidents }); const blob = new Blob([data], {type: 'application/json'}); const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `backup-${new Date().toISOString().split('T')[0]}.json`; link.click(); }} icon={<Download className="w-4 h-4" />}>تصدير نسخة احتياطية (JSON)</Button><div className="relative"><input type="file" ref={fileInputRef} className="hidden" accept=".json" onChange={(e) => { const file = e.target.files?.[0]; if(file) { const reader = new FileReader(); reader.onload = (event) => { try { const parsed = JSON.parse(event.target?.result as string); setSettings(parsed.settings); setTasks(parsed.tasks); setAccidents(parsed.accidents); showToast('تم استعادة النسخة بنجاح', 'success'); } catch { showToast('ملف غير صالح', 'error'); } }; reader.readAsText(file); } }} /><Button variant="secondary" onClick={() => fileInputRef.current?.click()} icon={<Upload className="w-4 h-4" />}>استعادة نسخة احتياطية</Button></div></div></div>
                               <div className="pt-6 border-t border-slate-200 dark:border-slate-700"><h3 className="text-lg font-bold mb-4 text-red-600">منطقة الخطر</h3><p className="text-sm text-slate-500 mb-4">تصفير النظام سيقوم بحذف جميع البيانات والمهام والحوادث ويعيد التطبيق لحالة المصنع.</p><Button variant="danger" onClick={() => openConfirmation('تصفير النظام', 'هل أنت متأكد تماماً؟ سيتم حذف كل شيء!', 'danger', () => { localStorage.clear(); window.location.reload(); })}>تصفير النظام بالكامل (Reset)</Button></div>
                           </div>
                       )}
                       {settingsTab === 'about' && <div className="max-w-2xl text-center pt-10 animate-fade-in"><div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"><ShieldCheck className="w-10 h-10 text-blue-600" /></div><h2 className="text-2xl font-bold mb-2">مكتب أمن الطرقات</h2><p className="text-slate-500 mb-8">نظام الماسية لإدارة المهام الإصدار 2.0</p><div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 text-start space-y-4"><p>تم تطوير هذا النظام لتسهيل عمل وحدات أمن الطرقات في إدارة المهام اليومية وحوادث المرور بكفاءة عالية.</p><ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-400"><li>نظام محلي آمن ومشفر بالكامل</li><li>دعم الطباعة والتصدير بتقارير رسمية</li><li>تنبيهات ذكية للمهام المتأخرة</li><li>واجهة عصرية تدعم الوضع الليلي</li></ul></div></div>}
                   </div>
               </div>
            </div>
          )}
        </div>
        <FooterClock />
      </main>

      {/* --- Modals --- */}
      
      {/* Task Modal */}
      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title={editingItem ? 'تعديل مهمة' : 'مهمة جديدة'} footer={<><Button variant="ghost" onClick={() => setIsTaskModalOpen(false)}>إلغاء</Button><Button onClick={handleTaskAction}>حفظ</Button></>}>
         <Input label="عنوان المهمة" value={tempTask.title || ''} onChange={e => setTempTask({...tempTask, title: e.target.value})} />
         <div className="grid grid-cols-2 gap-4">
             <Input label="المرجع (رقم الرسالة)" value={tempTask.reference || ''} onChange={e => setTempTask({...tempTask, reference: e.target.value})} />
             <Input type="date" label="تاريخ المرجع" value={tempTask.referenceDate || ''} onChange={e => setTempTask({...tempTask, referenceDate: e.target.value})} />
         </div>
         <div className="grid grid-cols-2 gap-4">
             <Input label="المصدر" value={tempTask.source || ''} onChange={e => setTempTask({...tempTask, source: e.target.value})} />
             <Input type="date" label="آخر أجل للتنفيذ" value={tempTask.deadline || ''} onChange={e => setTempTask({...tempTask, deadline: e.target.value})} />
         </div>
         <Select label="المكلف بالمهمة" options={settings.assignees.map(a => ({value: a, label: a}))} value={tempTask.assignee || ''} onChange={e => setTempTask({...tempTask, assignee: e.target.value})} />
      </Modal>

      {/* Accident Modal */}
      <Modal isOpen={isAccidentModalOpen} onClose={() => setIsAccidentModalOpen(false)} title={editingItem ? 'تعديل حادث مرور' : 'إضافة حادث مرور'} size="lg" footer={<><Button variant="ghost" onClick={() => setIsAccidentModalOpen(false)}>إلغاء</Button><Button onClick={handleAccidentAction}>حفظ</Button></>}>
         <div className="space-y-6">
             <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                 <h4 className="font-bold text-blue-600 mb-3 text-sm">البيانات الأساسية</h4>
                 <div className="grid grid-cols-2 gap-4">
                     <Input label="رقم المحضر" value={tempAccident.reportNumber || ''} onChange={e => setTempAccident({...tempAccident, reportNumber: e.target.value})} />
                     <Input type="date" label="تاريخ المحضر" value={tempAccident.reportDate || ''} onChange={e => setTempAccident({...tempAccident, reportDate: e.target.value})} />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                     <Select label="الواحدة المحققة" options={settings.units.map(u => ({value: u, label: u}))} value={tempAccident.unit || ''} onChange={e => setTempAccident({...tempAccident, unit: e.target.value})} />
                     <Select label="المكلف بالإنجاز" options={settings.assignees.map(a => ({value: a, label: a}))} value={tempAccident.assignee || ''} onChange={e => setTempAccident({...tempAccident, assignee: e.target.value})} />
                 </div>
             </div>
             
             <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                 <h4 className="font-bold text-blue-600 mb-3 text-sm">التصنيف والخسائر</h4>
                 <div className="grid grid-cols-2 gap-4">
                     <Select label="نوع الحادث" options={Object.values(AccidentType).map(t => ({value: t, label: t}))} value={tempAccident.type || AccidentType.MATERIAL} onChange={e => setTempAccident({...tempAccident, type: e.target.value as AccidentType})} />
                     <Select label="طبيعة الحادث" options={ACCIDENT_NATURES.map(n => ({value: n, label: n}))} value={tempAccident.nature || ''} onChange={e => setTempAccident({...tempAccident, nature: e.target.value})} />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                     <Input type="number" label="عدد الجرحى" value={tempAccident.casualties?.injured || 0} onChange={e => setTempAccident({...tempAccident, casualties: { ...tempAccident.casualties!, injured: +e.target.value }})} />
                     <Input type="number" label="عدد القتلى" value={tempAccident.casualties?.dead || 0} onChange={e => setTempAccident({...tempAccident, casualties: { ...tempAccident.casualties!, dead: +e.target.value }})} />
                 </div>
             </div>

             <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                 <h4 className="font-bold text-blue-600 mb-3 text-sm">الأطراف المعنية</h4>
                 <div className="space-y-3 mb-4">
                     {tempAccident.parties?.map((p, idx) => (
                         <div key={idx} className="flex justify-between items-center bg-white dark:bg-slate-700 p-2 rounded-lg text-sm shadow-sm">
                             <span>{p.name} ({p.rank}) - {p.unit}</span>
                             <button onClick={() => setTempAccident({...tempAccident, parties: tempAccident.parties?.filter((_, i) => i !== idx)})} className="text-red-500 hover:text-red-700"><Trash2 size={16} /></button>
                         </div>
                     ))}
                     {tempAccident.parties?.length === 0 && <p className="text-xs text-slate-400 text-center">لا يوجد أطراف مضافة</p>}
                 </div>
                 <div className="flex gap-2 items-end">
                     <Input placeholder="الاسم الكامل" value={tempParty.name || ''} onChange={e => setTempParty({...tempParty, name: e.target.value})} className="mb-0" />
                     <Select options={[{value: '', label: 'الرتبة'}, ...settings.ranks.map(r => ({value: r, label: r}))]} value={tempParty.rank || ''} onChange={e => setTempParty({...tempParty, rank: e.target.value})} className="mb-0 w-32" />
                     <Input placeholder="الوحدة" value={tempParty.unit || ''} onChange={e => setTempParty({...tempParty, unit: e.target.value})} className="mb-0" />
                     <Button type="button" onClick={() => { if(tempParty.name && tempParty.rank) { setTempAccident({...tempAccident, parties: [...(tempAccident.parties || []), tempParty as Party]}); setTempParty({}); } }} icon={<Plus size={16} />} />
                 </div>
             </div>

             <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                 <h4 className="font-bold text-blue-600 mb-3 text-sm">المرفقات</h4>
                 <input type="file" ref={imageInputRef} className="hidden" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if(file) { if(file.size > 1000000) { alert('حجم الصورة كبير جداً'); return; } const reader = new FileReader(); reader.onload = (ev) => setTempAccident({...tempAccident, attachment: ev.target?.result as string}); reader.readAsDataURL(file); } }} />
                 <div className="flex items-center gap-4">
                     <Button variant="secondary" onClick={() => imageInputRef.current?.click()} icon={<ImageIcon size={16} />}>{tempAccident.attachment ? 'تغيير الصورة' : 'إرفاق صورة'}</Button>
                     {tempAccident.attachment && <span className="text-xs text-green-600 flex items-center gap-1"><Check size={12}/> تم الإرفاق</span>}
                 </div>
             </div>
         </div>
      </Modal>

      {/* Send Accident Modal */}
      <Modal isOpen={isSendModalOpen} onClose={() => setIsSendModalOpen(false)} title="إرسال الحادث للأرشيف" footer={<><Button variant="ghost" onClick={() => setIsSendModalOpen(false)}>إلغاء</Button><Button onClick={() => { setAccidents(prev => prev.map(a => a.id === tempAccident.id ? { ...a, status: AccidentStatus.SENT, dispatchNumber: tempSend.number, dispatchDate: tempSend.date } : a)); setIsSendModalOpen(false); showToast('تم إرسال الحادث بنجاح', 'success'); }}>تأكيد الإرسال</Button></>}>
          <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl mb-4 border border-yellow-100 dark:border-yellow-900/30 flex gap-3 items-start">
              <Info className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800 dark:text-yellow-200">عند إرسال الحادث، سيتم تغيير حالته إلى "مرسلة" وسيتم أرشفة المعلومات الخاصة بالإرسال للرجوع إليها لاحقاً.</p>
          </div>
          <Input label="رقم جدول الإرسال" value={tempSend.number} onChange={e => setTempSend({...tempSend, number: e.target.value})} autoFocus />
          <Input type="date" label="تاريخ الإرسال" value={tempSend.date} onChange={e => setTempSend({...tempSend, date: e.target.value})} />
      </Modal>

      {/* Details Modal */}
      <Modal isOpen={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title="تفاصيل الملف" size="lg" footer={<Button variant="ghost" onClick={() => handlePrint(viewingItem, viewingItem?.reportNumber ? 'accident' : 'task')} icon={<Printer size={16} />}>طباعة</Button>}>
         {viewingItem && (
             <div className="space-y-6">
                 {/* Header Info */}
                 <div className="flex justify-between items-start">
                     <div>
                         <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{viewingItem.title || `محضر رقم ${viewingItem.reportNumber}`}</h2>
                         <div className="flex gap-2">
                            <Badge variant={getStatusBadgeVariant(viewingItem.status)}>{STATUS_TRANSLATIONS[viewingItem.status]}</Badge>
                            {viewingItem.type && <Badge variant="gray">{viewingItem.type}</Badge>}
                         </div>
                     </div>
                     <div className="text-end text-sm text-slate-500">
                         <p>تاريخ الإنشاء: <span className="num-latin">{formatDate(viewingItem.createdAt)}</span></p>
                         {viewingItem.deadline && <p className="text-red-500">آخر أجل: <span className="num-latin">{formatDate(viewingItem.deadline)}</span></p>}
                     </div>
                 </div>

                 {/* Specific Details based on Type */}
                 <div className="grid grid-cols-2 gap-6 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-xl border border-slate-100 dark:border-slate-700">
                     {viewingItem.reportNumber ? (
                         // Accident Details
                         <>
                             <div><span className="text-xs text-slate-500 block">الوحدة المحققة</span><span className="font-medium">{viewingItem.unit}</span></div>
                             <div><span className="text-xs text-slate-500 block">المكلف بالإنجاز</span><span className="font-medium">{viewingItem.assignee}</span></div>
                             <div><span className="text-xs text-slate-500 block">طبيعة الحادث</span><span className="font-medium">{viewingItem.nature}</span></div>
                             <div><span className="text-xs text-slate-500 block">الخسائر</span><span className="font-medium text-red-500">{viewingItem.casualties?.dead} قتلى، {viewingItem.casualties?.injured} جرحى</span></div>
                             {viewingItem.dispatchNumber && <div className="col-span-2 pt-2 border-t border-slate-200 dark:border-slate-700"><span className="text-xs text-slate-500 block">معلومات الإرسال</span><span className="font-medium">إرسال رقم {viewingItem.dispatchNumber} بتاريخ {formatDate(viewingItem.dispatchDate)}</span></div>}
                         </>
                     ) : (
                         // Task Details
                         <>
                             <div><span className="text-xs text-slate-500 block">المرجع</span><span className="font-medium">{viewingItem.reference || '-'}</span></div>
                             <div><span className="text-xs text-slate-500 block">تاريخ المرجع</span><span className="font-medium num-latin">{formatDate(viewingItem.referenceDate)}</span></div>
                             <div><span className="text-xs text-slate-500 block">المصدر</span><span className="font-medium">{viewingItem.source || '-'}</span></div>
                             <div><span className="text-xs text-slate-500 block">المكلف</span><span className="font-medium">{viewingItem.assignee}</span></div>
                         </>
                     )}
                 </div>

                 {/* Parties (Accident Only) */}
                 {viewingItem.parties && (
                     <div>
                         <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">الأطراف المعنية</h4>
                         <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                             <table className="w-full text-sm">
                                 <thead className="bg-slate-50 dark:bg-slate-800"><tr><th className="p-2 text-start">الاسم</th><th className="p-2 text-start">الرتبة</th><th className="p-2 text-start">الوحدة</th></tr></thead>
                                 <tbody>
                                     {viewingItem.parties.length > 0 ? viewingItem.parties.map((p: any, i: number) => (
                                         <tr key={i} className="border-t border-slate-100 dark:border-slate-800"><td className="p-2">{p.name}</td><td className="p-2">{p.rank}</td><td className="p-2">{p.unit}</td></tr>
                                     )) : <tr><td colSpan={3} className="p-3 text-center text-slate-400">لا يوجد أطراف</td></tr>}
                                 </tbody>
                             </table>
                         </div>
                     </div>
                 )}

                 {/* Notes Section */}
                 <div>
                     <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">الملاحظات والمستجدات</h4>
                     <div className="bg-slate-100 dark:bg-black/30 rounded-xl p-4 min-h-[100px] max-h-[200px] overflow-y-auto space-y-2 mb-3">
                         {viewingItem.notes && viewingItem.notes.length > 0 ? viewingItem.notes.map((note: string, i: number) => (
                             <div key={i} className="bg-white dark:bg-slate-800 p-2.5 rounded-lg text-sm shadow-sm border-s-4 border-blue-500">{note}</div>
                         )) : <p className="text-slate-400 text-sm text-center">لا توجد ملاحظات مسجلة</p>}
                     </div>
                     <div className="flex gap-2">
                         <Input placeholder="أضف ملاحظة جديدة..." value={noteInput} onChange={e => setNoteInput(e.target.value)} className="mb-0" onKeyDown={e => e.key === 'Enter' && handleAddNote()} />
                         <Button onClick={handleAddNote} icon={<Send size={14} className="rtl:rotate-180" />} size="sm">إضافة</Button>
                     </div>
                 </div>
                 
                 {/* Attachment View */}
                 {viewingItem.attachment && (
                     <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                         <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">المرفقات</h4>
                         <img src={viewingItem.attachment} alt="Attachment" className="max-h-60 rounded-lg border border-slate-200 dark:border-slate-700" />
                     </div>
                 )}
             </div>
         )}
      </Modal>
      
      {/* Export Modal */}
      <Modal isOpen={isExportModalOpen} onClose={() => setIsExportModalOpen(false)} title="تصدير تقرير مخصص" footer={<Button onClick={handleAdvancedExport} icon={<Download className="w-4 h-4" />}>تصدير CSV</Button>}>
          <div className="space-y-4">
              <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">نوع البيانات</label>
                  <div className="flex gap-4">
                      {['both', 'tasks', 'accidents'].map(t => (
                          <label key={t} className="flex items-center gap-2 cursor-pointer">
                              <input type="radio" name="exportType" checked={exportConfig.type === t} onChange={() => setExportConfig({...exportConfig, type: t as any})} />
                              <span className="text-sm">{t === 'both' ? 'الكل' : t === 'tasks' ? 'المهام' : 'الحوادث'}</span>
                          </label>
                      ))}
                  </div>
              </div>
              <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">نطاق التاريخ (اختياري)</label>
                  <div className="flex gap-3">
                      <Input type="date" label="من" value={exportRange.from} onChange={e => setExportRange({...exportRange, from: e.target.value})} />
                      <Input type="date" label="إلى" value={exportRange.to} onChange={e => setExportRange({...exportRange, to: e.target.value})} />
                  </div>
              </div>
              <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">الأعمدة المطلوبة</label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
                      {AVAILABLE_COLUMNS.map(col => (
                          <label key={col.value} className="flex items-center gap-2 text-sm cursor-pointer p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded">
                              <input type="checkbox" 
                                  checked={exportConfig.columns.includes(col.value)} 
                                  onChange={e => {
                                      if (e.target.checked) setExportConfig({...exportConfig, columns: [...exportConfig.columns, col.value]});
                                      else setExportConfig({...exportConfig, columns: exportConfig.columns.filter(c => c !== col.value)});
                                  }} 
                              />
                              {col.label}
                          </label>
                      ))}
                  </div>
                  <p className="text-xs text-slate-400">اتركها فارغة لتصدير كل الأعمدة</p>
              </div>
          </div>
      </Modal>

      {/* Confirmation Modal */}
      <Modal isOpen={confirmationState.isOpen} onClose={() => setConfirmationState({...confirmationState, isOpen: false})} title={confirmationState.title} size="sm" footer={<><Button variant="ghost" onClick={() => setConfirmationState({...confirmationState, isOpen: false})}>إلغاء</Button><Button variant={confirmationState.type} onClick={confirmationState.onConfirm}>تأكيد</Button></>}>
          <div className="flex flex-col items-center text-center p-4">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${confirmationState.type === 'danger' ? 'bg-red-100 text-red-600' : confirmationState.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                  {confirmationState.type === 'danger' ? <AlertTriangle size={32} /> : confirmationState.type === 'success' ? <Check size={32} /> : <Info size={32} />}
              </div>
              <p className="text-slate-600 dark:text-slate-300">{confirmationState.message}</p>
          </div>
      </Modal>

      {/* Toast Container */}
      <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-2">
          {toasts.map(t => (
              <div key={t.id} className={`flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium animate-slide-in-left backdrop-blur-md ${t.type === 'success' ? 'bg-green-600/90' : t.type === 'error' ? 'bg-red-600/90' : 'bg-blue-600/90'}`}>
                  {t.type === 'success' ? <Check size={18} /> : t.type === 'error' ? <AlertTriangle size={18} /> : <Info size={18} />}
                  {t.message}
              </div>
          ))}
      </div>
    </div>
  );
};

export default App;
