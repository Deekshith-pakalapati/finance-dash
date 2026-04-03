import { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Loader2, Users, ShieldAlert, FileText, Target, Settings as SettingsIcon } from 'lucide-react';
import { UsersTab } from './Tabs/UsersTab';
import { AuditTab } from './Tabs/AuditTab';
import { BudgetTab } from './Tabs/BudgetTab';
import { ReportsTab } from './Tabs/ReportsTab';
import { SettingsTab } from './Tabs/SettingsTab';

const TABS = [
  { id: 'users', label: 'Access Control', icon: Users },
  { id: 'audit', label: 'Security & Audit', icon: ShieldAlert },
  { id: 'budget', label: 'Cash Flow', icon: Target },
  { id: 'reports', label: 'Forecasting', icon: FileText },
  { id: 'settings', label: 'Configurations', icon: SettingsIcon },
];

export function AdminDashboard() {
  const { role } = useStore();
  const [activeTab, setActiveTab] = useState('users');

  if (role !== 'Admin') {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center h-[60vh] animate-in fade-in">
        <Loader2 className="animate-spin text-brand-500 mb-6" size={48} />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Workspace Access Denied</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
          You must have the Admin role privilege activated to view enterprise system configurations.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-[75vh]">
      {/* Sidebar Navigation */}
      <div className="w-full lg:w-64 flex-shrink-0">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-row lg:flex-col gap-1 sticky top-20 lg:top-24 overflow-x-auto lg:overflow-x-visible no-scrollbar">
          <div className="hidden lg:block px-3 pb-3 pt-1 border-b border-slate-100 dark:border-slate-800 mb-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Enterprise Settings</h3>
          </div>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 lg:px-3 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === tab.id 
                  ? 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-400' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <tab.icon size={18} className={activeTab === tab.id ? 'opacity-100' : 'opacity-70'} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'audit' && <AuditTab />}
        {activeTab === 'budget' && <BudgetTab />}
        {activeTab === 'reports' && <ReportsTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </div>
    </div>
  );
}
