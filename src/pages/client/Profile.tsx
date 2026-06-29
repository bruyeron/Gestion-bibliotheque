import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import { useAuth } from "../../context/AuthContext";
import { useAppState } from "../../context/AppStateContext";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

export default function Profile() {
  const { user, logout } = useAuth();
  const { reservations } = useAppState();
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);

  const mine = reservations.filter((r) => r.user_id === user?.id);

  const handleSave = () => {
    setSaved(true);
    toast.success("Profil mis à jour !");
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    logout();
    toast.success("Déconnexion réussie");
    navigate("/login");
  };

  return (
    <Layout role="client" title="Mon profil">
      <div className="max-w-2xl space-y-6">

        {/* Identity card */}
        <div className="bg-card rounded-2xl border border-border overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary/90 to-primary/70 p-6 flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
              style={{ fontFamily: "DM Serif Display, serif" }}
            >
              {user?.first_name[0]}{user?.last_name[0]}
            </div>
            <div className="text-white">
              <h2 className="text-xl font-bold" style={{ fontFamily: "DM Serif Display, serif" }}>
                {user?.first_name} {user?.last_name}
              </h2>
              <p className="text-white/60 text-sm">{user?.email}</p>
              <span className="inline-flex items-center gap-1.5 mt-1.5 text-[10px] font-mono px-2 py-0.5 bg-accent/30 text-white/90 rounded-full uppercase tracking-wider">
                Client
              </span>
            </div>
          </div>

          {/* Activity stats */}
          <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
            {[
              { v: mine.length,                                         l: "Réservations" },
              { v: mine.filter((r) => r.status === "active").length,    l: "En cours" },
              { v: mine.filter((r) => r.status === "returned").length,  l: "Retournés" },
            ].map(({ v, l }) => (
              <div key={l} className="py-4 text-center">
                <p className="text-xl font-bold text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>{v}</p>
                <p className="text-[10px] font-mono text-muted-foreground uppercase">{l}</p>
              </div>
            ))}
          </div>

          {/* Edit form */}
          <div className="p-6 space-y-4">
            <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
              Informations personnelles
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">Prénom</label>
                <input className={inputCls} defaultValue={user?.first_name} />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">Nom</label>
                <input className={inputCls} defaultValue={user?.last_name} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Email</label>
              <input type="email" className={inputCls} defaultValue={user?.email} />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Téléphone</label>
              <input type="tel" className={inputCls} defaultValue={user?.phone} />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={handleSave}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                {saved ? <><CheckCircle size={14} /> Enregistré !</> : "Enregistrer"}
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-red-200 text-red-500 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
              >
                <LogOut size={14} /> Déconnexion
              </button>
            </div>
          </div>
        </div>

        {/* Security section */}
        <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
          <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
            Sécurité
          </h3>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Nouveau mot de passe</label>
            <input type="password" className={inputCls} placeholder="••••••••" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">Confirmer le mot de passe</label>
            <input type="password" className={inputCls} placeholder="••••••••" />
          </div>
          <button
            onClick={() => toast.success("Mot de passe modifié !")}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Changer le mot de passe
          </button>
        </div>
      </div>
    </Layout>
  );
}
