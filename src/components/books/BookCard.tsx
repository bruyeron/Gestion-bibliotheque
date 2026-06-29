import { Eye, Edit2, Trash2, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { clsx } from "clsx";
import type { Book } from "../../types";

interface BookCardProps {
  book: Book;
  /** Client view: show "Réserver" button */
  onReserve?: () => void;
  /** Admin view: show edit / delete buttons */
  admin?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function BookCard({ book, onReserve, admin, onEdit, onDelete }: BookCardProps) {
  const navigate = useNavigate();

  const detailPath = admin ? `/admin/books/${book.id}` : `/books/${book.id}`;

  return (
    <article className="bg-card rounded-xl border border-border overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-250">
      {/* Cover */}
      <div className="relative h-52 bg-muted overflow-hidden">
        <img
          src={book.book_image}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <span className={clsx(
          "absolute top-3 right-3 text-xs font-mono font-semibold px-2.5 py-1 rounded-full",
          book.available ? "bg-emerald-500 text-white" : "bg-slate-700/90 text-white/80",
        )}>
          {book.available ? "Disponible" : "Indisponible"}
        </span>

        <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
          <Star size={12} className="fill-amber-400 text-amber-400" />
          <span className="text-white text-xs font-mono font-medium">{book.rating}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-[10px] font-mono text-accent uppercase tracking-widest mb-1.5">
          {book.category}
        </p>
        <h3
          className="font-bold text-foreground leading-snug line-clamp-1 mb-0.5 text-[15px]"
          style={{ fontFamily: "DM Serif Display, serif" }}
        >
          {book.title}
        </h3>
        <p className="text-sm text-muted-foreground mb-2.5">
          {book.author} · {book.publication_year}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
          {book.description}
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => navigate(detailPath)}
            className="flex-1 flex items-center justify-center gap-1.5 h-9 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Eye size={13} /> Détails
          </button>

          {admin ? (
            <>
              <button
                onClick={onEdit}
                title="Modifier"
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-border hover:bg-muted transition-colors"
              >
                <Edit2 size={13} />
              </button>
              <button
                onClick={onDelete}
                title="Supprimer"
                className="w-9 h-9 flex items-center justify-center rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={13} />
              </button>
            </>
          ) : (
            <button
              onClick={onReserve}
              disabled={!book.available}
              className={clsx(
                "flex-1 h-9 rounded-lg text-xs font-semibold transition-colors",
                book.available
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "bg-muted text-muted-foreground cursor-not-allowed",
              )}
            >
              {book.available ? "Réserver" : "Indisponible"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
