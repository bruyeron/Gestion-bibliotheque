import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BookOpen, CheckCircle } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import type { RegisterPayload } from "../../types";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

type FormErrors = Partial<Record<keyof RegisterPayload, string>>;

function validate(form: RegisterPayload): FormErrors {
  const e: FormErrors = {};
  if (!form.first_name.trim())         e.first_name       = "Prénom requis";
  if (!form.last_name.trim())          e.last_name        = "Nom requis";
  if (!form.email.includes("@"))       e.email            = "Email invalide";
  if (form.phone.replace(/\D/g, "").length < 10) e.phone = "Numéro invalide";
  if (form.password.length < 6)        e.password         = "6 caractères minimum";
  if (form.password !== form.confirm_password) e.confirm_password = "Les mots de passe ne correspondent pas";
  return e;
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState<RegisterPayload>({
    first_name: "", last_name: "", email: "",
    phone: "", password: "", confirm_password: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const set = (key: keyof RegisterPayload) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: "" }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    try {
      await register(form);
      setSuccess(true);
      toast.success("Compte créé avec succès !");
      setTimeout(() => navigate("/login"), 1800);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erreur lors de l'inscription.";
      setErrors({ email: msg });
    }
  };

  const field = (
    name: keyof RegisterPayload,
    label: string,
    type = "text",
    placeholder = "",
  ) => (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-foreground">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        type={type}
        className={clsx(inputCls, errors[name] && "border-red-300 ring-1 ring-red-200")}
        placeholder={placeholder}
        value={form[name]}
        onChange={set(name)}
      />
      {errors[name] && <p className="text-xs text-red-500">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen flex bg-background">
      {/* Photo panel */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=900&h=1200&fit=crop&auto=format"
          alt="Livres"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/75 flex flex-col justify-end p-12">
          <BookOpen size={32} className="text-accent mb-4" />
          <h2 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: "DM Serif Display, serif" }}>
            Rejoignez-nous
          </h2>
          <p className="text-white/60">Des milliers d'ouvrages vous attendent</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[400px]">
          <h1 className="text-3xl font-bold text-foreground mb-1" style={{ fontFamily: "DM Serif Display, serif" }}>
            Créer un compte
          </h1>
          <p className="text-sm text-muted-foreground mb-7">Rejoignez notre communauté de lecteurs</p>

          {success && (
            <div className="flex items-center gap-2 px-3.5 py-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-700 text-sm mb-5">
              <CheckCircle size={14} /> Compte créé ! Redirection vers la connexion…
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {field("first_name", "Prénom", "text", "Cedrick")}
              {field("last_name",  "Nom",    "text", "Bruyeron")}
            </div>
            {field("email",            "Email",                   "email",    "cedrick.bruyeron@monlivre.com")}
            {field("phone",            "Téléphone",               "tel",      "038 12 701 70")}
            {field("password",         "Mot de passe",            "password", "6 caractères minimum")}
            {field("confirm_password", "Confirmer le mot de passe","password", "••••••••")}

            <button
              type="submit"
              className="w-full py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors mt-2"
            >
              Créer mon compte
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Déjà inscrit ?{" "}
            <Link to="/login" className="text-primary font-semibold hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
