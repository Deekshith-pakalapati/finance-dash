import { useState, useMemo } from 'react';
import { useStore } from '../../../store/useStore';
import { Card } from '../../UI/Card';
import { Target, TrendingDown } from 'lucide-react';
import { Button } from '../../UI/Button';

export function BudgetTab() {
  const { globalBudget, setGlobalBudget, transactions } = useStore();
  const [editBudget, setEditBudget] = useState(globalBudget.toString());

  const totalExpense = useMemo(() => 
    transactions.filter(t => t.type === 'Expense').reduce((acc, t) => acc + t.amount, 0)
  , [transactions]);

  const progress = Math.min((totalExpense / globalBudget) * 100, 100);
  const isOverBudget = totalExpense > globalBudget;

  const handleApply = () => {
    const val = Number(editBudget);
    if (!isNaN(val) && val > 0) {
      setGlobalBudget(val);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Cash Flow & Budgets</h2>
        <p className="text-slate-500 dark:text-slate-400">Track structural spending limits and configure organizational thresholds.</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-6">
             <Target className="text-brand-500" />
             <h3 className="text-lg font-semibold">Global Spending Limit</h3>
          </div>
          <div className="flex items-end gap-4">
             <div className="space-y-1 flex-1">
               <label className="text-sm font-medium text-slate-500 dark:text-slate-400">Current Monthly Threshold</label>
               <div className="relative">
                 <span className="absolute left-0 bottom-1.5 text-2xl font-bold text-slate-400">$</span>
                 <input 
                   type="number"
                   className="w-full pl-6 text-2xl font-bold bg-transparent border-b-2 border-slate-200 dark:border-slate-700 outline-none focus:border-brand-500 dark:focus:border-brand-500 transition-colors py-1 text-slate-900 dark:text-white"
                   value={editBudget}
                   onChange={(e) => setEditBudget(e.target.value)}
                 />
               </div>
             </div>
             <Button onClick={handleApply}>Apply Logic</Button>
          </div>
          <p className="text-xs text-slate-400 mt-4">
            Changes to the global threshold will reflect instantly across all Viewer dashboards.
          </p>
        </Card>

        <Card>
          <div className="flex justify-between items-center mb-6">
             <div className="flex items-center gap-3">
               <TrendingDown className="text-rose-500" />
               <h3 className="text-lg font-semibold">Current Burn Rate</h3>
             </div>
             <span className={`text-sm font-bold px-2.5 py-1 rounded-md ${isOverBudget ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400'}`}>
               {progress.toFixed(1)}% Used
             </span>
          </div>
          <div className="relative pt-2">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-2xl font-bold inline-block text-slate-900 dark:text-white">
                  ${totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div className="text-right">
                <span className="text-sm font-medium inline-block text-slate-500">
                  / ${globalBudget.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-4 mb-4 text-xs flex rounded-full bg-slate-100 dark:bg-slate-800 shadow-inner">
              <div style={{ width: `${progress}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500 ease-out ${isOverBudget ? 'bg-rose-500' : 'bg-brand-500'}`}></div>
            </div>
            {isOverBudget && (
              <p className="text-xs font-medium text-rose-500 animate-pulse">Critical: Organization is currently operating above strict cash flow limits!</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
