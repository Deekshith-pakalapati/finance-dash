import { Routes, Route, Navigate } from 'react-router-dom';
import { SignedIn, SignedOut, SignIn, useUser } from '@clerk/clerk-react';
import { useEffect } from 'react';
import { useStore } from './store/useStore';
import { Layout } from './components/Layout/Layout';
import { Dashboard } from './components/Dashboard/index';
import { AdminDashboard } from './components/Admin/AdminDashboard';
import { Wallet } from 'lucide-react';

// Syncs Clerk user into our Zustand store for use in the app
function UserSync() {
  const { user: clerkUser, isLoaded } = useUser();
  const login = useStore(state => state.login);
  const logout = useStore(state => state.logout);

  useEffect(() => {
    if (!isLoaded) return;
    if (clerkUser) {
      login({
        name: clerkUser.fullName || clerkUser.firstName || 'User',
        email: clerkUser.primaryEmailAddress?.emailAddress || '',
        avatar: clerkUser.imageUrl || '',
      });
    } else {
      logout();
    }
  }, [clerkUser, isLoaded, login, logout]);

  return null;
}

function App() {
  return (
    <>
      <UserSync />

      <SignedOut>
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-[440px] space-y-8">
            <div className="text-center">
              <div className="mx-auto h-20 w-20 bg-blue-600 rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-blue-500/30 transform hover:scale-105 transition-transform duration-300">
                <Wallet size={40} className="text-white" />
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">FinanceDash</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">Secure Enterprise Wealth Management</p>
            </div>
            
            <div className="flex justify-center">
              <SignIn
                appearance={{
                  elements: {
                    rootBox: 'w-full mx-auto flex justify-center',
                    card: 'shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100 dark:border-slate-800 rounded-3xl mx-auto',
                    headerTitle: 'hidden',
                    headerSubtitle: 'hidden',
                    socialButtonsBlockButton: 'rounded-xl h-12 font-medium',
                    formButtonPrimary: 'rounded-xl h-12 bg-blue-600 hover:bg-blue-700 transition-all font-bold',
                    formFieldInput: 'rounded-xl h-11 border-slate-200 focus:ring-blue-500',
                  }
                }}
                redirectUrl="/"
              />
            </div>
          </div>
        </div>
      </SignedOut>

      <SignedIn>
        <Routes>
          <Route path="/" element={<Layout><Dashboard /></Layout>} />
          <Route path="/admin" element={<Layout><AdminDashboard /></Layout>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </SignedIn>
    </>
  );
}

export default App;

