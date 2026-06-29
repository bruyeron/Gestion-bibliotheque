import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, BookOpen, Calendar, User, Users,
  Library, LogOut, X,
} from "lucide-react";
import { clsx } from "clsx";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import type { Role } from "../../types";

const CLIENT_NAV = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Tableau de bord" },
  { to: "/books",     icon: BookOpen,        label: "Catalogue" },
  { to: "/reservations", icon: Calendar,     label: "Mes réservations" },
  { to: "/profile",   icon: User,            label: "Mon profil" },
];

const ADMIN_NAV = [
  { to: "/admin",              icon: LayoutDashboard, label: "Tableau de bord" },
  { to: "/admin/books",        icon: BookOpen,        label: "Gestion livres" },
  { to: "/admin/users",        icon: Users,           label: "Utilisateurs" },
  { to: "/admin/reservations", icon: Calendar,        label: "Réservations" },
];

interface SidebarProps {
  role: Role;
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ role, open, onClose }: SidebarProps) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const links = role === "admin" ? ADMIN_NAV : CLIENT_NAV;

  const handleLogout = () => {
    logout();
    toast.success("Déconnexion réussie");
    navigate("/login");
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={clsx(
        "fixed top-0 left-0 h-screen w-[240px] bg-sidebar flex flex-col z-30",
        "transition-transform duration-300 ease-out",
        "lg:translate-x-0 lg:static lg:z-auto",
        open ? "translate-x-0" : "-translate-x-full",
      )}>
        {/* Brand */}
        <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border bg-[white]">
          <div className="w-18 h-18 border-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <img src="../logo_bibliotheque.png" alt="Logo bibliotheque sans back ground" />
          </div>
          <div className="min-w-0">
            <p className="text-[black] font-bold text-lg leading-tight" style={{ fontFamily: "DM Serif Display, serif" }}>
              Bibliothèque
            </p>
            <p className="text-[12px] font-mono text-black/40 uppercase tracking-wider">
              {role === "admin" ? "Administration" : "Espace client"}
            </p>
          </div>
          <button onClick={onClose} className="ml-auto lg:hidden p-1 text-sidebar-foreground/50 hover:text-sidebar-foreground rounded transition-colors">
            <X size={16} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/admin" || to === "/dashboard"}
              onClick={onClose}
              className={({ isActive }) => clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/40",
              )}
            >
              {({ isActive }) => (
                <>
                  <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                  {label}
                  {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-accent" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="px-3 pb-4 pt-2 border-t border-sidebar-border space-y-1">
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-bold flex-shrink-0">
              {user?.first_name[0]}{user?.last_name[0]}
            </div>
            <div className="min-w-0">
              <p className="text-sidebar-foreground text-xs font-semibold truncate">
                {user?.first_name} {user?.last_name}
              </p>
              <p className="text-[10px] font-mono text-sidebar-foreground/40 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-sidebar-foreground/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={15} />
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  );
}
