import { useState } from "react";
import { Search, ChevronDown, Users, User, BookMarked } from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import Layout from "../../components/layout/Layout";
import UserTable from "../../components/users/UserTable";
import StatCard from "../../components/ui/StatCard";
import { useAppState } from "../../context/AppStateContext";
import { useAuth } from "../../context/AuthContext";
import type { UserProfile } from "../../types";

const inputCls =
  "w-full px-3.5 py-2.5 bg-input-background border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/25 transition-shadow";

export default function AdminUsers() {
  const { users, deleteUser } = useAppState();
  const { user: me } = useAuth();
  const [q, setQ]       = useState("");
  const [role, setRole] = useState("Tous");

  const filtered = users.filter((u) => {
    const mq = `${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(q.toLowerCase());
    const mr = role === "Tous" || u.role === role.toLowerCase();
    return mq && mr;
  });

  const handleDelete = (u: UserProfile) => {
    if (u.id === me?.id) { toast.error("Vous ne pouvez pas supprimer votre propre compte."); return; }
    if (!confirm(`Supprimer ${u.first_name} ${u.last_name} ?`)) return;
    deleteUser(u.id);
    toast.success("Utilisateur supprimé.");
  };

  return (
    <Layout role="admin" title="Gestion des utilisateurs">
      <div className="space-y-5 max-w-5xl">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Total membres"    value={users.length}                               icon={Users}      accent="bg-primary" />
          <StatCard label="Administrateurs"  value={users.filter((u) => u.role === "admin").length}  icon={User}       accent="bg-purple-500" />
          <StatCard label="Clients"          value={users.filter((u) => u.role === "client").length} icon={BookMarked} accent="bg-accent" />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input className={clsx(inputCls, "pl-9")} placeholder="Rechercher…" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="relative">
            <select
              className={clsx(inputCls, "pr-8 appearance-none w-auto")}
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Tous</option>
              <option>Admin</option>
              <option>Client</option>
            </select>
            <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <UserTable
            users={filtered}
            onDelete={(id) => {
              const u = users.find((x) => x.id === id);
              if (u) handleDelete(u);
            }}
          />
        </div>
      </div>
    </Layout>
  );
}
