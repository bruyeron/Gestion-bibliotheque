import { Clock, CheckCircle, BookOpen, XCircle } from "lucide-react";
import { clsx } from "clsx";
import type { ResStatus } from "../../types";

const CONFIG: Record<ResStatus, { label: string; cls: string; Icon: typeof Clock }> = {
  pending:   { label: "En attente", cls: "bg-amber-100  text-amber-800",   Icon: Clock },
  active:    { label: "Active",     cls: "bg-emerald-100 text-emerald-800", Icon: CheckCircle },
  returned:  { label: "Retourné",   cls: "bg-blue-100   text-blue-800",    Icon: BookOpen },
  cancelled: { label: "Annulé",     cls: "bg-red-100    text-red-700",     Icon: XCircle },
};

export default function Badge({ status }: { status: ResStatus }) {
  const { label, cls, Icon } = CONFIG[status];
  return (
    <span className={clsx(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium whitespace-nowrap",
      cls,
    )}>
      <Icon size={10} strokeWidth={2.5} />
      {label}
    </span>
  );
}
