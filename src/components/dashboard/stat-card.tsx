import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
  accent?: "neutral" | "primary" | "warning" | "destructive";
}

const ACCENT_BAR: Record<NonNullable<StatCardProps["accent"]>, string> = {
  neutral: "bg-border",
  primary: "bg-primary",
  warning: "bg-status-sent",
  destructive: "bg-destructive",
};

export function StatCard({ label, value, icon: Icon, hint, accent = "neutral" }: StatCardProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-card p-5">
      <span className={cn("absolute inset-x-0 top-0 h-0.5", ACCENT_BAR[accent])} aria-hidden />
      <div className="flex items-start justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
      </div>
      <p className="mt-3 font-mono text-2xl font-semibold tabular-nums text-foreground">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
