import { useStore } from '../../../store/useStore';
import { Card } from '../../UI/Card';
import { ShieldAlert, LogIn, Settings, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

export function AuditTab() {
  const { auditLogs } = useStore();

  const getIcon = (action: string) => {
    switch(action) {
      case 'SYSTEM_LOGIN': return <LogIn size={16} className="text-emerald-500" />;
      case 'UPDATE_SETTINGS': return <Settings size={16} className="text-brand-500" />;
      case 'FAILED_LOGIN': return <AlertTriangle size={16} className="text-rose-500" />;
      default: return <ShieldAlert size={16} className="text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Security & Audit Logs</h2>
        <p className="text-slate-500 dark:text-slate-400">Track system intrusions, administrative actions, and user events.</p>
      </div>

      <Card className="p-0 overflow-hidden">
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {auditLogs.map((log) => (
            <li key={log.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors flex gap-4">
              <div className="mt-1 h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0">
                {getIcon(log.action)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {log.action.replace('_', ' ')}
                  </p>
                  <p className="text-xs text-slate-400">
                    {format(new Date(log.timestamp), 'MMM d, h:mm a')}
                  </p>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{log.user}</span> &mdash; {log.details}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
