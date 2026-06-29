import { Link } from "react-router-dom";
import { BookOpen, Users, Calendar, AlertCircle, ChevronRight, BarChart3, PieChartIcon } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";
import Layout from "../../components/layout/Layout";
import StatCard from "../../components/ui/StatCard";
import ReservationTable from "../../components/reservations/ReservationTable";
import UserTable from "../../components/users/UserTable";
import { useAppState } from "../../context/AppStateContext";

const AREA_DATA = [
  { month: "Jan", reservations: 42, retours: 38 },
  { month: "Fév", reservations: 58, retours: 44 },
  { month: "Mar", reservations: 63, retours: 55 },
  { month: "Avr", reservations: 75, retours: 68 },
  { month: "Mai", reservations: 88, retours: 72 },
  { month: "Juin", reservations: 95, retours: 81 },
];

const CAT_DATA = [
  { name: "Littérature", value: 32 },
  { name: "Philosophie", value: 18 },
  { name: "Sciences",    value: 22 },
  { name: "Histoire",    value: 14 },
  { name: "Autres",      value: 14 },
];
const PIE_COLORS = ["#1e3a5f", "#c17f3a", "#3a7d6f", "#7a4f9a", "#b84b4b"];

export default function AdminDashboard() {
  const { books, users, reservations } = useAppState();
  const clients = users.filter((u) => u.role === "client");
  const pending = reservations.filter((r) => r.status === "pending").length;

  return (
    <Layout role="admin" title="Tableau de bord">
      <div className="space-y-6 max-w-6xl">
        <div>
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>
            Vue d'ensemble
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">Statistiques de la bibliothèque · Juin 2025</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total livres"   value={books.length}    icon={BookOpen}     accent="bg-primary"     sub="+2 ce mois" />
          <StatCard label="Membres actifs" value={clients.length}  icon={Users}        accent="bg-accent"      sub="+1 cette sem." />
          <StatCard label="Réservations"   value={reservations.length} icon={Calendar} accent="bg-blue-500" />
          <StatCard label="En attente"     value={pending}         icon={AlertCircle}  accent="bg-amber-500" />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Area chart */}
          <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                  Activité des 6 derniers mois
                </h3>
                <p className="text-xs text-muted-foreground font-mono">Réservations & retours</p>
              </div>
              <BarChart3 size={16} className="text-muted-foreground" />
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={AREA_DATA} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradR"   x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1e3a5f" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradRet" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#c17f3a" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#c17f3a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ fontSize: 12, fontFamily: "JetBrains Mono, monospace", border: "1px solid var(--border)", borderRadius: 8, background: "var(--card)" }} />
                <Area type="monotone" dataKey="reservations" name="Réservations" stroke="#1e3a5f" strokeWidth={2} fill="url(#gradR)" />
                <Area type="monotone" dataKey="retours"      name="Retours"      stroke="#c17f3a" strokeWidth={2} fill="url(#gradRet)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                Catégories
              </h3>
              <PieChartIcon size={16} className="text-muted-foreground" />
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={CAT_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {CAT_DATA.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ fontSize: 11, fontFamily: "JetBrains Mono, monospace", border: "1px solid var(--border)", borderRadius: 8 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {CAT_DATA.map((d, i) => (
                <div key={d.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: PIE_COLORS[i] }} />
                    <span className="text-muted-foreground">{d.name}</span>
                  </div>
                  <span className="font-mono font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom tables */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                Réservations récentes
              </h3>
              <Link to="/admin/reservations" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                Tout voir <ChevronRight size={11} />
              </Link>
            </div>
            <ReservationTable items={reservations.slice(0, 4)} showUser />
          </div>

          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <h3 className="font-bold text-foreground text-[15px]" style={{ fontFamily: "DM Serif Display, serif" }}>
                Derniers inscrits
              </h3>
              <Link to="/admin/users" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                Tout voir <ChevronRight size={11} />
              </Link>
            </div>
            <UserTable users={clients.slice(-3).reverse()} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
