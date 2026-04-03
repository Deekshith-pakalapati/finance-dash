import { useStore } from '../../store/useStore';
import { Card } from '../UI/Card';
import { ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';

export function SummaryCards() {
  const transactions = useStore((state) => state.transactions);

  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'Expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = 12500 + totalIncome - totalExpense; // Added base balance for visual effect

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="flex flex-col gap-4 relative overflow-hidden group border-brand-100 dark:border-brand-900 ring-1 ring-brand-500/10 shadow-brand-500/5">
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity transform group-hover:scale-110">
          <Wallet size={80} className="text-brand-600 dark:text-brand-400" />
        </div>
        <p className="text-brand-600 dark:text-brand-400 font-semibold z-10 flex items-center gap-2">
          Total Balance
        </p>
        <h3 className="text-4xl font-bold z-10 tracking-tight">${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
      </Card>

      <Card className="flex flex-col gap-4 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
          <ArrowUpRight size={80} className="text-emerald-500" />
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium z-10">Total Income</p>
        <h3 className="text-4xl font-bold text-emerald-600 dark:text-emerald-400 z-10 tracking-tight">
          +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </h3>
      </Card>

      <Card className="flex flex-col gap-4 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
          <ArrowDownRight size={80} className="text-rose-500" />
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium z-10">Total Expenses</p>
        <h3 className="text-4xl font-bold text-rose-600 dark:text-rose-400 z-10 tracking-tight">
          -${totalExpense.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </h3>
      </Card>
    </div>
  );
}
