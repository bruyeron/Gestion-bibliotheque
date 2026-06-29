import { Link } from "react-router-dom";
import { BookOpen, Calendar, Clock, CheckCircle, ChevronRight, BookMarked, Library } from "lucide-react";
import Layout from "../../components/layout/Layout";
import StatCard from "../../components/ui/StatCard";
import Badge from "../../components/ui/Badge";
import { useAuth } from "../../context/AuthContext";
import { useAppState } from "../../context/AppStateContext";

export default function ClientDashboard() {
  const { user } = useAuth();
  const { books, reservations } = useAppState();
  const mine = reservations.filter((r) => r.user_id === user?.id);

  return (
    <Layout role="client" title="Tableau de bord">
      <div className="space-y-6 max-w-5xl">

        {/* Welcome banner */}
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-48 opacity-10 pointer-events-none">
            <Library size={160} className="absolute -right-8 -top-4" />
          </div>
          <p className="text-white/60 text-sm font-mono mb-1">Bienvenue de retour,</p>
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "DM Serif Display, serif" }}>
            {user?.first_name} {user?.last_name}
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 backdrop-blur border border-white/20 rounded-lg text-sm font-medium hover:bg-white/25 transition-colors"
            >
              <BookOpen size={14} /> Explorer le catalogue
            </Link>
            <Link
              to="/reservations"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
            >
              <Calendar size={14} /> Mes réservations
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Livres disponibles"  value={books.filter((b) => b.available).length} icon={BookOpen}     accent="bg-primary"     sub="+2 ce mois" />
          <StatCard label="Mes réservations"    value={mine.length}                              icon={Calendar}    accent="bg-accent" />
          <StatCard label="En cours"            value={mine.filter((r) => r.status === "active").length}   icon={Clock}       accent="bg-emerald-500" />
          <StatCard label="Retournés"           value={mine.filter((r) => r.status === "returned").length} icon={CheckCircle} accent="bg-blue-500" />
        </div>

        {/* Two columns */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Recent books */}
          <div className="lg:col-span-3 bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                Livres récents
              </h3>
              <Link to="/books" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                Voir tout <ChevronRight size={12} />
              </Link>
            </div>
            <div className="divide-y divide-border">
              {books.slice(0, 5).map((b) => (
                <Link
                  to={`/books/${b.id}`}
                  key={b.id}
                  className="flex items-center gap-3 px-5 py-3 hover:bg-muted/40 transition-colors"
                >
                  <img src={b.book_image} alt={b.title} className="w-9 h-12 object-cover rounded flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground truncate">{b.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{b.author} · {b.category}</p>
                  </div>
                  <span className={b.available ? "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700" : "text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500"}>
                    {b.available ? "Libre" : "Pris"}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* My reservations */}
          <div className="lg:col-span-2 bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                Mes réservations
              </h3>
              <Link to="/reservations" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                Voir tout <ChevronRight size={12} />
              </Link>
            </div>
            {mine.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-muted-foreground gap-2">
                <BookMarked size={28} className="opacity-20" />
                <p className="text-xs">Aucune réservation</p>
                <Link to="/books" className="text-xs text-primary hover:underline">Explorer le catalogue</Link>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {mine.slice(0, 5).map((r) => {
                  const book = books.find((b) => b.id === r.book_id);
                  return (
                    <div key={r.id} className="flex items-center gap-3 px-5 py-3">
                      {book && <img src={book.book_image} alt={book.title} className="w-8 h-11 object-cover rounded flex-shrink-0" />}
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-foreground truncate">{book?.title}</p>
                        <p className="text-[10px] font-mono text-muted-foreground">Retour: {r.return_date}</p>
                      </div>
                      <Badge status={r.status} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
