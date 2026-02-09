
import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle, Clock } from 'lucide-react';
import { LoanItem } from '../types';

interface LoanModuleProps {
  data: LoanItem[];
  setData: React.Dispatch<React.SetStateAction<LoanItem[]>>;
}

const LoanModule: React.FC<LoanModuleProps> = ({ data, setData }) => {
  const [person, setPerson] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'দিয়েছি' | 'নিয়েছি'>('নিয়েছি');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!person || !amount) return;
    
    const newItem: LoanItem = {
      id: crypto.randomUUID(),
      person,
      amount: parseFloat(amount),
      type,
      date,
      status: 'বাকি'
    };
    
    setData([newItem, ...data]);
    setPerson('');
    setAmount('');
  };

  const removeLoan = (id: string) => {
    setData(data.filter(item => item.id !== id));
  };

  const toggleStatus = (id: string) => {
    setData(data.map(item => 
      item.id === id ? { ...item, status: item.status === 'বাকি' ? 'পরিশোধিত' : 'বাকি' } : item
    ));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4">ব্যক্তিগত ঋণের হিসাব</h3>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">নাম (ব্যক্তি/প্রতিষ্ঠান)</label>
            <input 
              type="text" 
              value={person}
              onChange={(e) => setPerson(e.target.value)}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400" 
              placeholder="নাম লিখুন"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">টাকার পরিমাণ</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none placeholder:text-slate-400 font-bold" 
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">ধরনের</label>
            <select 
              value={type}
              onChange={(e) => setType(e.target.value as 'দিয়েছি' | 'নিয়েছি')}
              className="w-full px-4 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            >
              <option value="নিয়েছি">ঋণ নিয়েছি</option>
              <option value="দিয়েছি">ঋণ দিয়েছি</option>
            </select>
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
          <button 
            type="submit"
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Plus size={20} /> এন্ট্রি করুন
          </button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">তারিখ</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">নাম</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600">ধরণ</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-right">পরিমাণ</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-center">অবস্থা</th>
                <th className="px-6 py-4 text-sm font-bold text-slate-600 text-center">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-400">কোনো তথ্য নেই</td>
                </tr>
              ) : (
                data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-600">{new Date(item.date).toLocaleDateString('bn-BD')}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-800">{item.person}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${item.type === 'দিয়েছি' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                        {item.type}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-bold text-right ${item.type === 'দিয়েছি' ? 'text-blue-600' : 'text-amber-600'}`}>
                      ৳ {item.amount.toLocaleString('bn-BD')}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => toggleStatus(item.id)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-colors ${
                          item.status === 'পরিশোধিত' 
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-600' 
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:border-emerald-300'
                        }`}
                      >
                        {item.status === 'পরিশোধিত' ? <CheckCircle size={14}/> : <Clock size={14}/>}
                        {item.status}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeLoan(item.id)}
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

export default LoanModule;
