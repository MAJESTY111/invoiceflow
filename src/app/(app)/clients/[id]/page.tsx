"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";
import { useInvoices } from "@/hooks/use-invoices";
import { clients } from "@/data/clients";
import { getClientStats, getInvoicesForClient } from "@/lib/selectors";
import { effectiveStatus, getInvoiceTotal } from "@/lib/calculations";
import { formatCurrency, formatDate, initials } from "@/lib/format";

export default function ClientDetailPage() {
  const params = useParams<{ id: string }>();
  const { invoices } = useInvoices();
  const client = clients.find((c) => c.id === params.id);

  if (!client) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Link href="/clients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to clients
        </Link>
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-sm font-medium text-foreground">Client not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const stats = getClientStats(invoices, client.id);
  const clientInvoices = [...getInvoicesForClient(invoices, client.id)].sort(
    (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
  );

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href="/clients" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" />
        Back to clients
      </Link>

      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-medium text-white"
          style={{ backgroundColor: client.avatarColor }}
          aria-hidden
        >
          {initials(client.name)}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">{client.company}</h2>
          <p className="text-sm text-muted-foreground">{client.name}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Total billed</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-foreground">
              {formatCurrency(stats.totalBilled)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Outstanding</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-foreground">
              {formatCurrency(stats.outstanding)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm text-muted-foreground">Invoices</p>
            <p className="mt-1 font-mono text-xl font-semibold tabular-nums text-foreground">
              {stats.invoiceCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4" />
            {client.email}
          </div>
          {client.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              {client.phone}
            </div>
          )}
          {client.address && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              {client.address}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {clientInvoices.length > 0 ? (
            <div className="divide-y divide-border px-5 pb-5">
              {clientInvoices.map((invoice) => (
                <Link
                  key={invoice.id}
                  href={`/invoices/${invoice.id}`}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0 hover:opacity-80"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{invoice.number}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(invoice.issueDate)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tabular-nums text-foreground">
                      {formatCurrency(getInvoiceTotal(invoice))}
                    </span>
                    <StatusBadge status={effectiveStatus(invoice)} />
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-5 pb-5 text-sm text-muted-foreground">No invoices for this client yet.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
