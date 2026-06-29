import { useParams, useNavigate } from "react-router-dom";
import { Star, ChevronRight, BookMarked, CheckCircle, Calendar, BookCopy, Hash, Edit2 } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import Badge from "../../components/ui/Badge";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";

export default function BookDetail() {
  const { id } = useParams();
  const { books, reservations, addReservation } = useAppState();
  const { user } = useAuth();
  const navigate = useNavigate();

  const book = books.find((b) => b.id === Number(id));
  const role = user?.role ?? "client";

  if (!book) {
    return (
      <Layout role={role} title="Livre introuvable">
        <div className="text-center py-20 text-muted-foreground">
          <p>Ce livre est introuvable.</p>
          <button onClick={() => navigate(-1)} className="mt-4 text-primary text-sm hover:underline">
            Retour
          </button>
        </div>
      </Layout>
    );
  }

  // Active / pending reservation held by current user for this book
  const myRes = reservations.find(
    (r) => r.book_id === book.id && r.user_id === user?.id && (r.status === "active" || r.status === "pending"),
  );

  const reserve = () => {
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
    toast.success(`Réservation confirmée ! Retour le ${ret.toLocaleDateString("fr-FR")}.`);
  };

  const backPath = role === "admin" ? "/admin/books" : "/books";

  return (
    <Layout role={role} title={book.title}>
      <div className="max-w-4xl">
        <button
          onClick={() => navigate(backPath)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ChevronRight size={14} className="rotate-180" /> Retour au catalogue
        </button>

        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          <div className="md:flex">
            {/* Cover */}
            <div className="md:w-72 flex-shrink-0 bg-muted">
              <img src={book.book_image} alt={book.title} className="w-full h-72 md:h-full object-cover" />
            </div>

            {/* Details */}
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <p className="text-[10px] font-mono text-accent uppercase tracking-widest mb-2">{book.category}</p>
              <h1 className="text-3xl font-bold text-foreground mb-2 leading-tight" style={{ fontFamily: "DM Serif Display, serif" }}>
                {book.title}
              </h1>
              <p className="text-muted-foreground mb-5">{book.author}</p>

              {/* Rating + availability */}
              <div className="flex items-center gap-3 flex-wrap mb-6">
                <div className="flex items-center gap-1.5 text-sm">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} size={14} className={s <= Math.round(book.rating) ? "fill-amber-400 text-amber-400" : "text-border"} />
                  ))}
                  <span className="font-mono text-sm ml-1">{book.rating}</span>
                </div>
                <span className={clsx(
                  "font-mono text-xs font-semibold px-3 py-1 rounded-full",
                  book.available ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500",
                )}>
                  {book.available ? "Disponible" : "Indisponible"}
                </span>
              </div>

              {/* Meta */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { label: "Année",       value: book.publication_year, icon: Calendar },
                  { label: "Exemplaires", value: book.copies,           icon: BookCopy },
                  { label: "ISBN",        value: book.isbn.slice(0, 13), icon: Hash },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-muted rounded-xl p-3 text-center">
                    <Icon size={14} className="mx-auto mb-1.5 text-muted-foreground" />
                    <p className="text-sm font-semibold text-foreground">{value}</p>
                    <p className="text-[10px] font-mono text-muted-foreground uppercase">{label}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">{book.description}</p>

              {/* CTA */}
              {role === "admin" ? (
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate(`/admin/books/edit/${book.id}`)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
                  >
                    <Edit2 size={14} /> Modifier
                  </button>
                  <button onClick={() => navigate("/admin/books")} className="px-4 py-2.5 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">
                    Retour
                  </button>
                </div>
              ) : myRes ? (
                <div className="flex items-start gap-2.5 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-700 text-sm">
                  <CheckCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Réservation en cours</p>
                    <p className="text-xs mt-0.5">
                      Statut : <Badge status={myRes.status} /> · Retour prévu : <span className="font-mono">{myRes.return_date}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <button
                  onClick={reserve}
                  disabled={!book.available}
                  className={clsx(
                    "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors",
                    book.available
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-muted-foreground cursor-not-allowed opacity-60",
                  )}
                >
                  {book.available ? <><BookMarked size={15} /> Réserver ce livre</> : "Indisponible"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
