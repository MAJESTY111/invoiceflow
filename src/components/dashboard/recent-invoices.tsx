import Link from "next/link";
import { getClientById } from "@/lib/selectors";
import { getInvoiceTotal, effectiveStatus } from "@/lib/calculations";
import { formatCurrency, formatDateShort, initials } from "@/lib/format";
import { StatusBadge } from "@/components/shared/status-badge";
import type { Invoice } from "@/types";

export function RecentInvoices({ invoices }: { invoices: Invoice[] }) {
  return (
    <div className="divide-y divide-border">
      {invoices.map((invoice) => {
        const client = getClientById(invoice.clientId);
        return (
          <Link
            key={invoice.id}
            href={`/invoices/${invoice.id}`}
            className="flex items-center gap-3 py-3 first:pt-0 last:pb-0 hover:bg-muted/50 -mx-2 px-2 rounded-md transition-colors"
          >
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: client?.avatarColor ?? "#71717a" }}
              aria-hidden
            >
              {client ? initials(client.name) : "?"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{client?.company ?? "Unknown client"}</p>
              <p className="truncate text-xs text-muted-foreground">
                {invoice.number} · {formatDateShort(invoice.issueDate)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                {formatCurrency(getInvoiceTotal(invoice))}
              </span>
              <StatusBadge status={effectiveStatus(invoice)} />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
