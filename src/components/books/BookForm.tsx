import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { clsx } from "clsx";
import type { Book, BookPayload } from "../../types";
import { BOOK_CATEGORIES } from "../../data/mockData";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

interface BookFormProps {
  /** Pre-fill the form when editing an existing book */
  initial?: Partial<Book>;
  onSubmit: (payload: BookPayload) => void;
  onCancel: () => void;
  loading?: boolean;
}

export default function BookForm({ initial, onSubmit, onCancel, loading }: BookFormProps) {
  const [form, setForm] = useState<BookPayload>({
    title:            initial?.title            ?? "",
    author:           initial?.author           ?? "",
    category:         initial?.category         ?? "",
    description:      initial?.description      ?? "",
    publication_year: initial?.publication_year ?? new Date().getFullYear(),
    isbn:             initial?.isbn             ?? "",
    book_image:       initial?.book_image       ?? "",
    available:        initial?.available        ?? true,
  });

  const set = <K extends keyof BookPayload>(key: K, value: BookPayload[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(form); }}
      className="space-y-5"
    >
      <div className="grid md:grid-cols-2 gap-4">
        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Titre <span className="text-red-500">*</span>
          </label>
          <input
            required className={inputCls} placeholder="Les Misérables"
            value={form.title} onChange={(e) => set("title", e.target.value)}
          />
        </div>

        {/* Author */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Auteur <span className="text-red-500">*</span>
          </label>
          <input
            required className={inputCls} placeholder="Victor Hugo"
            value={form.author} onChange={(e) => set("author", e.target.value)}
          />
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Catégorie <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              required
              className={clsx(inputCls, "appearance-none pr-9")}
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              <option value="">Sélectionner…</option>
              {BOOK_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Publication year */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            Année de publication <span className="text-red-500">*</span>
          </label>
          <input
            required type="number" min={1000} max={2030}
            className={inputCls}
            value={form.publication_year}
            onChange={(e) => set("publication_year", +e.target.value)}
          />
        </div>

        {/* ISBN */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">
            ISBN <span className="text-red-500">*</span>
          </label>
          <input
            required className={inputCls} placeholder="978-2-07-XXXXXX-X"
            value={form.isbn} onChange={(e) => set("isbn", e.target.value)}
          />
        </div>

        {/* Book image */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">URL image de couverture</label>
          <input
            className={inputCls} placeholder="https://images.unsplash.com/…"
            value={form.book_image} onChange={(e) => set("book_image", e.target.value)}
          />
        </div>
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-foreground">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          required rows={4}
          className={clsx(inputCls, "resize-none")}
          placeholder="Résumé du livre…"
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
        />
      </div>

      {/* Available toggle */}
      <div className="flex items-center gap-3 p-4 bg-muted/60 rounded-xl">
        <button
          type="button"
          role="switch"
          aria-checked={form.available}
          onClick={() => set("available", !form.available)}
          className={clsx(
            "relative w-11 h-6 rounded-full transition-colors flex-shrink-0",
            form.available ? "bg-emerald-500" : "bg-border",
          )}
        >
          <span
            className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"
            style={{ transform: form.available ? "translateX(22px)" : "translateX(2px)" }}
          />
        </button>
        <div>
          <p className="text-sm font-medium text-foreground">
            {form.available ? "Disponible à la réservation" : "Non disponible"}
          </p>
          <p className="text-xs text-muted-foreground">Les membres peuvent réserver ce livre</p>
        </div>
      </div>

      {/* Submit / Cancel */}
      <div className="flex gap-3 pt-2 border-t border-border">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 active:scale-[.98] transition-all disabled:opacity-50"
        >
          {loading
            ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Enregistrement…</>
            : initial?.id ? "Enregistrer les modifications" : "Ajouter le livre"
          }
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
