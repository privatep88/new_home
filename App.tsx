import React, { useState } from 'react';

// --- Types & Data ---

type ViewState = 'landing' | 'licenses_system';

interface LicenseRecord {
  id: number;
  category: string;
  name: string;
  number: string;
  expiryDate: string;
  status: 'active' | 'warning' | 'expired';
  remainingDuration: string;
  cost: string;
  notes: string;
}

const MOCK_DATA: LicenseRecord[] = [
  // Commercial Licenses
  { id: 1, category: 'commercial_licenses', name: 'رخصة البلدية - الفرع الرئيسي', number: 'L-2023-8842', expiryDate: '2024-05-15', status: 'warning', remainingDuration: '15 يوم', cost: '2,500 ر.س', notes: 'يجب تجديد شهادة النظافة أولاً' },
  { id: 101, category: 'commercial_licenses', name: 'السجل التجاري', number: '1010101010', expiryDate: '2023-10-20', status: 'expired', remainingDuration: 'منتهية', cost: '500 ر.س', notes: 'تتطلب تحديث بيانات الشركاء' },
  
  // Operational Licenses
  { id: 2, category: 'operational_licenses', name: 'رخصة تشغيل المستودع', number: 'WH-112', expiryDate: '2024-06-10', status: 'warning', remainingDuration: '40 يوم', cost: '3,000 ر.س', notes: 'انتظار الموافقة الفنية' },
  { id: 201, category: 'operational_licenses', name: 'تصريح تشغيل المولدات', number: 'OP-552', expiryDate: '2024-08-30', status: 'active', remainingDuration: '4 أشهر', cost: '800 ر.س', notes: '-' },

  // Civil Defense
  { id: 3, category: 'civil_defense_licenses', name: 'رخصة الدفاع المدني - المركز', number: 'CD-9921-X', expiryDate: '2024-12-01', status: 'active', remainingDuration: '7 أشهر', cost: '1,200 ر.س', notes: '-' },
  { id: 301, category: 'civil_defense_licenses', name: 'شهادة سلامة المصاعد', number: 'SAF-22', expiryDate: '2024-05-20', status: 'warning', remainingDuration: '20 يوم', cost: '1,500 ر.س', notes: 'زيارة الفني مطلوبة' },

  // Lease Contracts
  { id: 4, category: 'lease_contracts', name: 'عقد إيجار المقر الإداري', number: 'CNT-2022-01', expiryDate: '2025-01-01', status: 'active', remainingDuration: '8 أشهر', cost: '150,000 ر.س', notes: 'تجديد تلقائي' },
  
  // Supplier Contracts
  { id: 5, category: 'supplier_contracts', name: 'عقد توريد أدوات مكتبية', number: 'SUP-55', expiryDate: '2023-12-31', status: 'expired', remainingDuration: 'منتهية', cost: '5,000 ر.س', notes: 'تم التعاقد مع مورد جديد' },
  
  // Special Agencies
  { id: 6, category: 'special_agencies', name: 'وكالة مخلص جمركي', number: 'AG-1122', expiryDate: '2024-11-15', status: 'active', remainingDuration: '6 أشهر', cost: '0 ر.س', notes: 'وكالة شرعية' },

  // Trademarks
  { id: 7, category: 'trademarks', name: 'تسجيل العلامة التجارية (الشعار)', number: 'TM-9988', expiryDate: '2030-01-01', status: 'active', remainingDuration: '6 سنوات', cost: '10,000 ر.س', notes: 'فئة 35' },
];

// --- Components ---

const StatusBadge = ({ status }: { status: string }) => {
  const styles = {
    active: 'bg-green-100 text-green-700 ring-green-600/20',
    warning: 'bg-orange-100 text-orange-700 ring-orange-600/20',
    expired: 'bg-red-100 text-red-700 ring-red-600/20',
  };
  const labels = {
    active: 'سارية',
    warning: 'قادمة على الانتهاء',
    expired: 'منتهية',
  };
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${styles[status as keyof typeof styles]}`}>
      {labels[status as keyof typeof labels]}
    </span>
  );
};

const DataTable = ({ title, data }: { title: string, data: LicenseRecord[] }) => {
  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      <div className="border-b border-slate-200 bg-white/50 px-6 py-4 flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700">
          <span className="material-symbols-outlined text-[18px]">add</span>
          <span>إضافة سجل جديد</span>
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-right text-sm">
          <thead className="bg-slate-50/50 text-slate-700">
            <tr>
              <th className="px-6 py-3 font-bold whitespace-nowrap">م</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">اسم السجل</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">رقم السجل</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">تاريخ الانتهاء</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">الحالة</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">المدة المتبقية</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">التكلفة</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">المرفقات</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">الملاحظات</th>
              <th className="px-6 py-3 font-bold whitespace-nowrap">إجراءات</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{index + 1}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                  <td className="px-6 py-4 font-mono text-slate-600">{row.number}</td>
                  <td className="px-6 py-4 font-mono text-slate-600">{row.expiryDate}</td>
                  <td className="px-6 py-4"><StatusBadge status={row.status} /></td>
                  <td className="px-6 py-4 text-slate-600">{row.remainingDuration}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{row.cost}</td>
                  <td className="px-6 py-4">
                    <button className="text-slate-400 hover:text-primary transition">
                      <span className="material-symbols-outlined text-[20px]">attach_file</span>
                    </button>
                  </td>
                  <td className="px-6 py-4 text-slate-500 max-w-xs truncate">{row.notes}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="rounded p-1 text-slate-400 hover:bg-blue-50 hover:text-primary transition">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button className="rounded p-1 text-slate-400 hover:bg-red-50 hover:text-red-600 transition">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="px-6 py-12 text-center text-slate-500">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-4xl text-slate-300">folder_open</span>
                    <p>لا توجد سجلات في هذا القسم حالياً</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const DashboardHome = () => (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                <span className="material-symbols-outlined">folder_managed</span>
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">إجمالي السجلات</p>
                <p className="text-2xl font-bold text-slate-900">124</p>
            </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center">
                <span className="material-symbols-outlined">verified</span>
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">سارية المفعول</p>
                <p className="text-2xl font-bold text-slate-900">98</p>
            </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">قادمة على الانتهاء</p>
                <p className="text-2xl font-bold text-slate-900">12</p>
            </div>
        </div>
        <div className="glass-card p-6 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center">
                <span className="material-symbols-outlined">error</span>
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">منتهية</p>
                <p className="text-2xl font-bold text-slate-900">14</p>
            </div>
        </div>
        <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-4">
             <DataTable title="آخر السجلات المحدثة" data={MOCK_DATA.slice(0, 5)} />
        </div>
    </div>
);


const LicensesSystem = ({ onBack }: { onBack: () => void }) => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const menuItems = [
    { id: 'dashboard', label: 'لوحة المعلومات', icon: 'dashboard' },
    { id: 'commercial_licenses', label: 'الرخص التجارية', icon: 'store' },
    { id: 'operational_licenses', label: 'الرخص التشغيلية', icon: 'settings_applications' },
    { id: 'civil_defense_licenses', label: 'رخص الدفاع المدني', icon: 'local_fire_department' },
    { id: 'lease_contracts', label: 'العقود الايجارية', icon: 'real_estate_agent' },
    { id: 'supplier_contracts', label: 'عقود الموردين', icon: 'handshake' },
    { id: 'special_agencies', label: 'الوكالات الخاصة', icon: 'gavel' },
    { id: 'trademarks', label: 'العلامات التجارية المسجلة', icon: 'copyright' },
    { id: 'others', label: 'مواضيع أخرى', icon: 'topic' },
    { id: 'all_records', label: 'جميع السجلات ( إحصائية )', icon: 'query_stats' },
    { id: 'procedures', label: 'الإجراءات والمتطلبات', icon: 'checklist' },
    { id: 'archive', label: 'أرشيف السجلات', icon: 'inventory_2' },
  ];

  // Filter data based on active tab
  const getFilteredData = () => {
    if (activeTab === 'all_records') return MOCK_DATA;
    return MOCK_DATA.filter(item => item.category === activeTab);
  };

  const activeLabel = menuItems.find(i => i.id === activeTab)?.label;

  return (
    <div className="flex min-h-screen bg-[#f0f2f5]">
        {/* Sidebar */}
        <div className="w-72 bg-slate-900 text-white flex-shrink-0 hidden lg:flex flex-col">
            <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                     <span className="material-symbols-outlined text-[20px]">smart_toy</span>
                </div>
                <h1 className="font-bold text-lg">الخدمات الذكية</h1>
            </div>
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                            activeTab === item.id 
                            ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                    >
                        <span className="material-symbols-outlined flex-shrink-0">{item.icon}</span>
                        <span className="flex-1 text-right">{item.label}</span>
                        {activeTab === item.id && <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0"></span>}
                    </button>
                ))}
            </div>
            <div className="p-4 border-t border-slate-800">
                <button 
                    onClick={onBack}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all"
                >
                    <span className="material-symbols-outlined rtl:rotate-180 flex-shrink-0">arrow_back</span>
                    <span>العودة للرئيسية</span>
                </button>
            </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            {/* Top Header Mobile */}
            <div className="lg:hidden bg-slate-900 text-white p-4 flex justify-between items-center">
                 <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined">smart_toy</span>
                    <span className="font-bold">لوحة التحكم</span>
                 </div>
                 <button onClick={onBack} className="p-2 bg-slate-800 rounded-lg">
                    <span className="material-symbols-outlined text-[20px]">close</span>
                 </button>
            </div>
            
            {/* Content Header */}
            <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-5 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        {activeLabel}
                    </h2>
                    <p className="text-slate-500 text-sm mt-1">
                        نظام إدارة ومتابعة السجلات والعقود المركزية
                    </p>
                </div>
                <div className="flex items-center gap-4">
                     <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-sm font-medium text-slate-600">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span>متصل</span>
                     </div>
                     <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm">
                        <img src="https://ui-avatars.com/api/?name=Admin&background=0D8ABC&color=fff" alt="Admin" />
                     </div>
                </div>
            </header>

            {/* Scrollable Content Area */}
            <main className="flex-1 overflow-y-auto p-8">
                {activeTab === 'dashboard' ? (
                   <DashboardHome />
                ) : activeTab === 'procedures' ? (
                    <div className="glass-panel p-8 rounded-2xl">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">الإجراءات والمتطلبات</h3>
                        <p className="text-slate-600">هذه الصفحة قيد التطوير. سيتم عرض إجراءات استخراج الرخص وتجديدها هنا.</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* Filters or Top Actions */}
                        <div className="flex gap-4 mb-6">
                            <div className="relative flex-1">
                                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 material-symbols-outlined text-[20px]">search</span>
                                <input 
                                    type="text" 
                                    placeholder={`بحث في ${activeLabel}...`}
                                    className="w-full pl-4 pr-10 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                />
                            </div>
                            <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">filter_list</span>
                                <span>تصفية</span>
                            </button>
                             <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">download</span>
                                <span>تصدير</span>
                            </button>
                        </div>

                        {/* The Unified Data Table */}
                        <DataTable title={`قائمة ${activeLabel}`} data={getFilteredData()} />
                    </div>
                )}
            </main>
        </div>
    </div>
  );
};


// --- Main App Component ---

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  if (currentView === 'licenses_system') {
    return <LicensesSystem onBack={() => setCurrentView('landing')} />;
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 w-full glass-nav transition-all duration-300">
        <div className="layout-container flex w-full justify-center">
          <div className="flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light text-white shadow-lg shadow-primary/30">
                <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>smart_toy</span>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900">الخدمات الذكية</h2>
            </div>
            <div className="hidden items-center gap-8 md:flex">
              <a className="text-sm font-medium text-slate-600 transition hover:text-primary" href="#">الرئيسية</a>
              <a className="text-sm font-medium text-slate-600 transition hover:text-primary" href="#">الخدمات</a>
              <a className="text-sm font-medium text-slate-600 transition hover:text-primary" href="#">من نحن</a>
              <a className="text-sm font-medium text-slate-600 transition hover:text-primary" href="#">اتصل بنا</a>
            </div>
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary">
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>language</span>
                <span>English</span>
              </button>
              <button className="flex h-10 items-center justify-center rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-primary/25 transition hover:bg-blue-700 hover:shadow-primary/40">
                ابدأ الآن
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="flex-grow pt-20">
        <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 py-12 md:px-10 lg:px-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-t from-background-light/90 via-background-light/20 to-transparent z-10"></div>
            <img 
              alt="Abstract digital technology grid background" 
              className="h-full w-full object-cover opacity-90" 
              data-alt="Futuristic digital grid with glowing data streams in deep blues" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhayDqwjPcOKWUtkYzq-OXcGHCdH9Y74X7_7stt40_XcrZ6bxUJrHIP18RF-AeBQinsDFJo4fJP8gFvNucS4VzV-IkjYisqzHffxCTDhr-ubsjWLfu4C9m1lFYXcqBv_SN10pTKeS5OAVIw7ksD67CeqtfYOsCZ1Yn-eENF-3ngvEVHCtNOd9vH8fo_8t1gPQxY-ZF327hav95v1uSI4_Wk62QuM7Pgj6U5qT1Cf7muO33N7GQnT_Q0UpcerO650Ia7E3VFSgOliW1" 
            />
          </div>
          <div className="layout-content-container relative z-20 flex w-full max-w-7xl flex-col items-center gap-10 md:flex-row">
            <div className="flex flex-1 flex-col items-start gap-6 glass-panel rounded-3xl p-8 md:p-12 text-right">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50/80 px-3 py-1 text-xs font-bold text-primary ring-1 ring-primary/20 backdrop-blur-sm">
                <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
                <span>مستقبل إدارة المرافق</span>
              </div>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
                ابتكار خدمات <span className="text-primary">المستقبل</span>
              </h1>
              <p className="text-lg leading-relaxed text-slate-600 md:text-xl">
                حلول ذكية لإدارة المرافق الحديثة تتميز بالتكامل المعماري الراقي والتقنيات المدعومة بالذكاء الاصطناعي لبيئة عمل استثنائية.
              </p>
              <div className="flex w-full flex-col gap-4 sm:flex-row">
                <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-8 text-base font-bold text-white shadow-xl shadow-primary/20 transition hover:translate-y-[-2px] hover:shadow-primary/40">
                  <span>استكشف خدماتنا</span>
                  <span className="material-symbols-outlined text-[20px] rtl:rotate-180">arrow_right_alt</span>
                </button>
                <button className="flex h-12 items-center justify-center gap-2 rounded-xl bg-white/60 px-8 text-base font-bold text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur-sm transition hover:bg-white hover:text-primary">
                  <span>تواصل معنا</span>
                </button>
              </div>
            </div>
            <div className="hidden flex-1 md:block"></div>
          </div>
        </section>

        <div className="relative z-30 -mt-16 px-4 pb-16 md:px-10 lg:px-20">
          <div className="mx-auto max-w-7xl">
            <div className="glass-panel flex flex-col gap-0 rounded-2xl p-6 lg:p-8">
              {/* Stats Section */}
              <div className="grid grid-cols-2 gap-8 border-b border-slate-200/50 pb-8 md:grid-cols-4 md:gap-12">
                <div className="flex flex-col items-center text-center gap-2">
                  <p className="text-3xl font-black text-primary md:text-4xl">+500</p>
                  <p className="text-sm font-medium text-slate-500">مشروع مكتمل</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <p className="text-3xl font-black text-primary md:text-4xl">24/7</p>
                  <p className="text-sm font-medium text-slate-500">دعم متواصل</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <p className="text-3xl font-black text-primary md:text-4xl">98%</p>
                  <p className="text-sm font-medium text-slate-500">رضا العملاء</p>
                </div>
                <div className="flex flex-col items-center text-center gap-2">
                  <p className="text-3xl font-black text-primary md:text-4xl">150+</p>
                  <p className="text-sm font-medium text-slate-500">نظام ذكي</p>
                </div>
              </div>

              {/* Notification Ticker Section */}
              <div className="flex items-center gap-4 pt-6 overflow-hidden">
                 <div className="flex flex-shrink-0 items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-red-600 ring-1 ring-red-100">
                   <span className="material-symbols-outlined text-[20px] animate-pulse">notifications_active</span>
                   <span className="text-sm font-bold whitespace-nowrap">تنبيهات هامة:</span>
                 </div>
                 <div className="relative flex-1 overflow-hidden h-7 mask-fade">
                   <div className="absolute top-0 right-0 whitespace-nowrap animate-marquee flex gap-12 items-center h-full">
                     <span className="text-sm font-medium text-slate-700 flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                       <span className="w-2 h-2 rounded-full bg-red-500 shadow-sm shadow-red-500/50"></span>
                       تنبيه: اقتراب موعد تجديد رخصة البلدية للفرع الرئيسي (باقي 15 يوم)
                     </span>
                     <span className="text-sm font-medium text-slate-700 flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                       <span className="w-2 h-2 rounded-full bg-orange-500 shadow-sm shadow-orange-500/50"></span>
                       تذكير: موعد صيانة أنظمة التكييف المركزي يوم الخميس القادم
                     </span>
                     <span className="text-sm font-medium text-slate-700 flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                       <span className="w-2 h-2 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50"></span>
                       إشعار: تم إصدار 5 بطاقات زوار جديدة اليوم
                     </span>
                     <span className="text-sm font-medium text-slate-700 flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                       <span className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-500/50"></span>
                       تحديث: تمت الموافقة على طلبات بيتي كاش المعلقة
                     </span>
                     <span className="text-sm font-medium text-slate-700 flex items-center gap-2 hover:text-primary transition-colors cursor-pointer">
                       <span className="w-2 h-2 rounded-full bg-purple-500 shadow-sm shadow-purple-500/50"></span>
                       تنبيه: فاتورة الكهرباء رقم #4421 تستحق السداد خلال 3 أيام
                     </span>
                   </div>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <section className="px-4 py-16 md:px-10 lg:px-20">
          <div className="mx-auto flex max-w-7xl flex-col gap-12">
            <div className="flex flex-col items-center text-center gap-4">
              <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">خدماتنا المميزة</h2>
              <p className="max-w-2xl text-slate-500">اكتشف الجيل الجديد من خدمات إدارة المرافق المدعومة بأحدث تقنيات الذكاء الاصطناعي والأتمتة.</p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {/* Card 1: Commercial Licenses & Contracts */}
              <div 
                className="glass-card group flex flex-col gap-6 rounded-2xl p-6 cursor-pointer hover:ring-2 hover:ring-primary/50"
                onClick={() => setCurrentView('licenses_system')}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">folder_managed</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام تسجيل بيانات الرخص التجارية والعقود</h3>
                  <p className="text-sm leading-relaxed text-slate-500">نظام مركزي لأرشفة ومتابعة الرخص التجارية والعقود، يضمن الامتثال القانوني من خلال التنبيهات المبكرة لمواعيد التجديد.</p>
                </div>
                <div className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100">
                  <span>فتح النظام</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </div>
              </div>

              {/* Card 2: Visitor Registration */}
              <div className="glass-card group flex flex-col gap-6 rounded-2xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">person_add</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام تسجيل الزوار</h3>
                  <p className="text-sm leading-relaxed text-slate-500">حل رقمي لتسجيل بيانات الزوار وإصدار التصاريح، مما يعزز أمن المنشأة ويسهل إجراءات الدخول والخروج.</p>
                </div>
                <a className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href="#">
                  <span>المزيد</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </a>
              </div>

              {/* Card 3: Meeting Room Booking */}
              <div className="glass-card group flex flex-col gap-6 rounded-2xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">meeting_room</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام حجز قاعات الاجتماعات</h3>
                  <p className="text-sm leading-relaxed text-slate-500">منصة ذكية لجدولة القاعات وإدارتها، تمنع التعارضات وتسهل تنسيق الموارد والتجهيزات اللازمة للاجتماعات.</p>
                </div>
                <a className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href="#">
                  <span>المزيد</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </a>
              </div>

              {/* Card 4: Water & Electricity Consumption */}
              <div className="glass-card group flex flex-col gap-6 rounded-2xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">bolt</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام تسجيل استهلاك الماء والكهرباء</h3>
                  <p className="text-sm leading-relaxed text-slate-500">رصد دقيق ومتابعة دورية لقراءات العدادات، مع تحليل معدلات الاستهلاك للمساعدة في ترشيد الطاقة وخفض التكاليف.</p>
                </div>
                <a className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href="#">
                  <span>المزيد</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </a>
              </div>

              {/* Card 5: Visitor Cards Recipients */}
              <div className="glass-card group flex flex-col gap-6 rounded-2xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">badge</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام تسجيل أسماء المستلمين لبطاقات الزوار</h3>
                  <p className="text-sm leading-relaxed text-slate-500">سجل إلكتروني لتوثيق تسليم واستلام بطاقات الدخول المؤقتة، لضمان استرجاع البطاقات وتحديد المسؤولية.</p>
                </div>
                <a className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href="#">
                  <span>المزيد</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </a>
              </div>

              {/* Card 6: Petty Cash */}
              <div className="glass-card group flex flex-col gap-6 rounded-2xl p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <span className="material-symbols-outlined text-[32px]">payments</span>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-bold text-slate-900">نظام تسجيل المصروفات (بيتي كاش)</h3>
                  <p className="text-sm leading-relaxed text-slate-500">إدارة فعالة للمصروفات النثرية والعهد النقدية، مع توثيق الفواتير لضمان الدقة المحاسبية والشفافية المالية.</p>
                </div>
                <a className="mt-auto flex items-center gap-2 text-sm font-bold text-primary opacity-0 transition-opacity group-hover:opacity-100" href="#">
                  <span>المزيد</span>
                  <span className="material-symbols-outlined text-[16px] rtl:rotate-180">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="mt-auto bg-white/80 backdrop-blur-md pt-16 pb-8 border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-4 md:px-10 lg:px-20">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
              <div className="col-span-2 lg:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
                    <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>smart_toy</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">الخدمات الذكية</h2>
                </div>
                <p className="mb-6 max-w-xs text-sm text-slate-500">شريكك الموثوق لحلول إدارة المرافق الذكية والمتكاملة في المملكة.</p>
                <div className="flex gap-4">
                  <a className="text-slate-400 hover:text-primary transition" href="#"><span className="material-symbols-outlined">public</span></a>
                  <a className="text-slate-400 hover:text-primary transition" href="#"><span className="material-symbols-outlined">rss_feed</span></a>
                  <a className="text-slate-400 hover:text-primary transition" href="#"><span className="material-symbols-outlined">share</span></a>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-slate-900">الشركة</h3>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">عن الشركة</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الوظائف</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الأخبار</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الشركاء</a>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-slate-900">الخدمات</h3>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">إدارة المرافق</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الصيانة</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">التنظيف</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الأمن والسلامة</a>
              </div>
              <div className="flex flex-col gap-4">
                <h3 className="font-bold text-slate-900">الدعم</h3>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">مركز المساعدة</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">سياسة الخصوصية</a>
                <a className="text-sm text-slate-500 hover:text-primary transition" href="#">الشروط والأحكام</a>
              </div>
            </div>
            <div className="mt-12 border-t border-slate-200 pt-8 text-center md:flex md:items-center md:justify-between md:text-right">
              <p className="text-sm text-slate-500">© {new Date().getFullYear()} الخدمات الذكية. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}