import { subDays } from 'date-fns';

export type TransactionType = 'Income' | 'Expense';

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  category: string;
  type: TransactionType;
}

const today = new Date();

export const CATEGORIES = {
  Income: ['Salary', 'Freelance', 'Investments', 'Other'],
  Expense: ['Housing', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Healthcare', 'Other']
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: subDays(today, 1).toISOString(), amount: 3500, category: 'Salary', type: 'Income' },
  { id: '2', date: subDays(today, 2).toISOString(), amount: 1200, category: 'Housing', type: 'Expense' },
  { id: '3', date: subDays(today, 3).toISOString(), amount: 150, category: 'Food', type: 'Expense' },
  { id: '4', date: subDays(today, 5).toISOString(), amount: 800, category: 'Freelance', type: 'Income' },
  { id: '5', date: subDays(today, 6).toISOString(), amount: 60, category: 'Transport', type: 'Expense' },
  { id: '6', date: subDays(today, 8).toISOString(), amount: 200, category: 'Utilities', type: 'Expense' },
  { id: '7', date: subDays(today, 10).toISOString(), amount: 450, category: 'Investments', type: 'Income' },
  { id: '8', date: subDays(today, 12).toISOString(), amount: 120, category: 'Entertainment', type: 'Expense' },
  { id: '9', date: subDays(today, 15).toISOString(), amount: 300, category: 'Healthcare', type: 'Expense' },
  { id: '10', date: subDays(today, 20).toISOString(), amount: 45, category: 'Food', type: 'Expense' },
  { id: '11', date: subDays(today, 22).toISOString(), amount: 150, category: 'Other', type: 'Expense' },
  { id: '12', date: subDays(today, 25).toISOString(), amount: 400, category: 'Freelance', type: 'Income' },
];

export const MOCK_CHART_DATA = [
  { name: 'Jan', balance: 4000, income: 6000, expense: 2000 },
  { name: 'Feb', balance: 4500, income: 5500, expense: 2500 },
  { name: 'Mar', balance: 5000, income: 5800, expense: 2300 },
  { name: 'Apr', balance: 4200, income: 4000, expense: 2800 },
  { name: 'May', balance: 6000, income: 7000, expense: 1500 },
  { name: 'Jun', balance: 6500, income: 6200, expense: 2200 },
];
