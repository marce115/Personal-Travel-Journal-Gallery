import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Compass, Mail, Lock, AlertCircle, Loader2 } from 'lucide-react';

export default function Auth({ initialMode = 'login', onNavigate }) {
  const { user, signIn, signUp } = useAuth();
  const [isLogin, setIsLogin] = useState(initialMode === 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // If already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      onNavigate('dashboard');
    }
  }, [user, onNavigate]);

  useEffect(() => {
    setIsLogin(initialMode === 'login');
    setError('');
    setSuccess('');
  }, [initialMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Harap isi semua kolom.');
      return;
    }
    if (password.length < 6) {
      setError('Password harus minimal 6 karakter.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (isLogin) {
        await signIn(email, password);
        // Successful login will trigger redirection via useEffect
      } else {
        await signUp(email, password);
        setSuccess('Pendaftaran berhasil! Silakan periksa kotak masuk email Anda untuk verifikasi.');
        // Clear fields
        setEmail('');
        setPassword('');
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(err.message || 'Terjadi kesalahan saat autentikasi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex items-center justify-center p-6 relative">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-glass border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-300">
        
        {/* Brand */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-gradient-to-tr from-primary to-secondary p-3 rounded-2xl text-white shadow-xl shadow-primary/20 mb-3">
            <Compass size={28} className="animate-spin-slow" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {isLogin ? 'Selamat Datang Kembali' : 'Buat Akun WanderLoom'}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {isLogin ? 'Masuk ke jurnal perjalanan Anda' : 'Mulai dokumentasikan petualangan Anda'}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm">
              <AlertCircle size={16} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl text-sm">
              <AlertCircle size={16} className="shrink-0 text-emerald-400" />
              <span>{success}</span>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Alamat Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                placeholder="nama@email.com"
                className="w-full bg-slate-950 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-sm"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Kata Sandi</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-sm"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary disabled:from-indigo-600/50 disabled:to-violet-600/50 text-white font-bold hover:brightness-110 shadow-lg shadow-primary/20 transition-all cursor-pointer mt-6"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <span>{isLogin ? 'Masuk' : 'Daftar Akun'}</span>
            )}
          </button>
        </form>

        {/* Toggle link */}
        <div className="text-center mt-6 text-sm">
          <span className="text-slate-400">
            {isLogin ? 'Belum punya akun?' : 'Sudah memiliki akun?'}
          </span>{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            disabled={loading}
            className="text-primary-light hover:text-white font-semibold transition-colors"
          >
            {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
          </button>
        </div>

      </div>
    </div>
  );
}
