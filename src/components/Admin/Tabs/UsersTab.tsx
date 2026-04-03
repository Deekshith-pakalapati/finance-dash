import { useStore } from '../../../store/useStore';
import { Shield, User, Ban, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

export function UsersTab() {
  const { systemUsers, updateSystemUserRole, updateSystemUserStatus } = useStore();

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Workspace Users</h2>
        <p className="text-slate-500 dark:text-slate-400">Manage directory access and administrative privileges.</p>
      </div>

      <div className="overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl relative">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 uppercase text-xs font-semibold">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Active</th>
              <th className="px-6 py-4">Privilege</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {systemUsers.map(user => (
              <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">{user.name}</div>
                      <div className="text-xs text-slate-500">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                    user.status === 'Active' 
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                  }`}>
                    {user.status === 'Active' ? <CheckCircle size={12} /> : <Ban size={12} />}
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                  {format(new Date(user.lastActive), 'MMM d, yyyy h:mm a')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    {user.role === 'Admin' ? <Shield size={14} className="text-brand-500" /> : <User size={14} />}
                    <select
                      value={user.role}
                      onChange={(e) => updateSystemUserRole(user.id, e.target.value as any)}
                      className="bg-transparent font-medium focus:outline-none focus:ring-0 w-24 cursor-pointer"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                   <button
                     onClick={() => updateSystemUserStatus(user.id, user.status === 'Active' ? 'Suspended' : 'Active')}
                     className={`text-xs font-medium px-3 py-1.5 rounded-md transition-colors ${
                       user.status === 'Active' 
                        ? 'text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10'
                        : 'text-emerald-600 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-500/10'
                     }`}
                   >
                     {user.status === 'Active' ? 'Suspend' : 'Reactivate'}
                   </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
