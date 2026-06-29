import { useState } from "react";
import { clsx } from "clsx";
import Layout from "../../components/layout/Layout";
import ReservationTable from "../../components/reservations/ReservationTable";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import type { ResStatus } from "../../types";

type Tab = "all" | ResStatus;

const TABS: { id: Tab; label: string }[] = [
  { id: "all",       label: "Toutes" },
  { id: "active",    label: "Actives" },
  { id: "pending",   label: "En attente" },
  { id: "returned",  label: "Retournées" },
  { id: "cancelled", label: "Annulées" },
];

export default function MyReservations() {
  const { reservations } = useAppState();
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("all");

  const mine   = reservations.filter((r) => r.user_id === user?.id);
  const shown  = tab === "all" ? mine : mine.filter((r) => r.status === tab);
  const count  = (id: Tab) => id === "all" ? mine.length : mine.filter((r) => r.status === id).length;

  return (
    <Layout role="client" title="Mes réservations">
      <div className="space-y-5 max-w-4xl">

        {/* Tab bar */}
        <div className="flex gap-2 flex-wrap">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                tab === t.id
                  ? "bg-primary text-primary-foreground shadow-sm"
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

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <ReservationTable items={shown} />
        </div>
      </div>
    </Layout>
  );
}
