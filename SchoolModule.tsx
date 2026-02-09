
import React, { useState } from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { SchoolExpense } from '../types';
import { MONTHS_BN, SCHOOL_ITEMS } from '../constants';

interface SchoolModuleProps {
  data: SchoolExpense[];
  setData: React.Dispatch<React.SetStateAction<SchoolExpense[]>>;
}

const SchoolModule: React.FC<SchoolModuleProps> = ({ data, setData }) => {
  const [expenseType, setExpenseType] = useState('মাসিক বেতন');
  const [customType, setCustomType] = useState('');
  const [isOther, setIsOther] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(MONTHS_BN[new Date().getMonth()]);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const finalType = isOther ? customType : expenseType;
    if (!amount || !finalType) return;

    const newItem: SchoolExpense = {
      id: crypto.randomUUID(),
      type: finalType,
      month: expenseType === 'মাসিক বেতন' ? selectedMonth : undefined,
      amount: parseFloat(amount),
      date,
      description
    };

    setData([newItem, ...data]);
    setAmount('');
    setDescription('');
    setCustomType('');
    setIsOther(false);
  };

  const removeExpense = (id: string) => {
    setData(data.filter(i => i.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
            <GraduationCap size={24} />
          </div>
          <h3 className="text-xl font-bold">তাহসিনের স্কুলের খরচ</h3>
        </div>

        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">খরচের ধরন</label>
              <select 
                value={isOther ? 'অন্যান্য' : expenseType}
                onChange={(e) => {
                  if (e.target.value === 'অন্যান্য') {
                    setIsOther(true);
                    setExpenseType('অন্যান্য');
                  } else {
                    setIsOther(false);
                    setExpenseType(e.target.value);
                  }
                }}
                className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {SCHOOL_ITEMS.map(item => <option key={item} value={item}>{item}</option>)}
              </select>
              {isOther && (
                <input 
                  type="text"
                  value={customType}
                  onChange={(e) => setCustomType(e.target.value)}
                  placeholder="খরচের ধরন লিখুন"
                  className="mt-2 w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              )}
            </div>
            {expenseType === 'মাসিক বেতন' && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">মাসের তালিকা</label>
                <select 
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                >
                  {MONTHS_BN.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">পরিমাণ (টাকা)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400 font-bold"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">তারিখ</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-700 mb-1">বিবরণ (ঐচ্ছিক)</label>
              <input 
                type="text" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400"
                placeholder="অতিরিক্ত কোনো তথ্য"
              />
            </div>
            <button 
              type="submit"
              className="bg-emerald-600 text-white px-8 py-2.5 rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <Plus size={20} /> এন্ট্রি যোগ করুন
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">তারিখ</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">খরচের ধরন</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">মাস</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-right">পরিমাণ</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-center">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-400">কোনো তথ্য নেই</td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600">{new Date(item.date).toLocaleDateString('bn-BD')}</td>
                    <td className="px-6 py-4 text-sm font-medium text-emerald-800">{item.type}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{item.month || '—'}</td>
                    <td className="px-6 py-4 text-sm font-bold text-right text-slate-900">৳ {item.amount.toLocaleString('bn-BD')}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeExpense(item.id)}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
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

export default SchoolModule;
