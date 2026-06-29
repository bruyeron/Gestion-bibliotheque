import { Link } from "react-router-dom";
import { Library, BookOpen, Calendar, TrendingUp, ArrowRight } from "lucide-react";
import { MOCK_BOOKS } from "../../data/mockData";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── Top Nav ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 bg-white/90 backdrop-blur border-b border-border z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-18 h-18 border-primary rounded-lg flex items-center justify-center">
              <img src="../logo_bibliotheque.png" alt="Logo bibliotheque sans back ground" />
            </div>
            <span className="font-bold text-2xl text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>
              Bibliothèque Nationale
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 transition-colors">
              Connexion
            </Link>
            <Link to="/register" className="text-sm px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors font-medium">
              S'inscrire
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1800&h=1000&fit=crop&auto=format"
          alt="Bibliothèque"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/75 to-primary/30" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-white">
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur rounded-full text-sm font-bold uppercase tracking-widest text-white/80 mb-6 border border-white/20">
              <Library size={16} /> Espace numérique de lecture
            </div>
            <h1
              className="text-5xl lg:text-6xl font-bold leading-[1.1] mb-6"
              style={{ fontFamily: "DM Serif Display, serif" }}
            >
              La connaissance<br />
              <span className="text-accent">à portée</span><br />
              de main
            </h1>
            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-lg">
              Découvrez notre collection de plus de 10 000 ouvrages. Réservez en ligne, empruntez à la bibliothèque, lisez à votre rythme.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-semibold text-sm hover:bg-accent/90 transition-colors"
              >
                Créer un compte <ArrowRight size={15} />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 border border-white/25 text-white rounded-xl font-semibold text-sm hover:bg-white/20 transition-colors backdrop-blur"
              >
                Me connecter
              </Link>
            </div>
          </div>

          {/* Floating catalogue card */}
          <div className="hidden lg:block">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white space-y-4">
              <p className="text-base uppercase tracking-widest text-white/60" style={{ fontFamily: "DM Serif Display, serif" }}>Catalogue en vedette</p>
              {MOCK_BOOKS.slice(0, 3).map((b) => (
                <div key={b.id} className="flex items-center gap-3">
                  <img src={b.book_image} alt={b.title} className="w-10 h-14 object-cover rounded flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="font-normal text-base truncate" style={{ fontFamily: "DM Serif Display, serif" }}>
                      {b.title}
                    </p>
                    <p className="text-sm text-white/60 truncate">{b.author}</p>
                  </div>
                  <span className="text-xs text-accent bg-accent/20 px-2 py-0.5 rounded-full flex-shrink-0">
                    {b.available ? "Libre" : "Réservé"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ──────────────────────────────────────────── */}
      <div className="bg-primary py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ["10 000+", "Livres disponibles"],
            ["3 500+", "Membres inscrits"],
            ["850",    "Réservations / mois"],
            ["98%",   "Satisfaction"],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="text-4xl font-bold mb-1" style={{ fontFamily: "DM Serif Display, serif" }}>{v}</p>
              <p className="text-xs font-mono text-white/50 uppercase tracking-wide">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ───────────────────────────────────────────── */}
      <section className="py-24 max-w-6xl mx-auto px-4">
        <div className="text-center mb-14">
          <p className="text-[10px] font-mono text-accent uppercase tracking-widest mb-3">Fonctionnalités</p>
          <h2 className="text-4xl font-bold text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>
            Tout ce dont vous avez besoin
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: BookOpen,    title: "Catalogue riche",      desc: "Accédez à notre vaste collection d'ouvrages classiques et contemporains, soigneusement sélectionnés." },
            { icon: Calendar,    title: "Réservation simple",   desc: "Réservez vos livres en quelques clics depuis votre tableau de bord personnel, 24h/24." },
            { icon: TrendingUp,  title: "Suivi en temps réel",  desc: "Consultez l'état de vos emprunts, vos retours et votre historique à tout moment." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow group">
              <div className="w-11 h-11 bg-primary/8 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/12 transition-colors">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-bold text-foreground mb-2 text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                {title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-foreground text-white/40 py-8 text-center text-xs font-mono">
        © 2025 Bibliothèque Nationale · Tous droits réservés
      </footer>
    </div>
  );
}
