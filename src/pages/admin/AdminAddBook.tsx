import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import BookForm from "../../components/books/BookForm";
import { useAppState } from "../../context/AppStateContext";
import type { BookPayload } from "../../types";

export default function AdminAddBook() {
  const { addBook } = useAppState();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload: BookPayload) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500)); // simulate API call
    addBook(payload);
    toast.success("Livre ajouté avec succès !");
    setLoading(false);
    navigate("/admin/books");
  };

  return (
    <Layout role="admin" title="Ajouter un livre">
      <div className="max-w-2xl">
        <button
          onClick={() => navigate("/admin/books")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ChevronRight size={14} className="rotate-180" /> Retour aux livres
        </button>

        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-xl font-bold text-foreground mb-6" style={{ fontFamily: "DM Serif Display, serif" }}>
            Nouveau livre
          </h2>
          <BookForm
            loading={loading}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/books")}
          />
        </div>
      </div>
    </Layout>
  );
}
