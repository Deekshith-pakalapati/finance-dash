import { useState } from 'react';
import { Card } from '../../UI/Card';
import { LayoutTemplate, Users, Power, Briefcase } from 'lucide-react';
import { Button } from '../../UI/Button';
import { useStore } from '../../../store/useStore';

export function SettingsTab() {
  const { showInsights, setShowInsights, showDonut, setShowDonut } = useStore();
  const [autoApprove, setAutoApprove] = useState(false);
  const [isProvisioning, setIsProvisioning] = useState(false);

  const simulateProvisioning = () => {
    setIsProvisioning(true);
    setTimeout(() => setIsProvisioning(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">System Settings & Configurations</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage UI layouts, onboarding pipelines, and organizational defaults.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <LayoutTemplate className="text-brand-500" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Viewer Layout Customization</h3>
          </div>
          
          <div className="space-y-6">
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Display AI Insights Module</p>
                <p className="text-sm text-slate-500">Allow viewers to see automated textual intelligence.</p>
              </div>
              <div className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${showInsights ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`} onClick={() => setShowInsights(!showInsights)}>
                 <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${showInsights ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>

            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Spending Breakdown Donut</p>
                <p className="text-sm text-slate-500">Show visual category breakdown cards.</p>
              </div>
              <div className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${showDonut ? 'bg-brand-500' : 'bg-slate-200 dark:bg-slate-700'}`} onClick={() => setShowDonut(!showDonut)}>
                 <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${showDonut ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
            
            <p className="text-xs text-brand-600 dark:text-brand-400 font-medium">Note: Layout modifications apply globally to all Viewer accounts immediately.</p>
          </div>
        </Card>

        <Card className="space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
            <Users className="text-emerald-500" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Organization Access</h3>
          </div>

          <div className="space-y-6">
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">Auto-Approve Join Requests</p>
                <p className="text-sm text-slate-500">Users with matching domains are instantly added.</p>
              </div>
              <div className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-emerald-500 focus:ring-offset-2 ${autoApprove ? 'bg-emerald-500' : 'bg-slate-200 dark:bg-slate-700'}`} onClick={() => setAutoApprove(!autoApprove)}>
                 <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${autoApprove ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
            </label>
            
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <h4 className="font-medium text-sm text-slate-900 dark:text-white mb-2">Onboarding & Offboarding workflows</h4>
              <div className="flex gap-3">
                 <Button className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white border-0" onClick={simulateProvisioning} disabled={isProvisioning}>
                   {isProvisioning ? (
                     <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                   ) : (
                     <Briefcase size={16} />
                   )}
                   Provision Workspace
                 </Button>
                 <Button variant="outline" className="flex-1 flex items-center justify-center gap-2 text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-900/30 dark:hover:bg-rose-900/20">
                   <Power size={16} />
                   Archive Organization
                 </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
