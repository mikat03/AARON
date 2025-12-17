
/// <reference types="react" />
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Financials from './components/Financials';
import AIAssistant from './components/AIAssistant';
import { MOCK_PROJECTS, MOCK_EXPENSES } from './constants';

// Fix: Added triple-slash reference to ensure JSX IntrinsicElements like div, img, h3, span, p, button are recognized
const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard projects={MOCK_PROJECTS} expenses={MOCK_EXPENSES} />;
      case 'projects':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_PROJECTS.map(p => (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img src={p.thumbnail} alt={p.name} className="h-48 w-full object-cover" />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-slate-900 text-lg leading-tight">{p.name}</h3>
                    <span className="px-2 py-1 rounded bg-orange-100 text-orange-600 text-[10px] font-bold uppercase">{p.status}</span>
                  </div>
                  <p className="text-slate-500 text-sm mb-4">{p.client}</p>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-slate-400">Budget Spent</span>
                        <span className="font-semibold text-slate-800">${(p.spent/1000).toFixed(0)}k / ${(p.budget/1000).toFixed(0)}k</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-orange-500 h-full transition-all duration-1000" style={{width: `${(p.spent/p.budget)*100}%`}}></div>
                      </div>
                    </div>
                  </div>
                  <button className="mt-6 w-full py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
                    Manage Project
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      case 'expenses':
        return <Financials expenses={MOCK_EXPENSES} />;
      case 'logs':
        return (
          <div className="flex items-center justify-center h-96 text-slate-400">
            <div className="text-center">
              <p className="text-lg font-medium">Site Logs Module</p>
              <p className="text-sm">Real-time daily reports and photos will appear here.</p>
            </div>
          </div>
        );
      case 'docs':
        return (
          <div className="flex items-center justify-center h-96 text-slate-400">
            <div className="text-center">
              <p className="text-lg font-medium">Document Center</p>
              <p className="text-sm">Invoices, Contracts, and Blueprints storage.</p>
            </div>
          </div>
        );
      case 'ai':
        return <AIAssistant context={{ projects: MOCK_PROJECTS, expenses: MOCK_EXPENSES }} />;
      default:
        return <Dashboard projects={MOCK_PROJECTS} expenses={MOCK_EXPENSES} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
