
/// <reference types="react" />
import React, { useState } from 'react';
import { Search, Filter, AlertTriangle, CheckCircle, Clock, MoreVertical, Plus } from 'lucide-react';
import { Expense } from '../types';

interface FinancialsProps {
  expenses: Expense[];
}

// Fix: Added triple-slash reference to ensure JSX IntrinsicElements like table, tr, td, button are recognized
const Financials: React.FC<FinancialsProps> = ({ expenses }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.vendor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search vendor or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl font-medium text-slate-600 hover:bg-slate-50">
            <Filter size={18} />
            Filter
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shadow-lg shadow-orange-500/20">
            <Plus size={18} />
            Add Expense
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Item / Vendor</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExpenses.map((expense) => (
                <tr key={expense.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-slate-600">{expense.date}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{expense.description}</p>
                      <p className="text-xs text-slate-400">{expense.vendor}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-1 rounded-md bg-slate-100 text-[10px] font-bold text-slate-500 uppercase">
                      {expense.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-bold text-slate-900">${expense.amount.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={expense.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 p-1">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Highlight */}
      <div className="bg-orange-50 border border-orange-100 rounded-2xl p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="bg-orange-100 p-4 rounded-full text-orange-600">
          <AlertTriangle size={32} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h4 className="font-bold text-orange-900">AI Audit Alert: 1 Expense Flagged</h4>
          <p className="text-orange-700 text-sm mt-1">Our AI detected a potential duplicate rental entry for project Skyline Heights Villa. Please review before proceeding with payment.</p>
        </div>
        <button className="px-6 py-2 bg-orange-500 text-white rounded-xl font-bold hover:bg-orange-600 shrink-0">
          Review Item
        </button>
      </div>
    </div>
  );
};

const StatusBadge: React.FC<{ status: Expense['status'] }> = ({ status }) => {
  switch (status) {
    case 'Approved':
      return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold"><CheckCircle size={14} /> Approved</span>;
    case 'Pending':
      return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold"><Clock size={14} /> Pending</span>;
    case 'Flagged':
      return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs font-bold"><AlertTriangle size={14} /> Flagged</span>;
    default:
      return <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-bold">{status}</span>;
  }
};

export default Financials;
