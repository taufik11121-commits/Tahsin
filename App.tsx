
import React, { useState, useEffect, useCallback } from 'react';
import { LayoutGrid, TrendingUp, TrendingDown, BookOpen, HandCoins, Database, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react';
import { ViewType, IncomeItem, ExpenseItem, LoanItem, SchoolExpense } from './types';
import Dashboard from './components/Dashboard';
import IncomeModule from './components/IncomeModule';
import ExpenseModule from './components/ExpenseModule';
import LoanModule from './components/LoanModule';
import SchoolModule from './components/SchoolModule';
import BackupModule from './components/BackupModule';
import SecurityOverlay from './components/SecurityOverlay';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('DASHBOARD');
  const [history, setHistory] = useState<ViewType[]>(['DASHBOARD']);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth > 1024);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Global Data State
  const [income, setIncome] = useState<IncomeItem[]>([]);
  const [expenses, setExpenses] = useState<ExpenseItem[]>([]);
  const [loans, setLoans] = useState<LoanItem[]>([]);
  const [school, setSchool] = useState<SchoolExpense[]>([]);

  // Load data from LocalStorage
  useEffect(() => {
    const savedIncome = localStorage.getItem('bh_income');
    const savedExpenses = localStorage.getItem('bh_expenses');
    const savedLoans = localStorage.getItem('bh_loans');
    const savedSchool = localStorage.getItem('bh_school');

    if (savedIncome) setIncome(JSON.parse(savedIncome));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
    if (savedLoans) setLoans(JSON.parse(savedLoans));
    if (savedSchool) setSchool(JSON.parse(savedSchool));

    const handleResize = () => {
      if (window.innerWidth <= 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Save data to LocalStorage
  useEffect(() => { localStorage.setItem('bh_income', JSON.stringify(income)); }, [income]);
  useEffect(() => { localStorage.setItem('bh_expenses', JSON.stringify(expenses)); }, [expenses]);
  useEffect(() => { localStorage.setItem('bh_loans', JSON.stringify(loans)); }, [loans]);
  useEffect(() => { localStorage.setItem('bh_school', JSON.stringify(school)); }, [school]);

  const navigateTo = (newView: ViewType) => {
    if (newView === view) {
      if (window.innerWidth <= 1024) setIsSidebarOpen(false);
      return;
    }
    const newHistory = history.slice(0, historyIdx + 1);
    newHistory.push(newView);
    setHistory(newHistory);
    setHistoryIdx(newHistory.length - 1);
    setView(newView);
    
    // Auto-hide sidebar on mobile/tablet after selection
    if (window.innerWidth <= 1024) {
      setIsSidebarOpen(false);
    }
  };

  const goBack = () => {
    if (historyIdx > 0) {
      setHistoryIdx(historyIdx - 1);
      setView(history[historyIdx - 1]);
    }
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) {
      setHistoryIdx(historyIdx + 1);
      setView(history[historyIdx + 1]);
    }
  };

  if (!isAuthenticated) {
    return <SecurityOverlay onAuthenticated={() => setIsAuthenticated(true)} />;
  }

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD': return <Dashboard income={income} expenses={expenses} loans={loans} school={school} />;
      case 'INCOME': return <IncomeModule data={income} setData={setIncome} />;
      case 'EXPENSE': return <ExpenseModule data={expenses} setData={setExpenses} />;
      case 'LOAN': return <LoanModule data={loans} setData={setLoans} />;
      case 'SCHOOL': return <SchoolModule data={school} setData={setSchool} />;
      case 'BACKUP':
        return (
          <BackupModule 
            income={income} expenses={expenses} loans={loans} school={school}
            onImport={(data) => {
              setIncome(data.income || []);
              setExpenses(data.expenses || []);
              setLoans(data.loans || []);
              setSchool(data.school || []);
            }}
          />
        );
      default: return <Dashboard income={income} expenses={expenses} loans={loans} school={school} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden text-slate-800 bg-slate-50 font-['Hind_Siliguri']">
      {/* Sidebar Backdrop for mobile */}
      {isSidebarOpen && window.innerWidth <= 1024 && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 ${isSidebarOpen ? 'w-72 translate-x-0' : 'w-0 lg:w-24 -translate-x-full lg:translate-x-0'} bg-white border-r border-slate-200 shadow-2xl lg:shadow-none transition-all duration-500 ease-in-out flex flex-col z-50 overflow-hidden`}>
        <div className="p-6 flex items-center justify-between border-b border-slate-100 min-w-[288px]">
          <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'hidden'}`}>
            <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-emerald-200">ভ</div>
            <h1 className="font-black text-xl whitespace-nowrap text-slate-800 tracking-tight">ব্যক্তিগত হিসাব</h1>
          </div>
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors">
            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto min-w-[288px]">
          <NavItem active={view === 'DASHBOARD'} onClick={() => navigateTo('DASHBOARD')} icon={<LayoutGrid size={24}/>} label="ড্যাশবোর্ড" isOpen={isSidebarOpen} />
          <NavItem active={view === 'INCOME'} onClick={() => navigateTo('INCOME')} icon={<TrendingUp size={24}/>} label="আয় ব্যবস্থাপনা" isOpen={isSidebarOpen} />
          <NavItem active={view === 'EXPENSE'} onClick={() => navigateTo('EXPENSE')} icon={<TrendingDown size={24}/>} label="ব্যয় ব্যবস্থাপনা" isOpen={isSidebarOpen} />
          <NavItem active={view === 'LOAN'} onClick={() => navigateTo('LOAN')} icon={<HandCoins size={24}/>} label="ব্যক্তিগত ঋণ" isOpen={isSidebarOpen} />
          <NavItem active={view === 'SCHOOL'} onClick={() => navigateTo('SCHOOL')} icon={<BookOpen size={24}/>} label="স্কুলের খরচ" isOpen={isSidebarOpen} />
        </nav>

        <div className="p-4 border-t border-slate-100 min-w-[288px]">
          <NavItem active={view === 'BACKUP'} onClick={() => navigateTo('BACKUP')} icon={<Database size={24}/>} label="ব্যাকআপ ও রিস্টোর" isOpen={isSidebarOpen} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={goBack} disabled={historyIdx === 0} className="p-2 rounded-xl hover:bg-slate-100 disabled:opacity-20 transition-all"><ChevronLeft size={24} /></button>
              <button onClick={goForward} disabled={historyIdx === history.length - 1} className="p-2 rounded-xl hover:bg-slate-100 disabled:opacity-20 transition-all"><ChevronRight size={24} /></button>
            </div>
            <h2 className="text-xl font-black text-slate-800 tracking-tight ml-2">
              {view === 'DASHBOARD' && 'ড্যাশবোর্ড ওভারভিউ'}
              {view === 'INCOME' && 'আয় ব্যবস্থাপনা'}
              {view === 'EXPENSE' && 'ব্যয় ব্যবস্থাপনা'}
              {view === 'LOAN' && 'ঋণ ব্যবস্থাপনা'}
              {view === 'SCHOOL' && 'তাহসিনের স্কুলের খরচ'}
              {view === 'BACKUP' && 'ব্যাকআপ ও সেটিংস'}
            </h2>
          </div>
          <div className="text-xs md:text-sm font-black text-emerald-600 bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100 hidden sm:block">
            {new Date().toLocaleDateString('bn-BD', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  isOpen: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ active, onClick, icon, label, isOpen }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all group relative overflow-hidden ${
      active ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
    }`}
  >
    <span className={`shrink-0 transition-transform duration-300 ${active ? 'scale-110' : 'text-slate-400 group-hover:text-emerald-600 group-hover:scale-110'}`}>{icon}</span>
    {isOpen && <span className="font-black text-sm whitespace-nowrap tracking-tight">{label}</span>}
    {active && isOpen && <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />}
  </button>
);

export default App;
