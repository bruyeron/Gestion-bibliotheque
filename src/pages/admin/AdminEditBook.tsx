import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import BookForm from "../../components/books/BookForm";
import { useAppState } from "../../context/AppStateContext";
import type { BookPayload } from "../../types";

export default function AdminEditBook() {
  const { id } = useParams();
  const { books, updateBook } = useAppState();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <Layout role="admin" title="Livre introuvable">
        <div className="text-center py-20 text-muted-foreground">
          <p>Ce livre n'existe pas.</p>
          <button onClick={() => navigate("/admin/books")} className="mt-4 text-primary text-sm hover:underline">
            Retour
          </button>
        </div>
      </Layout>
    );
  }

  const handleSubmit = async (payload: BookPayload) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    updateBook(book.id, payload);
    toast.success("Livre mis à jour !");
    setLoading(false);
    navigate("/admin/books");
  };

  return (
    <Layout role="admin" title="Modifier un livre">
      <div className="max-w-2xl">
        <button
          onClick={() => navigate("/admin/books")}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ChevronRight size={14} className="rotate-180" /> Retour aux livres
        </button>

        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <img src={book.book_image} alt={book.title} className="w-12 h-16 object-cover rounded-lg flex-shrink-0" />
            <div>
              <h2 className="text-xl font-bold text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>
                Modifier
              </h2>
              <p className="text-sm text-muted-foreground">{book.title}</p>
            </div>
          </div>
          <BookForm
            initial={book}
            loading={loading}
            onSubmit={handleSubmit}
            onCancel={() => navigate("/admin/books")}
          />
        </div>
      </div>
    </Layout>
  );
}
