import Link from "next/link";
import { getClientStats } from "@/lib/selectors";
import { formatCurrency, initials } from "@/lib/format";
import type { Client, Invoice } from "@/types";

export function ClientTable({ clients, invoices }: { clients: Client[]; invoices: Invoice[] }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">Client</th>
              <th className="px-4 py-2.5 font-medium">Email</th>
              <th className="px-4 py-2.5 text-right font-medium">Invoices</th>
              <th className="px-4 py-2.5 text-right font-medium">Total billed</th>
              <th className="px-4 py-2.5 text-right font-medium">Outstanding</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {clients.map((client) => {
              const stats = getClientStats(invoices, client.id);
              return (
                <tr key={client.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <Link href={`/clients/${client.id}`} className="flex items-center gap-2.5">
                      <div
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
                        style={{ backgroundColor: client.avatarColor }}
                        aria-hidden
                      >
                        {initials(client.name)}
                      </div>
                      <div>
                        <p className="font-medium text-foreground hover:text-primary">{client.company}</p>
                        <p className="text-xs text-muted-foreground">{client.name}</p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{client.email}</td>
                  <td className="px-4 py-3 text-right text-foreground">{stats.invoiceCount}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                    {formatCurrency(stats.totalBilled)}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                    {stats.outstanding > 0 ? formatCurrency(stats.outstanding) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 md:hidden">
        {clients.map((client) => {
          const stats = getClientStats(invoices, client.id);
          return (
            <Link
              key={client.id}
              href={`/clients/${client.id}`}
              className="block rounded-lg border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: client.avatarColor }}
                  aria-hidden
                >
                  {initials(client.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{client.company}</p>
                  <p className="truncate text-xs text-muted-foreground">{client.email}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">{stats.invoiceCount} invoices</span>
                <span className="font-mono font-medium tabular-nums text-foreground">
                  {formatCurrency(stats.totalBilled)}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
