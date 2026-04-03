import { useState, useMemo } from 'react';
import { Card } from '../UI/Card';
import { useStore } from '../../store/useStore';
import { Search, ArrowUpDown, Plus } from 'lucide-react';
import { Button } from '../UI/Button';
import { format } from 'date-fns';
import { CATEGORIES } from '../../data/mockData';
import { TransactionModal } from './TransactionModal';

export function TransactionTable() {
  const { transactions, role, searchQuery, setSearchQuery, categoryFilter, setCategoryFilter, typeFilter, setTypeFilter, deleteTransaction } = useStore();
  
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => t.category.toLowerCase().includes(searchQuery.toLowerCase()) || t.amount.toString().includes(searchQuery))
      .filter(t => categoryFilter === 'All' ? true : t.category === categoryFilter)
      .filter(t => typeFilter === 'All' ? true : t.type === typeFilter)
      .sort((a, b) => {
        if (sortOrder === 'asc') return new Date(a.date).getTime() - new Date(b.date).getTime();
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
  }, [transactions, searchQuery, categoryFilter, typeFilter, sortOrder]);

  const allCategories = ['All', ...CATEGORIES.Income, ...CATEGORIES.Expense];

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-semibold">Recent Transactions</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">View and filter your history.</p>
        </div>
        {role === 'Admin' && (
          <Button className="flex items-center gap-2" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} />
            <span>Add Transaction</span>
          </Button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by category or amount..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 transition-shadow outline-none"
          />
        </div>
        
        <div className="flex gap-2">
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 outline-none"
          >
            <option value="All">All Types</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
          
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 outline-none max-w-[140px] truncate"
          >
            {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <Button variant="outline" onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')} className="px-3">
             <ArrowUpDown size={16} />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm">
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium">Type</th>
              <th className="pb-3 font-medium text-right">Amount</th>
              {role === 'Admin' && <th className="pb-3 font-medium text-right w-24">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map((t) => (
                <tr key={t.id} className="border-b border-slate-100 dark:border-slate-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="py-4 text-sm whitespace-nowrap">{format(new Date(t.date), 'MMM dd, yyyy')}</td>
                  <td className="py-4 font-medium">{t.category}</td>
                  <td className="py-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      t.type === 'Income' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'
                    }`}>
                      {t.type}
                    </span>
                  </td>
                  <td className={`py-4 text-right font-medium ${t.type === 'Income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {t.type === 'Income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>
                  {role === 'Admin' && (
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-rose-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 dark:hover:text-rose-400" onClick={() => deleteTransaction(t.id)}>
                        Delete
                      </Button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
                <tr>
                    <td colSpan={role === 'Admin' ? 5 : 4} className="py-8 text-center text-slate-500 dark:text-slate-400">
                        No transactions found
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
      
      <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </Card>
  );
}
