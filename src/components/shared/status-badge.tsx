import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { InvoiceStatus } from "@/types";

const STATUS_CONFIG: Record<InvoiceStatus, { label: string; dot: string; classes: string }> = {
  draft: {
    label: "Draft",
    dot: "bg-status-draft",
    classes: "bg-status-draft-bg text-status-draft border-transparent",
  },
  sent: {
    label: "Sent",
    dot: "bg-status-sent",
    classes: "bg-status-sent-bg text-status-sent border-transparent",
  },
  paid: {
    label: "Paid",
    dot: "bg-status-paid",
    classes: "bg-status-paid-bg text-status-paid border-transparent",
  },
  overdue: {
    label: "Overdue",
    dot: "bg-status-overdue",
    classes: "bg-status-overdue-bg text-status-overdue border-transparent",
  },
};

export function StatusBadge({ status, className }: { status: InvoiceStatus; className?: string }) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge variant="outline" className={cn(config.classes, className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", config.dot)} />
      {config.label}
    </Badge>
  );
}
