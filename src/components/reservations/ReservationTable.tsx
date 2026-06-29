import { Trash2, BookMarked, ChevronDown } from "lucide-react";
import Badge from "../ui/Badge";
import { useAppState } from "../../context/AppStateContext";
import type { Reservation, ResStatus } from "../../types";

interface ReservationTableProps {
  items: Reservation[];
  /** Show the "Utilisateur" column (admin view) */
  showUser?: boolean;
  /** Admin: inline status change */
  onUpdate?: (id: number, status: ResStatus) => void;
  /** Admin: delete a row */
  onDelete?: (id: number) => void;
}

export default function ReservationTable({
  items,
  showUser,
  onUpdate,
  onDelete,
}: ReservationTableProps) {
  const { books, users } = useAppState();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
        <BookMarked size={36} className="opacity-20" />
        <p className="text-sm">Aucune réservation</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[600px]">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            {[
              "Livre",
              showUser && "Utilisateur",
              "Date réservation",
              "Retour prévu",
              "Statut",
              (onUpdate || onDelete) && "Actions",
            ]
              .filter(Boolean)
              .map((h) => (
                <th
                  key={h as string}
                  className="text-left py-3 px-4 text-[10px] font-mono text-muted-foreground uppercase tracking-wider whitespace-nowrap"
                >
                  {h as string}
                </th>
              ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {items.map((r) => {
            const book = books.find((b) => b.id === r.book_id);
            const user = users.find((u) => u.id === r.user_id);
            return (
              <tr key={r.id} className="hover:bg-muted/30 transition-colors">
                {/* Book */}
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    {book && (
                      <img
                        src={book.book_image}
                        alt={book.title}
                        className="w-8 h-11 object-cover rounded flex-shrink-0"
                      />
                    )}
                    <div>
                      <p className="font-medium text-foreground text-sm">{book?.title ?? `#${r.book_id}`}</p>
                      <p className="text-xs text-muted-foreground">{book?.author}</p>
                    </div>
                  </div>
                </td>

                {/* User */}
                {showUser && (
                  <td className="py-3 px-4">
                    {user ? (
                      <>
                        <p className="font-medium text-sm">{user.first_name} {user.last_name}</p>
                        <p className="text-xs text-muted-foreground font-mono">{user.email}</p>
                      </>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                )}

                <td className="py-3 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">
                  {r.reservation_date}
                </td>
                <td className="py-3 px-4 font-mono text-xs text-muted-foreground whitespace-nowrap">
                  {r.return_date}
                </td>
                <td className="py-3 px-4">
                  <Badge status={r.status} />
                </td>

                {/* Actions */}
                {(onUpdate || onDelete) && (
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      {onUpdate && (
                        <div className="relative">
                          <select
                            value={r.status}
                            onChange={(e) => onUpdate(r.id, e.target.value as ResStatus)}
                            className="text-xs border border-border rounded-lg pl-2.5 pr-7 py-1.5 bg-background text-foreground focus:outline-none focus:ring-1 focus:ring-primary/30 appearance-none"
                          >
                            <option value="pending">En attente</option>
                            <option value="active">Active</option>
                            <option value="returned">Retourné</option>
                            <option value="cancelled">Annulé</option>
                          </select>
                          <ChevronDown size={11} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                        </div>
                      )}
                      {onDelete && (
                        <button
                          onClick={() => onDelete(r.id)}
                          className="w-7 h-7 flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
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
