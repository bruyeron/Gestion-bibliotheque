import { Trash2, Users, Mail, PhoneCall } from "lucide-react";
import { clsx } from "clsx";
import { useAppState } from "../../context/AppStateContext";
import type { UserProfile } from "../../types";

interface UserTableProps {
  users: UserProfile[];
  onDelete?: (id: number) => void;
}

export default function UserTable({ users, onDelete }: UserTableProps) {
  const { reservations } = useAppState();

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
        <Users size={36} className="opacity-20" />
        <p className="text-sm">Aucun utilisateur</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[560px]">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            {["Utilisateur", "Contact", "Inscrit le", "Rôle", "Réservations", onDelete && "Action"]
              .filter(Boolean)
              .map((h) => (
                <th
                  key={h as string}
                  className="text-left py-3 px-4 text-[10px] font-mono text-muted-foreground uppercase tracking-wider"
                >
                  {h as string}
                </th>
              ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {users.map((u) => {
            const resCount = reservations.filter((r) => r.user_id === u.id).length;
            return (
              <tr key={u.id} className="hover:bg-muted/30 transition-colors">
                {/* Identity */}
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-bold flex-shrink-0">
                      {u.first_name[0]}{u.last_name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{u.first_name} {u.last_name}</p>
                      <p className="text-xs font-mono text-muted-foreground">ID #{u.id}</p>
                    </div>
                  </div>
                </td>

                {/* Contact */}
                <td className="py-3 px-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
                    <Mail size={11} />{u.email}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <PhoneCall size={11} />{u.phone}
                  </div>
                </td>

                <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{u.joined}</td>

                {/* Role */}
                <td className="py-3 px-4">
                  <span className={clsx(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium",
                    u.role === "admin" ? "bg-purple-100 text-purple-800" : "bg-sky-100 text-sky-800",
                  )}>
                    {u.role === "admin" ? "Admin" : "Client"}
                  </span>
                </td>

                <td className="py-3 px-4 font-mono text-sm font-medium">{resCount}</td>

                {onDelete && (
                  <td className="py-3 px-4">
                    <button
                      onClick={() => onDelete(u.id)}
                      className="w-8 h-8 flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
