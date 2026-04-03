import { create } from 'zustand';
import { type Transaction, MOCK_TRANSACTIONS } from '../data/mockData';

type Role = 'Admin' | 'Viewer';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
}

export interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  lastActive: string;
  status: 'Active' | 'Suspended';
}

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  details: string;
}

const MOCK_SYSTEM_USERS: SystemUser[] = [
  { id: '1', name: 'Alex Johnson', email: 'alex.j@example.com', role: 'Admin', lastActive: new Date().toISOString(), status: 'Active' },
  { id: '2', name: 'Sarah Miller', email: 'smiller@example.com', role: 'Viewer', lastActive: new Date(Date.now() - 86400000).toISOString(), status: 'Active' },
  { id: '3', name: 'David Chen', email: 'dchen@example.com', role: 'Viewer', lastActive: new Date(Date.now() - 172800000).toISOString(), status: 'Suspended' },
];

const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: '100', timestamp: new Date(Date.now() - 3600000).toISOString(), action: 'SYSTEM_LOGIN', user: 'Alex Johnson', details: 'Successful login from IP 192.168.1.42' },
  { id: '101', timestamp: new Date(Date.now() - 7200000).toISOString(), action: 'UPDATE_SETTINGS', user: 'Alex Johnson', details: 'Changed global API limits' },
  { id: '102', timestamp: new Date(Date.now() - 86400000).toISOString(), action: 'FAILED_LOGIN', user: 'Unknown', details: 'Failed login attempt from IP 10.0.0.5' },
];

interface AppState {
  transactions: Transaction[];
  role: Role;
  searchQuery: string;
  categoryFilter: string;
  typeFilter: string;
  isDarkMode: boolean;
  user: UserProfile | null;
  systemUsers: SystemUser[];
  auditLogs: AuditLog[];
  globalBudget: number;
  showInsights: boolean;
  showDonut: boolean;
  
  // Actions
  setRole: (role: Role) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setTypeFilter: (type: string) => void;
  toggleDarkMode: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  login: (user: UserProfile) => void;
  logout: () => void;
  setSystemUsers: (users: SystemUser[]) => void;
  updateSystemUserRole: (id: string, role: Role) => void;
  updateSystemUserStatus: (id: string, status: 'Active' | 'Suspended') => void;
  addAuditLog: (log: Omit<AuditLog, 'id'>) => void;
  setGlobalBudget: (budget: number) => void;
  setShowInsights: (show: boolean) => void;
  setShowDonut: (show: boolean) => void;
}

export const useStore = create<AppState>((set) => ({
  transactions: MOCK_TRANSACTIONS,
  role: 'Admin',
  searchQuery: '',
  categoryFilter: 'All',
  typeFilter: 'All',
  isDarkMode: document.documentElement.classList.contains('dark'),
  user: null,
  systemUsers: MOCK_SYSTEM_USERS,
  auditLogs: MOCK_AUDIT_LOGS,
  globalBudget: 8000,
  showInsights: true,
  showDonut: true,

  setRole: (role) => set({ role }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  setTypeFilter: (type) => set({ typeFilter: type }),
  toggleDarkMode: () => set((state) => {
    const newDarkMode = !state.isDarkMode;
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { isDarkMode: newDarkMode };
  }),
  addTransaction: (transaction) => set((state) => ({
    transactions: [
      { ...transaction, id: Math.random().toString(36).substr(2, 9) },
      ...state.transactions,
    ],
  })),
  deleteTransaction: (id) => set((state) => ({
    transactions: state.transactions.filter(t => t.id !== id),
  })),
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  setSystemUsers: (users) => set({ systemUsers: users }),
  updateSystemUserRole: (id, role) => set((state) => ({
    systemUsers: state.systemUsers.map(u => u.id === id ? { ...u, role } : u)
  })),
  updateSystemUserStatus: (id, status) => set((state) => ({
    systemUsers: state.systemUsers.map(u => u.id === id ? { ...u, status } : u)
  })),
  addAuditLog: (log) => set((state) => ({
    auditLogs: [{ ...log, id: Math.random().toString(36).substr(2, 9) }, ...state.auditLogs]
  })),
  setGlobalBudget: (globalBudget) => set({ globalBudget }),
  setShowInsights: (showInsights) => set({ showInsights }),
  setShowDonut: (showDonut) => set({ showDonut }),
}));
