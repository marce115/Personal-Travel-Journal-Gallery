import { useAuth } from '../context/AuthContext';
import { Compass, Camera, Shield, FileText, ArrowRight } from 'lucide-react';

export default function Home({ onNavigate }) {
  const { user } = useAuth();

  return (
    <div className="relative min-h-[calc(100vh-73px)] flex flex-col justify-between overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 md:py-24 max-w-4xl mx-auto z-10">
        {/* Sub-badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse">
          <Compass size={12} />
          <span>Simpan Kenangan Indah Anda</span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white mb-6">
          Tulis Jurnal Perjalanan Anda di{' '}
          <span className="bg-gradient-to-r from-primary-light via-indigo-300 to-secondary bg-clip-text text-transparent">
            WanderLoom
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed mb-10">
          Platform digital premium untuk mengabadikan perjalanan, mengunggah galeri foto petualangan, 
          dan mendokumentasikan setiap momen berharga Anda dengan aman di cloud.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {user ? (
            <button
              onClick={() => onNavigate('dashboard')}
              className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Pergi ke Dashboard</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <>
              <button
                onClick={() => onNavigate('auth-register')}
                className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Mulai Sekarang</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('auth-login')}
                className="px-8 py-4 rounded-2xl border border-white/10 hover:border-white/20 bg-white/5 text-white font-bold transition-all cursor-pointer"
              >
                Sudah punya akun? Masuk
              </button>
            </>
          )}
        </div>

        {/* Feature Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-20 md:mt-28 text-left">
          {/* Card 1 */}
          <div className="bg-glass p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:shadow-xl hover:shadow-primary/5 transition-all">
            <div className="bg-primary/10 text-primary-light w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Shield size={22} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Autentikasi Supabase</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Keamanan data terjamin. Masuk dan daftar dengan mudah dan aman untuk melindungi privasi jurnal Anda.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-glass p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:shadow-xl hover:shadow-primary/5 transition-all">
            <div className="bg-secondary/10 text-secondary-light w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Camera size={22} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Penyimpanan Storage</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Unggah foto pemandangan, dokumentasi, dan kenangan indah dari destinasi liburan Anda secara instan.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-glass p-6 rounded-2xl border border-white/5 hover:border-white/10 hover:shadow-xl hover:shadow-primary/5 transition-all">
            <div className="bg-emerald-500/10 text-emerald-400 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <FileText size={22} />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Database PostgreSQL</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Semua detail petualangan disimpan rapi di database Supabase dengan skema relasional yang cepat.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-6 border-t border-white/5 text-xs text-slate-500 z-10">
        &copy; {new Date().getFullYear()} WanderLoom - Built with React, Tailwind CSS, & Supabase.
      </footer>
    </div>
  );
}
