import { clsx } from "clsx";

interface LoaderProps {
  fullscreen?: boolean;
  label?: string;
}

export default function Loader({ fullscreen, label = "Chargement…" }: LoaderProps) {
  return (
    <div className={clsx(
      "flex flex-col items-center justify-center gap-3",
      fullscreen ? "fixed inset-0 bg-background/80 backdrop-blur-sm z-50" : "py-16",
    )}>
      <div className="w-10 h-10 rounded-full border-[3px] border-primary/20 border-t-primary animate-spin" />
      <p className="text-xs font-mono text-muted-foreground tracking-wider">{label}</p>
    </div>
  );
}
