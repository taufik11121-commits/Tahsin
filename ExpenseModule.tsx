
import React, { useState, useMemo } from 'react';
import { Plus, Trash2, ShoppingCart, Home, Edit3, Calculator } from 'lucide-react';
import { ExpenseItem, CategoryType } from '../types';
import { PREFILLED_ITEMS, MONTHS_BN } from '../constants';

interface ExpenseModuleProps {
  data: ExpenseItem[];
  setData: React.Dispatch<React.SetStateAction<ExpenseItem[]>>;
}

const UNITS = [
  { label: 'কেজি (KG)', value: 'কেজি' },
  { label: 'গ্রাম (Gram)', value: 'গ্রাম' },
  { label: 'পিস (PCs)', value: 'পিস' },
  { label: 'লিটার (Ltr)', value: 'লিটার' },
  { label: 'মিলি (ML)', value: 'মিলি' },
];

const ExpenseModule: React.FC<ExpenseModuleProps> = ({ data, setData }) => {
  const [activeTab, setActiveTab] = useState<'ITEMS' | 'UTILITY'>('ITEMS');
  
  // Item Entry State
  const [category, setCategory] = useState<CategoryType>(CategoryType.FISH);
  const [selectedItem, setSelectedItem] = useState('');
  const [customItem, setCustomItem] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('কেজি');
  const [unitPrice, setUnitPrice] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Utility Entry State
  const [utilityMonth, setUtilityMonth] = useState(MONTHS_BN[new Date().getMonth()]);
  const [utilityType, setUtilityType] = useState(PREFILLED_ITEMS[CategoryType.UTILITY][0]);
  const [customUtility, setCustomUtility] = useState('');
  const [utilityAmount, setUtilityAmount] = useState('');

  const isOtherSelected = selectedItem === 'অন্যান্য';
  const isUtilityOtherSelected = utilityType === 'অন্যান্য';

  // Smart calculation logic
  const calculatedTotal = useMemo(() => {
    const q = parseFloat(quantity) || 0;
    const p = parseFloat(unitPrice) || 0;
    
    if (unit === 'গ্রাম' || unit === 'মিলি') {
      return (q / 1000) * p;
    }
    return q * p;
  }, [quantity, unit, unitPrice]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const finalItem = isOtherSelected ? customItem : selectedItem;
    if (!finalItem || !unitPrice) return;
    
    const newItem: ExpenseItem = {
      id: crypto.randomUUID(),
      category,
      item: finalItem,
      quantity: parseFloat(quantity),
      unit: unit,
      unitPrice: parseFloat(unitPrice),
      total: calculatedTotal,
      date
    };

    setData([newItem, ...data]);
    setSelectedItem('');
    setCustomItem('');
    setUnitPrice('');
  };

  const handleAddUtility = (e: React.FormEvent) => {
    e.preventDefault();
    const finalUtility = isUtilityOtherSelected ? customUtility : utilityType;
    if (!finalUtility || !utilityAmount) return;

    const newItem: ExpenseItem = {
      id: crypto.randomUUID(),
      category: CategoryType.UTILITY,
      item: finalUtility,
      quantity: 1,
      unit: 'পিস',
      unitPrice: parseFloat(utilityAmount),
      total: parseFloat(utilityAmount),
      date,
      month: utilityMonth
    };

    setData([newItem, ...data]);
    setUtilityAmount('');
    setCustomUtility('');
    setUtilityType(PREFILLED_ITEMS[CategoryType.UTILITY][0]);
  };

  const removeItem = (id: string) => {
    setData(data.filter(i => i.id !== id));
  };

  const currentCategoryItems = useMemo(() => {
    return PREFILLED_ITEMS[category] || [];
  }, [category]);

  return (
    <div className="space-y-6 pb-24 md:pb-0">
      {/* Tab Selector */}
      <div className="flex gap-2 p-1.5 bg-slate-200/50 rounded-2xl w-full sm:w-fit shadow-inner">
        <button 
          onClick={() => setActiveTab('ITEMS')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${activeTab === 'ITEMS' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-600 hover:text-slate-800'}`}
        >
          <ShoppingCart size={20} /> বাজার খরচ
        </button>
        <button 
          onClick={() => setActiveTab('UTILITY')}
          className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${activeTab === 'UTILITY' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-600 hover:text-slate-800'}`}
        >
          <Home size={20} /> ইউটিলিটি ও ভাড়া
        </button>
      </div>

      {activeTab === 'ITEMS' ? (
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Edit3 className="text-emerald-500" size={24} /> বাজার খরচ এন্ট্রি
          </h3>
          
          <form onSubmit={handleAddItem} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="lg:col-span-1">
                <label className="block text-sm font-bold text-slate-600 mb-2">ক্যাটাগরি</label>
                <select 
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value as CategoryType);
                    setSelectedItem('');
                    setCustomItem('');
                  }}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-semibold"
                >
                  <option value={CategoryType.FISH}>{CategoryType.FISH}</option>
                  <option value={CategoryType.MEAT}>{CategoryType.MEAT}</option>
                  <option value={CategoryType.VEGETABLES}>{CategoryType.VEGETABLES}</option>
                  <option value={CategoryType.GROCERY}>{CategoryType.GROCERY}</option>
                  <option value={CategoryType.CROCKERIES}>{CategoryType.CROCKERIES}</option>
                </select>
              </div>
              
              <div className="lg:col-span-1">
                <label className="block text-sm font-bold text-slate-600 mb-2">আইটেম</label>
                <select 
                  value={selectedItem}
                  onChange={(e) => setSelectedItem(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-50 outline-none transition-all font-semibold"
                >
                  <option value="">বাছাই করুন</option>
                  {currentCategoryItems.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
                {isOtherSelected && (
                  <div className="mt-3">
                    <input 
                      type="text"
                      autoFocus
                      value={customItem}
                      onChange={(e) => setCustomItem(e.target.value)}
                      placeholder="আইটেমের নাম লিখুন"
                      className="w-full px-4 py-3 bg-emerald-50 text-slate-900 border-2 border-emerald-200 rounded-xl focus:border-emerald-500 outline-none font-bold"
                    />
                  </div>
                )}
              </div>
              
              <div className="lg:col-span-1">
                <label className="block text-sm font-bold text-slate-600 mb-2">পরিমাণ ও ইউনিট</label>
                <div className="flex">
                  <input 
                    type="number" 
                    step="any"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-1/2 px-4 py-3 bg-white text-slate-900 border-2 border-r-0 border-slate-200 rounded-l-xl focus:border-emerald-500 outline-none font-black text-lg"
                  />
                  <select 
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-1/2 px-2 py-3 bg-slate-50 text-slate-700 border-2 border-slate-200 rounded-r-xl focus:border-emerald-500 outline-none font-bold text-sm"
                  >
                    {UNITS.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
                  </select>
                </div>
              </div>
              
              <div className="lg:col-span-1">
                <label className="block text-sm font-bold text-slate-600 mb-2">মূল্য (১ কেজি/পিস/লিটার)</label>
                <input 
                  type="number" 
                  value={unitPrice}
                  onChange={(e) => setUnitPrice(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-black text-xl placeholder:text-slate-300"
                  placeholder="0.00"
                />
              </div>

              <div className="lg:col-span-1">
                <label className="block text-sm font-bold text-emerald-700 mb-2">মোট খরচ (টাকা)</label>
                <div className="w-full px-4 py-3 bg-emerald-50 text-emerald-800 border-2 border-emerald-200 rounded-xl font-black text-xl flex items-center justify-between">
                  <span>৳ {calculatedTotal.toLocaleString('bn-BD', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</span>
                  <Calculator size={18} className="text-emerald-400" />
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-end gap-6 pt-6 border-t border-slate-50">
               <div className="w-full sm:w-64">
                  <label className="block text-sm font-bold text-slate-600 mb-2">তারিখ</label>
                  <input 
                    type="date" 
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-bold" 
                  />
               </div>
               <button 
                type="submit"
                className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-100"
              >
                <Plus size={24} /> লিস্টে যোগ করুন
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 animate-in fade-in slide-in-from-bottom-2">
          <h3 className="text-xl font-bold text-slate-800 mb-6">ইউটিলিটি ও মাসিক ঘর খরচ</h3>
          <form onSubmit={handleAddUtility} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">খরচের ধরন</label>
                <select 
                  value={utilityType}
                  onChange={(e) => setUtilityType(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-semibold"
                >
                  {PREFILLED_ITEMS[CategoryType.UTILITY].map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                {isUtilityOtherSelected && (
                  <div className="mt-3">
                    <input 
                      type="text"
                      autoFocus
                      value={customUtility}
                      onChange={(e) => setCustomUtility(e.target.value)}
                      placeholder="খরচের নাম লিখুন"
                      className="w-full px-4 py-3 bg-indigo-50 text-slate-900 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 outline-none font-bold"
                    />
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">মাসের নাম</label>
                <select 
                  value={utilityMonth}
                  onChange={(e) => setUtilityMonth(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-semibold"
                >
                  {MONTHS_BN.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">টাকার পরিমাণ</label>
                <input 
                  type="number" 
                  value={utilityAmount}
                  onChange={(e) => setUtilityAmount(e.target.value)}
                  className="w-full px-4 py-3 bg-white text-slate-900 border-2 border-slate-200 rounded-xl focus:border-emerald-500 outline-none font-black text-xl placeholder:text-slate-300"
                  placeholder="0.00"
                />
              </div>
            </div>
            <div className="flex justify-end pt-6 border-t border-slate-50">
              <button 
                type="submit"
                className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-100"
              >
                <Plus size={24} /> সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List Display */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="px-6 py-5 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
          <h4 className="font-black text-slate-700 text-lg">ব্যয়ের বিস্তারিত তালিকা</h4>
          <span className="bg-white px-4 py-1.5 rounded-full text-xs font-black text-slate-500 border border-slate-200 shadow-sm">
            মোট: {data.length} টি আইটেম
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">তারিখ/মাস</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">ক্যাটাগরি</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest">আইটেম</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-right">পরিমাণ</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-right">মোট টাকা</th>
                <th className="px-6 py-4 text-xs font-black text-slate-500 uppercase tracking-widest text-center">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-slate-400">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center">
                        <ShoppingCart className="opacity-20" size={32} />
                      </div>
                      <p className="font-bold">এখনো কোনো ব্যয় নেই</p>
                    </div>
                  </td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-emerald-50/30 transition-colors group">
                    <td className="px-6 py-4 text-sm whitespace-nowrap text-slate-500 font-bold">
                      {item.month ? item.month : new Date(item.date).toLocaleDateString('bn-BD')}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${
                        item.category === CategoryType.FISH ? 'bg-blue-100 text-blue-700' :
                        item.category === CategoryType.MEAT ? 'bg-rose-100 text-rose-700' :
                        item.category === CategoryType.UTILITY ? 'bg-purple-100 text-purple-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-800">{item.item}</td>
                    <td className="px-6 py-4 text-sm text-right">
                      <div className="flex flex-col items-end">
                        <span className="text-slate-900 font-black">{item.quantity} {item.unit}</span>
                        <span className="text-[10px] text-slate-400">@ ৳{item.unitPrice}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900 text-right">৳ {item.total.toLocaleString('bn-BD', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2.5 text-rose-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all active:scale-90"
                      >
                        <Trash2 size={20} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpenseModule;
