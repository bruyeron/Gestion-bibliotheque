import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, Library } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(form);
      const saved = localStorage.getItem("lib_user");
      const user = saved ? JSON.parse(saved) : null;
      toast.success(`Bienvenue, ${user?.first_name ?? ""} !`);
      navigate(user?.role === "admin" ? "/admin" : "/dashboard");
    } catch {
      setError("Email ou mot de passe incorrect.");
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left photo panel */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900&h=1200&fit=crop&auto=format"
          alt="Bibliothèque"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/75 flex flex-col justify-end p-12">
          <Library size={32} className="text-accent mb-4" />
          <h2 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "DM Serif Display, serif" }}>
            Bibliothèque Nationale
          </h2>
          <p className="text-white/60">Votre portail vers la connaissance</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[380px]">
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
              <Library size={13} className="text-white" />
            </div>
            <span className="font-bold text-sm" style={{ fontFamily: "DM Serif Display, serif" }}>
              Bibliothèque Nationale de Manou
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-foreground mb-1" style={{ fontFamily: "DM Serif Display, serif" }}>
            Connexion
          </h1>
          <p className="text-sm text-muted-foreground mb-7">Accédez à votre espace personnel</p>

          {error && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-5">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Adresse email</label>
              <input
                type="email" required className={inputCls} placeholder="cedrick.bruyeron@monlivre.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Mot de passe</label>
              <input
                type="password" required className={inputCls} placeholder="••••••••"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 mt-2"
            >
              {loading
                ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Connexion…</>
                : "Se connecter"
              }
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Pas encore de compte ?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">S'inscrire</Link>
          </p>

          <div className="mt-6 p-4 bg-muted rounded-xl text-xs space-y-1.5">
            <p className="font-semibold text-foreground mb-2 font-mono">Comptes de démonstration</p>
            <p className="text-muted-foreground">
              Admin: <code className="text-foreground">admin@library.fr</code> / <code className="text-foreground">1234</code>
            </p>
            <p className="text-muted-foreground">
              Client: <code className="text-foreground">thomas@library.fr</code> / <code className="text-foreground">1234</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
