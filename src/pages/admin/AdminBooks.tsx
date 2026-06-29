import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, Eye, Edit2, Trash2 } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import BookCard from "../../components/books/BookCard";
import { useAppState } from "../../context/AppStateContext";
import type { Book } from "../../types";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

type View = "grid" | "list";

export default function AdminBooks() {
  const { books, deleteBook } = useAppState();
  const navigate = useNavigate();
  const [q, setQ]       = useState("");
  const [view, setView] = useState<View>("grid");

  const filtered = books.filter(
    (b) => b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase()),
  );

  const handleDelete = (book: Book) => {
    if (!confirm(`Supprimer "${book.title}" ?`)) return;
    deleteBook(book.id);
    toast.success(`"${book.title}" supprimé.`);
  };

  return (
    <Layout role="admin" title="Gestion des livres">
      <div className="space-y-5 max-w-6xl">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input className={clsx(inputCls, "pl-9")} placeholder="Rechercher titre, auteur…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <div className="flex border border-border rounded-lg overflow-hidden">
              {(["grid", "list"] as View[]).map((v) => (
                <button
                  key={v}
                  onClick={() => setView(v)}
                  className={clsx(
                    "px-3 py-2 text-xs font-mono transition-colors",
                    view === v ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted",
                  )}
                >
                  {v === "grid" ? "Grille" : "Liste"}
                </button>
              ))}
            </div>
            <button
              onClick={() => navigate("/admin/books/add")}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus size={14} /> Ajouter
            </button>
          </div>
        </div>

        <p className="text-xs font-mono text-muted-foreground">
          {filtered.length} livre{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Grid view */}
        {view === "grid" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((b) => (
              <BookCard
                key={b.id} book={b} admin
                onEdit={() => navigate(`/admin/books/edit/${b.id}`)}
                onDelete={() => handleDelete(b)}
              />
            ))}
          </div>
        )}

        {/* List view */}
        {view === "list" && (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Livre", "Catégorie", "Année", "ISBN", "Statut", "Actions"].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img src={b.book_image} alt={b.title} className="w-8 h-11 object-cover rounded flex-shrink-0" />
                        <div>
                          <p className="font-semibold text-sm text-foreground">{b.title}</p>
                          <p className="text-xs text-muted-foreground">{b.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{b.category}</td>
                    <td className="py-3 px-4 font-mono text-xs">{b.publication_year}</td>
                    <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{b.isbn}</td>
                    <td className="py-3 px-4">
                      <span className={clsx(
                        "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full",
                        b.available ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500",
                      )}>
                        {b.available ? "Disponible" : "Indisponible"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1.5">
                        <button onClick={() => navigate(`/admin/books/${b.id}`)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground transition-colors"><Eye size={13} /></button>
                        <button onClick={() => navigate(`/admin/books/edit/${b.id}`)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted text-muted-foreground transition-colors"><Edit2 size={13} /></button>
                        <button onClick={() => handleDelete(b)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-red-50 text-red-400 transition-colors"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
            <Search size={36} className="opacity-20" />
            <p className="text-sm">Aucun livre trouvé</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
