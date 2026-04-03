import { useStore } from '../../../store/useStore';
import { Card } from '../../UI/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { FileText, Download, TrendingUp, Cpu } from 'lucide-react';
import { Button } from '../../UI/Button';

export function ReportsTab() {
  const { transactions, isDarkMode } = useStore();

  const currentBalance = transactions.reduce((acc, t) => t.type === 'Income' ? acc + t.amount : acc - t.amount, 0);
  
  const forecastData = Array.from({ length: 6 }).map((_, i) => {
    const month = new Date();
    month.setMonth(month.getMonth() + i);
    const projected = currentBalance * Math.pow(1.05 + (Math.random() * 0.05), i + 1);
    return {
      name: month.toLocaleString('default', { month: 'short' }),
      forecast: projected
    };
  });

  return (
    <div className="space-y-6 animate-in fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Reporting & Forecasting</h2>
          <p className="text-slate-500 dark:text-slate-400">AI-driven predictive analytics based on historical burn rates.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Download size={16} />
          Export Global CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="flex items-center gap-4 border-t-4 border-t-blue-500">
          <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Automated Reports</p>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white">1,204</h4>
          </div>
        </Card>
        
        <Card className="flex items-center gap-4 border-t-4 border-t-purple-500">
          <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-600 dark:text-purple-400">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">YoY Projected Growth</p>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white">+18.5%</h4>
          </div>
        </Card>

        <Card className="flex items-center gap-4 border-t-4 border-t-amber-500">
          <div className="h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Cpu size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">AI Confidence Core</p>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white">94.2%</h4>
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold mb-6 text-slate-900 dark:text-white">6-Month Capital Liquidity Forecast</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={forecastData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? '#334155' : '#e2e8f0'} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(val) => `$${(val/1000).toFixed(0)}k`} tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b' }} />
              <RechartsTooltip 
                contentStyle={{ borderRadius: '0.75rem', background: isDarkMode ? '#1e293b' : '#fff', border: isDarkMode ? '1px solid #334155' : '1px solid #e2e8f0' }} 
                itemStyle={{ color: '#8b5cf6', fontWeight: 600 }}
                formatter={(value: any) => [`$${value.toFixed(2)}`, 'Projected']}
              />
              <Area type="monotone" dataKey="forecast" stroke="#8b5cf6" strokeWidth={3} fill="url(#colorForecast)" strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
