import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../supabaseClient';
import { X, Image as ImageIcon, Loader2, UploadCloud, AlertCircle } from 'lucide-react';

export default function NewJournalModal({ isOpen, onClose, onSave }) {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith('image/')) {
      setError('Hanya file gambar (JPG, PNG, WebP) yang didukung!');
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('Ukuran gambar maksimal adalah 5MB!');
      return;
    }

    setError('');
    setFile(selectedFile);
    setFilePreview(URL.createObjectURL(selectedFile));
  };

  const handleRemoveFile = () => {
    setFile(null);
    setFilePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setError('Judul dan isi jurnal wajib diisi!');
      return;
    }

    setLoading(true);
    setError('');
    setUploadProgress(0);

    let imageUrl = '';

    try {
      // 1. Upload image to Storage if exists
      if (file) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from('journal-images')
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: false,
          });

        if (uploadError) throw uploadError;

        // Get public URL
        const { data } = supabase.storage
          .from('journal-images')
          .getPublicUrl(fileName);
        
        imageUrl = data.publicUrl;
      }

      // 2. Insert record to PostgreSQL database
      const { error: dbError } = await supabase
        .from('journals')
        .insert({
          user_id: user.id,
          title,
          content,
          image_url: imageUrl,
        });

      if (dbError) throw dbError;

      // Reset & Close
      setTitle('');
      setContent('');
      handleRemoveFile();
      if (onSave) onSave();
      onClose();
    } catch (err) {
      console.error('Error saving journal:', err);
      setError(err.message || 'Gagal menyimpan jurnal.');
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={!loading ? onClose : undefined}
      ></div>

      {/* Modal Card */}
      <div className="relative bg-slate-900 border border-white/10 rounded-2xl w-full max-w-xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <header className="flex justify-between items-center px-6 py-4 border-b border-white/5">
          <h2 className="text-xl font-bold text-white">Tulis Cerita Perjalanan Baru</h2>
          <button 
            onClick={onClose} 
            disabled={loading}
            className="text-slate-400 hover:text-white p-1 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </header>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Judul Destinasi</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              placeholder="Contoh: Menikmati Sunset di Pantai Kuta"
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-sm"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Cerita Perjalanan</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={loading}
              rows={4}
              placeholder="Bagikan pengalaman menarik Anda di sini..."
              className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors text-sm resize-none"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Foto Perjalanan</label>
            
            {!filePreview ? (
              <div 
                onClick={() => fileInputRef.current.click()}
                className="group border border-dashed border-white/15 hover:border-primary/50 bg-slate-950 hover:bg-slate-950/50 rounded-xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-200"
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/*"
                  className="hidden"
                  disabled={loading}
                />
                <div className="bg-white/5 group-hover:bg-primary/10 text-slate-400 group-hover:text-primary p-3 rounded-full mb-2.5 transition-all">
                  <UploadCloud size={24} />
                </div>
                <p className="text-sm text-slate-300 font-medium">Unggah Foto Anda</p>
                <p className="text-xs text-slate-500 mt-1">Mendukung JPG, PNG, atau WebP (Maks. 5MB)</p>
              </div>
            ) : (
              <div className="relative rounded-xl overflow-hidden aspect-video border border-white/15 bg-slate-950 flex items-center justify-center">
                <img src={filePreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={handleRemoveFile}
                  disabled={loading}
                  className="absolute top-2 right-2 bg-slate-950/80 hover:bg-red-500 text-white p-1.5 rounded-lg hover:scale-105 transition-all"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Footer actions */}
          <div className="flex gap-3 justify-end pt-4 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 text-sm font-medium transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary disabled:from-indigo-600/50 disabled:to-violet-600/50 text-white text-sm font-semibold hover:brightness-110 shadow-lg shadow-primary/20 transition-all cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Menyimpan...</span>
                </>
              ) : (
                <span>Simpan Jurnal</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
