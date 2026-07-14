import { Calendar, Trash2, MapPin } from 'lucide-react';

export default function JournalCard({ journal, onDelete }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <article className="group relative flex flex-col bg-slate-900/50 rounded-2xl overflow-hidden border border-white/5 hover:border-white/10 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 transform hover:-translate-y-1">
      {/* Image Gallery Wrapper */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
        {journal.image_url ? (
          <img 
            src={journal.image_url} 
            alt={journal.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 bg-slate-900">
            <MapPin size={32} className="stroke-[1.5] mb-2 text-indigo-400" />
            <span className="text-xs">Tidak ada foto</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60"></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5">
        {/* Date & Action */}
        <div className="flex justify-between items-center text-slate-400 text-xs mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={12} className="text-indigo-400" />
            {formatDate(journal.created_at)}
          </span>

          <button 
            onClick={() => onDelete && onDelete(journal.id, journal.image_url)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
            title="Hapus Jurnal"
          >
            <Trash2 size={14} />
          </button>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-white group-hover:text-primary-light transition-colors line-clamp-1 mb-2">
          {journal.title}
        </h3>

        {/* Text */}
        <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed flex-1">
          {journal.content}
        </p>
      </div>
    </article>
  );
}
