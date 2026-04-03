import { Moon, Sun, Shield, User, LayoutDashboard } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Button } from '../UI/Button';
import { UserButton, useUser } from '@clerk/clerk-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const { isDarkMode, toggleDarkMode, role, setRole } = useStore();
  const { isSignedIn } = useUser();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-30 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-xl leading-none">
              F
            </div>
            <span className="font-semibold text-xl tracking-tight hidden sm:block text-slate-900 dark:text-white">FinanceDash</span>
          </Link>

          {isSignedIn && (
            <div className="flex items-center gap-3">
              {/* Role switcher */}
              <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                <button
                  onClick={() => setRole('Admin')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${role === 'Admin' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                >
                  <Shield size={16} />
                  <span>Admin</span>
                </button>
                <button
                  onClick={() => setRole('Viewer')}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${role === 'Viewer' ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                >
                  <User size={16} />
                  <span>Viewer</span>
                </button>
              </div>

              {/* Admin board link */}
              {role === 'Admin' && (
                <div className="flex ml-2 border-l border-slate-200 dark:border-slate-700 pl-4 items-center">
                  <Link
                    to="/admin"
                    className={`text-sm font-medium transition-colors flex items-center gap-2 ${location.pathname === '/admin' ? 'text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
                  >
                    <LayoutDashboard size={16} />
                    <span className="hidden xs:inline">Admin Board</span>
                  </Link>
                </div>
              )}

              <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block" />

              {/* Dark mode toggle */}
              <Button variant="ghost" size="icon" onClick={toggleDarkMode} className="rounded-full flex-shrink-0">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </Button>

              {/* Clerk UserButton — shows real Google profile photo + built-in dropdown */}
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: 'h-9 w-9 ring-2 ring-white dark:ring-slate-900 shadow-sm',
                    userButtonPopoverCard: 'shadow-xl border border-slate-100 dark:border-slate-700 rounded-xl',
                    userButtonPopoverActionButton: 'text-sm font-medium',
                  }
                }}
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
