import { clsx } from "clsx";
import type { ElementType } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: ElementType;
  accent: string; // Tailwind bg class, e.g. "bg-primary"
}

export default function StatCard({ label, value, sub, icon: Icon, accent }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className={clsx("w-10 h-10 rounded-xl flex items-center justify-center", accent)}>
          <Icon size={18} className="text-white" />
        </div>
        {sub && (
          <span className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
            {sub}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "DM Serif Display, serif" }}>
          {value}
        </p>
        <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-0.5">
          {label}
        </p>
      </div>
    </div>
  );
}
