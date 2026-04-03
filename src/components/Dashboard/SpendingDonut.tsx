import { useMemo } from 'react';
import { Card } from '../UI/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useStore } from '../../store/useStore';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f43f5e', '#f97316', '#eab308', '#22c55e'];

export function SpendingDonut() {
  const transactions = useStore(state => state.transactions);
  const { isDarkMode } = useStore();

  const data = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'Expense');
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  return (
    <Card className="col-span-1 flex flex-col gap-6">
      <div>
        <h3 className="text-xl font-semibold">Spending Breakdown</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Expenses by category</p>
      </div>
      <div className="h-[300px] w-full flex items-center justify-center">
        {data.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={75}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity outline-none" />
                ))}
              </Pie>
              <Tooltip 
                 contentStyle={{ 
                  backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
                  borderColor: isDarkMode ? '#334155' : '#e2e8f0',
                  borderRadius: '0.5rem',
                  color: isDarkMode ? '#f8fafc' : '#0f172a'
                }}
                formatter={(value: any) => [`$${value.toFixed(2)}`, 'Amount']}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '13px' }} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-slate-400">No expenses yet.</div>
        )}
      </div>
    </Card>
  );
}
