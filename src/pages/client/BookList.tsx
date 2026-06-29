import { useState } from "react";
import { Search, ChevronDown, RefreshCw } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import BookCard from "../../components/books/BookCard";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import { BOOK_CATEGORIES } from "../../data/mockData";
import type { Book } from "../../types";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

export default function BookList() {
  const { books, addReservation } = useAppState();
  const { user } = useAuth();
  const [q, setQ]       = useState("");
  const [cat, setCat]   = useState("Toutes");
  const [avail, setAvail] = useState("Tous");

  const cats = ["Toutes", ...BOOK_CATEGORIES.filter((c) => books.some((b) => b.category === c))];

  const filtered = books.filter((b) => {
    const mq = b.title.toLowerCase().includes(q.toLowerCase()) || b.author.toLowerCase().includes(q.toLowerCase());
    const mc = cat === "Toutes" || b.category === cat;
    const ma = avail === "Tous" || (avail === "Disponible" ? b.available : !b.available);
    return mq && mc && ma;
  });

  const reserve = (book: Book) => {
    if (!user || !book.available) return;
    const today = new Date();
    const ret   = new Date(today);
    ret.setDate(today.getDate() + 14);
    addReservation({
      book_id: book.id,
      user_id: user.id,
      reservation_date: today.toISOString().split("T")[0],
      return_date:      ret.toISOString().split("T")[0],
      status: "pending",
    });
    toast.success(`"${book.title}" réservé ! Retour le ${ret.toLocaleDateString("fr-FR")}.`);
  };

  return (
    <Layout role="client" title="Catalogue">
      <div className="space-y-5 max-w-6xl">

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input className={clsx(inputCls, "pl-9")} placeholder="Rechercher titre, auteur…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="flex gap-2 flex-wrap">
            <div className="relative">
              <select className={clsx(inputCls, "pr-8 appearance-none")} value={cat} onChange={(e) => setCat(e.target.value)}>
                {cats.map((c) => <option key={c}>{c}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
            <div className="relative">
              <select className={clsx(inputCls, "pr-8 appearance-none")} value={avail} onChange={(e) => setAvail(e.target.value)}>
                <option>Tous</option>
                <option>Disponible</option>
                <option>Indisponible</option>
              </select>
              <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        <p className="text-xs font-mono text-muted-foreground">
          {filtered.length} résultat{filtered.length !== 1 ? "s" : ""}
        </p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-muted-foreground gap-3">
            <Search size={36} className="opacity-20" />
            <p className="text-sm">Aucun livre ne correspond à votre recherche</p>
            <button
              onClick={() => { setQ(""); setCat("Toutes"); setAvail("Tous"); }}
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              <RefreshCw size={11} /> Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((b) => (
              <BookCard key={b.id} book={b} onReserve={() => reserve(b)} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
