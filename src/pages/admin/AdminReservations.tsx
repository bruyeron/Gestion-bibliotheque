import { useState } from "react";
import { Search } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import ReservationTable from "../../components/reservations/ReservationTable";
import { useAppState } from "../../context/AppStateContext";
import type { ResStatus } from "../../types";

type Tab = "all" | ResStatus;

const TABS: { id: Tab; label: string }[] = [
  { id: "all",       label: "Toutes" },
  { id: "pending",   label: "En attente" },
  { id: "active",    label: "Actives" },
  { id: "returned",  label: "Retournées" },
  { id: "cancelled", label: "Annulées" },
];

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

export default function AdminReservations() {
  const { reservations, updateReservationStatus, deleteReservation, books, users } = useAppState();
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ]     = useState("");

  const filtered = reservations.filter((r) => {
    const ms = tab === "all" || r.status === tab;
    const book = books.find((b) => b.id === r.book_id);
    const user = users.find((u) => u.id === r.user_id);
    const mq   = !q || [book?.title, user?.first_name, user?.last_name, user?.email].some(
      (s) => s?.toLowerCase().includes(q.toLowerCase()),
    );
    return ms && mq;
  });

  const count = (id: Tab) =>
    id === "all" ? reservations.length : reservations.filter((r) => r.status === id).length;

  return (
    <Layout role="admin" title="Gestion des réservations">
      <div className="space-y-5 max-w-5xl">
        {/* Tab + search row */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <div className="flex gap-2 flex-wrap">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={clsx(
                  "flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all",
                  tab === t.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:bg-muted",
                )}
              >
                {t.label}
                <span className={clsx(
                  "text-[11px] font-mono px-1.5 py-0.5 rounded-full",
                  tab === t.id ? "bg-white/20 text-white" : "bg-muted text-muted-foreground",
                )}>
                  {count(t.id)}
                </span>
              </button>
            ))}
          </div>
          <div className="relative max-w-xs">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              className={clsx(inputCls, "pl-9")}
              placeholder="Livre, utilisateur…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <ReservationTable
            items={filtered}
            showUser
            onUpdate={(id, status) => {
              updateReservationStatus(id, status);
              toast.success("Statut mis à jour.");
            }}
            onDelete={(id) => {
              if (!confirm("Supprimer cette réservation ?")) return;
              deleteReservation(id);
              toast.success("Réservation supprimée.");
            }}
          />
        </div>
      </div>
    </Layout>
  );
}
