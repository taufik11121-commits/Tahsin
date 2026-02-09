
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { IncomeItem, ExpenseItem, LoanItem, SchoolExpense } from '../types';

interface DashboardProps {
  income: IncomeItem[];
  expenses: ExpenseItem[];
  loans: LoanItem[];
  school: SchoolExpense[];
}

const Dashboard: React.FC<DashboardProps> = ({ income, expenses, loans, school }) => {
  const stats = useMemo(() => {
    const totalIncome = income.reduce((acc, curr) => acc + curr.amount, 0);
    const totalExpenses = expenses.reduce((acc, curr) => acc + curr.total, 0);
    const totalSchool = school.reduce((acc, curr) => acc + curr.amount, 0);
    
    return {
      totalIncome,
      totalExpenses: totalExpenses + totalSchool,
      balance: totalIncome - (totalExpenses + totalSchool)
    };
  }, [income, expenses, school]);

  const pieData = [
    { name: 'আয়', value: stats.totalIncome, color: '#059669' },
    { name: 'ব্যয়', value: stats.totalExpenses, color: '#dc2626' },
  ];

  const expenseBreakdown = useMemo(() => {
    const categories: Record<string, number> = {};
    expenses.forEach(e => {
      categories[e.category] = (categories[e.category] || 0) + e.total;
    });
    categories['স্কুলের খরচ'] = school.reduce((acc, curr) => acc + curr.amount, 0);
    
    return Object.entries(categories).map(([name, value]) => ({ name, value }));
  }, [expenses, school]);

  return (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <span className="text-slate-500 text-sm mb-1">মোট আয়</span>
          <span className="text-3xl font-bold text-emerald-600">৳ {stats.totalIncome.toLocaleString('bn-BD')}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <span className="text-slate-500 text-sm mb-1">মোট ব্যয়</span>
          <span className="text-3xl font-bold text-rose-600">৳ {stats.totalExpenses.toLocaleString('bn-BD')}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <span className="text-slate-500 text-sm mb-1">বর্তমান ব্যালেন্স</span>
          <span className={`text-3xl font-bold ${stats.balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
            ৳ {stats.balance.toLocaleString('bn-BD')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Summary Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-700">আয় বনাম ব্যয়</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: number) => [`৳ ${value.toLocaleString('bn-BD')}`, 'পরিমাণ']}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Bar Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-700">ব্যয় ভিত্তিক বিভাজন</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseBreakdown}>
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip 
                  formatter={(value: number) => [`৳ ${value.toLocaleString('bn-BD')}`, 'পরিমাণ']}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions List could go here, but prompt says "only display visual Graphs" for Dashboard */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-bold mb-4 text-slate-700">সারাংশ</h3>
        <p className="text-slate-600">
          আপনি এ পর্যন্ত মোট <span className="font-bold text-emerald-600">৳ {stats.totalIncome.toLocaleString('bn-BD')}</span> আয় করেছেন এবং 
          <span className="font-bold text-rose-600"> ৳ {stats.totalExpenses.toLocaleString('bn-BD')}</span> ব্যয় করেছেন।
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
