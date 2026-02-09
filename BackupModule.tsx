
import React, { useRef } from 'react';
import { Download, Upload, AlertCircle } from 'lucide-react';
import { IncomeItem, ExpenseItem, LoanItem, SchoolExpense } from '../types';

interface BackupModuleProps {
  income: IncomeItem[];
  expenses: ExpenseItem[];
  loans: LoanItem[];
  school: SchoolExpense[];
  onImport: (data: any) => void;
}

const BackupModule: React.FC<BackupModuleProps> = ({ income, expenses, loans, school, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const data = {
      income,
      expenses,
      loans,
      school,
      exportedAt: new Date().toISOString(),
      app: 'BaktigotoHisab'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ব্যক্তিগত_হিসাব_ব্যাকআপ_${new Date().toLocaleDateString('bn-BD').replace(/\//g, '-')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.app !== 'BaktigotoHisab') {
          alert('দুঃখিত, এটি এই অ্যাপের ভ্যালিড ফাইল নয়।');
          return;
        }
        if (confirm('আপনি কি নিশ্চিত? এটি আপনার বর্তমান সব তথ্য মুছে ফেলে ব্যাকআপ ফাইলের তথ্য দিয়ে রিপ্লেস করবে।')) {
          onImport(json);
          alert('ডেটা সফলভাবে রিস্টোর হয়েছে।');
        }
      } catch (err) {
        alert('ফাইলটি পড়তে সমস্যা হচ্ছে। অনুগ্রহ করে সঠিক JSON ফাইল সিলেক্ট করুন।');
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Download size={40} />
        </div>
        <h3 className="text-2xl font-bold">ব্যাকআপ ডাউনলোড করুন</h3>
        <p className="text-slate-500">
          আপনার সব হিসাবের তথ্য (আয়, ব্যয়, ঋণ এবং স্কুলের খরচ) একটি ফাইলে ডাউনলোড করে নিরাপদে রাখুন। পরে যেকোনো সময় এটি আবার রিস্টোর করতে পারবেন।
        </p>
        <button 
          onClick={handleExport}
          className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-md flex items-center justify-center gap-2 mx-auto"
        >
          <Download size={20} /> ব্যাকআপ ফাইল ডাউনলোড করুন
        </button>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center space-y-6">
        <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Upload size={40} />
        </div>
        <h3 className="text-2xl font-bold">তথ্য রিস্টোর করুন</h3>
        <p className="text-slate-500">
          পূর্বে ডাউনলোড করা ব্যাকআপ ফাইলটি সিলেক্ট করে আপনার হিসাব ফিরিয়ে আনুন।
        </p>
        <div className="flex flex-col items-center gap-4">
          <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleImport}
            accept=".json"
            className="hidden" 
          />
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2 mx-auto"
          >
            <Upload size={20} /> ফাইল আপলোড করুন
          </button>
          
          <div className="flex items-center gap-2 text-rose-500 bg-rose-50 px-4 py-2 rounded-lg border border-rose-100 text-sm font-medium">
            <AlertCircle size={16} />
            সতর্কতা: রিস্টোর করলে বর্তমান সব তথ্য মুছে যাবে।
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackupModule;
