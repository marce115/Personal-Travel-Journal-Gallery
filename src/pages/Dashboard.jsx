import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import JournalCard from '../components/JournalCard';
import NewJournalModal from '../components/NewJournalModal';
import { Plus, Loader2, Compass, Image as ImageIcon, Search, AlertCircle } from 'lucide-react';

export default function Dashboard({ onNavigate }) {
  const { user, loading: authLoading } = useAuth();
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState('');

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!authLoading && !user) {
      onNavigate('auth-login');
    }
  }, [user, authLoading, onNavigate]);

  useEffect(() => {
    if (user) {
      fetchJournals();
    }
  }, [user]);

  const fetchJournals = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error: dbError } = await supabase
        .from('journals')
        .select('*')
        .order('created_at', { ascending: false });

      if (dbError) throw dbError;
      setJournals(data || []);
    } catch (err) {
      console.error('Error fetching journals:', err);
      setError('Gagal memuat jurnal. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, imageUrl) => {
    if (!confirm('Apakah Anda yakin ingin menghapus jurnal ini?')) return;

    try {
      // 1. Delete image from Storage if exists
      if (imageUrl) {
        const parts = imageUrl.split('/journal-images/');
        if (parts.length > 1) {
          const filePath = parts[1];
          const { error: storageError } = await supabase.storage
            .from('journal-images')
            .remove([filePath]);
          
          if (storageError) {
            console.error('Storage deletion warning:', storageError);
          }
        }
      }

      // 2. Delete database entry
      const { error: dbError } = await supabase
        .from('journals')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      // Update state
      setJournals(journals.filter((j) => j.id !== id));
    } catch (err) {
      console.error('Error deleting journal:', err);
      alert('Gagal menghapus jurnal: ' + err.message);
    }
  };

  if (authLoading || (!user && loading)) {
    return (
      <div className="min-h-[calc(100vh-73px)] flex flex-col items-center justify-center text-slate-400">
        <Loader2 size={36} className="animate-spin text-primary mb-3" />
        <p className="text-sm">Memuat sesi Anda...</p>
      </div>
    );
  }

  // Filter journals based on search
  const filteredJournals = journals.filter((j) =>
    j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    j.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-8 py-8 relative">
      
      {/* Dashboard Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-black text-white">Galeri & Jurnal Saya</h1>
          <p className="text-slate-400 text-sm mt-1">Kelola dan lihat kembali memori indah dari petualangan Anda.</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Cari jurnal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-slate-900 border border-white/10 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:brightness-110 shadow-lg shadow-primary/10 transition-all cursor-pointer"
          >
            <Plus size={16} />
            <span>Tulis Jurnal</span>
          </button>
        </div>
      </header>

      {error && (
        <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl text-sm mb-6">
          <AlertCircle size={18} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Grid View */}
      {loading ? (
        <div className="min-h-[300px] flex flex-col items-center justify-center text-slate-500">
          <Loader2 size={32} className="animate-spin text-primary mb-3" />
          <span className="text-sm">Mengunduh daftar jurnal...</span>
        </div>
      ) : filteredJournals.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJournals.map((journal) => (
            <JournalCard 
              key={journal.id} 
              journal={journal} 
              onDelete={handleDelete}
            />
          ))}
        </section>
      ) : (
        /* Empty State */
        <div className="bg-glass border border-white/5 rounded-3xl p-12 text-center max-w-lg mx-auto mt-12">
          <div className="bg-primary/10 text-primary-light w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Compass size={32} className="stroke-[1.5]" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            {searchQuery ? 'Jurnal tidak ditemukan' : 'Mulai Lembaran Baru'}
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            {searchQuery 
              ? `Tidak ada jurnal yang cocok dengan kata kunci "${searchQuery}".` 
              : 'Anda belum menulis jurnal perjalanan. Ayo tulis cerita petualangan seru Anda sekarang juga!'}
          </p>
          {!searchQuery && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:brightness-110 shadow-lg shadow-primary/10 transition-all mx-auto cursor-pointer"
            >
              <Plus size={16} />
              <span>Tulis Cerita Pertama Anda</span>
            </button>
          )}
        </div>
      )}

      {/* Create New Post Modal */}
      <NewJournalModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={fetchJournals}
      />
    </div>
  );
}
