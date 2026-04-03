import { useMemo } from 'react';
import { Card } from '../UI/Card';
import { useStore } from '../../store/useStore';
import { Lightbulb, TrendingDown, TrendingUp } from 'lucide-react';

export function InsightsCard() {
  const transactions = useStore(state => state.transactions);

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'Expense');
    
    const grouped = expenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);
    
    let highestCat = '';
    let highestVal = 0;
    
    for (const [cat, val] of Object.entries(grouped)) {
      if (val > highestVal) {
        highestVal = val;
        highestCat = cat;
      }
    }

    const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);

    return [
      {
        icon: <TrendingDown className="text-emerald-500" size={20} />,
        title: "You spent 15% less this month",
        description: "Great job keeping your expenses down compared to last month. Keep up the good work!"
      },
      {
        icon: <Lightbulb className="text-amber-500" size={20} />,
        title: `Highest spend: ${highestCat}`,
        description: `You've spent $${highestVal.toLocaleString()} on ${highestCat}, making up ${Math.round((highestVal / (totalExpense || 1)) * 100)}% of your expenses.`
      },
      {
        icon: <TrendingUp className="text-brand-500" size={20} />,
        title: "Income is consistent",
        description: "Your income sources are stable and arriving on time as expected."
      }
    ];

  }, [transactions]);

  return (
    <Card className="flex flex-col gap-6">
      <div>
        <h3 className="text-xl font-semibold flex items-center gap-2">
           <Lightbulb className="text-amber-500" size={20} />
           Smart Insights
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">AI-driven observations on your finances.</p>
      </div>

      <div className="flex flex-col gap-4">
        {insights.map((insight, i) => (
          <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
            <div className="h-10 w-10 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center flex-shrink-0">
              {insight.icon}
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">{insight.title}</h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {insight.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
