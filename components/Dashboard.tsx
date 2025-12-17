
/// <reference types="react" />
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react';
import { Project, Expense } from '../types';

interface DashboardProps {
  projects: Project[];
  expenses: Expense[];
}

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#6366f1', '#a855f7'];

// Fix: Added triple-slash reference to ensure JSX IntrinsicElements like div, h3, span are recognized
const Dashboard: React.FC<DashboardProps> = ({ projects, expenses }) => {
  const totalBudget = projects.reduce((sum, p) => sum + p.budget, 0);
  const totalSpent = projects.reduce((sum, p) => sum + p.spent, 0);
  const pendingApprovals = expenses.filter(e => e.status === 'Pending').length;
  const flaggedItems = expenses.filter(e => e.status === 'Flagged').length;

  const chartData = projects.map(p => ({
    name: p.name.split(' ')[0],
    budget: p.budget / 1000,
    spent: p.spent / 1000,
  }));

  const expenseByCategory = [
    { name: 'Materials', value: expenses.filter(e => e.category === 'Materials').reduce((s, e) => s + e.amount, 0) },
    { name: 'Labor', value: expenses.filter(e => e.category === 'Labor').reduce((s, e) => s + e.amount, 0) },
    { name: 'Equipment', value: expenses.filter(e => e.category === 'Equipment').reduce((s, e) => s + e.amount, 0) },
    { name: 'Other', value: expenses.filter(e => e.category === 'Misc' || e.category === 'Permits').reduce((s, e) => s + e.amount, 0) },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Portfolio Value" 
          value={`$${(totalBudget / 1000000).toFixed(1)}M`} 
          subtitle="Total Contract Sum" 
          icon={<TrendingUp className="text-orange-500" />}
        />
        <StatCard 
          title="Current Burn" 
          value={`$${(totalSpent / 1000000).toFixed(1)}M`} 
          subtitle={`${((totalSpent / totalBudget) * 100).toFixed(0)}% Utilized`} 
          icon={<Clock className="text-blue-500" />}
        />
        <StatCard 
          title="Pending Approvals" 
          value={pendingApprovals.toString()} 
          subtitle="Requires Client Action" 
          icon={<CheckCircle2 className="text-emerald-500" />}
        />
        <StatCard 
          title="AI Flags" 
          value={flaggedItems.toString()} 
          subtitle="Anomalies Detected" 
          icon={<AlertCircle className="text-red-500" />}
          danger
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Main Spending Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-800 font-bold mb-6">Budget vs. Actuals (k USD)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="budget" fill="#cbd5e1" radius={[4, 4, 0, 0]} name="Budget" />
                <Bar dataKey="spent" fill="#f97316" radius={[4, 4, 0, 0]} name="Spent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Pie */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-slate-800 font-bold mb-6">Spend by Category</h3>
          <div className="h-80 flex flex-col items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-4 mt-4 justify-center">
              {expenseByCategory.map((item, i) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                  <span className="text-xs font-medium text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Active Projects List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-slate-800 font-bold">Active Projects</h3>
          <button className="text-orange-600 text-sm font-semibold hover:underline">View All</button>
        </div>
        <div className="divide-y divide-slate-100">
          {projects.map(p => (
            <div key={p.id} className="p-6 flex items-center gap-4 hover:bg-slate-50 transition-colors">
              <img src={p.thumbnail} alt={p.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
              <div className="flex-1">
                <h4 className="font-semibold text-slate-900">{p.name}</h4>
                <p className="text-sm text-slate-500">{p.client}</p>
              </div>
              <div className="hidden md:block w-48 px-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Progress</span>
                  <span className="font-medium text-slate-700">{p.progress}%</span>
                </div>
                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-orange-500 h-full" style={{width: `${p.progress}%`}}></div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">${(p.spent / 1000).toFixed(0)}k</p>
                <p className="text-xs text-slate-400">Total Spent</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<{
  title: string; 
  value: string; 
  subtitle: string; 
  icon: React.ReactNode; 
  danger?: boolean
}> = ({ title, value, subtitle, icon, danger }) => (
  <div className={`bg-white p-6 rounded-2xl border shadow-sm ${danger ? 'border-red-100' : 'border-slate-200'}`}>
    <div className="flex justify-between items-start mb-4">
      <div className={`p-2.5 rounded-xl ${danger ? 'bg-red-50' : 'bg-slate-50'}`}>
        {icon}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <div className="flex items-baseline gap-2 mt-1">
      <span className="text-2xl font-bold text-slate-900 tracking-tight">{value}</span>
    </div>
    <p className={`text-xs mt-1 ${danger ? 'text-red-500 font-medium' : 'text-slate-400'}`}>{subtitle}</p>
  </div>
);

export default Dashboard;
