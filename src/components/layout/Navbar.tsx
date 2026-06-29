import { Menu, Bell } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

interface NavbarProps {
  title: string;
  onMenuClick: () => void;
}

export default function Navbar({ title, onMenuClick }: NavbarProps) {
  const { user } = useAuth();

  return (
    <header className="h-14 bg-card border-b border-border flex items-center gap-3 px-4 flex-shrink-0">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 -ml-1 rounded-lg hover:bg-muted transition-colors"
        aria-label="Ouvrir le menu"
      >
        <Menu size={18} />
      </button>

      <h1
        className="text-[15px] font-bold text-foreground truncate"
        style={{ fontFamily: "DM Serif Display, serif" }}
      >
        {title}
      </h1>

      <div className="ml-auto flex items-center gap-1.5">
        <button className="relative p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground" aria-label="Notifications">
          <Bell size={16} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-accent rounded-full" />
        </button>

        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold ml-1 select-none">
          {user?.first_name[0]}{user?.last_name[0]}
        </div>
      </div>
    </header>
  );
}
