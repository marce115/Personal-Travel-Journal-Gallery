import { useAuth } from '../context/AuthContext';
import { Compass, LogOut, User } from 'lucide-react';

export default function Navbar({ onNavigate }) {
  const { user, signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
      if (onNavigate) onNavigate('home');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-glass border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate && onNavigate('home')}
      >
        <div className="bg-gradient-to-tr from-primary to-secondary p-2 rounded-xl text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-all duration-300">
          <Compass size={22} className="animate-spin-slow" />
        </div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
          WanderLoom
        </span>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-slate-300 text-sm">
              <User size={14} className="text-primary-light" />
              <span>{user.email}</span>
            </div>
            <button 
              onClick={() => onNavigate && onNavigate('dashboard')} 
              className="text-sm font-medium px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-all duration-200"
            >
              Dashboard
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-medium px-4 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all duration-200"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate && onNavigate('auth-login')}
              className="text-sm font-medium px-4 py-2 text-slate-300 hover:text-white transition-all duration-200"
            >
              Masuk
            </button>
            <button
              onClick={() => onNavigate && onNavigate('auth-register')}
              className="text-sm font-medium px-4 py-2 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-md shadow-primary/10 hover:brightness-110 transition-all duration-200"
            >
              Daftar
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
