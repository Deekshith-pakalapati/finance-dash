import { SummaryCards } from './SummaryCards';
import { BalanceChart } from './BalanceChart';
import { SpendingDonut } from './SpendingDonut';
import { TransactionTable } from '../Transactions/TransactionTable';
import { InsightsCard } from '../Insights/InsightsCard';
import { useStore } from '../../store/useStore';

export function Dashboard() {
  const { showInsights, showDonut } = useStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Here's what's happening with your finances today.
        </p>
      </div>
      <SummaryCards />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        <div className={showDonut ? "lg:col-span-2" : "lg:col-span-3"}>
          <BalanceChart />
        </div>
        {showDonut && <SpendingDonut />}
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 align-top">
        <div className={showInsights ? "xl:col-span-2" : "xl:col-span-3"}>
          <TransactionTable />
        </div>
        {showInsights && (
          <div className="xl:col-span-1">
            <InsightsCard />
          </div>
        )}
      </div>
    </div>
  );
}
