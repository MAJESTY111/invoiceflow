"use client";

import * as React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Send, CheckCircle2, Trash2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/shared/status-badge";
import { useInvoices } from "@/hooks/use-invoices";
import { useToast } from "@/hooks/use-toast";
import { getClientById } from "@/lib/selectors";
import { calculateInvoiceTotals, calculateLineTotal, effectiveStatus } from "@/lib/calculations";
import { formatCurrency, formatDate } from "@/lib/format";

export default function InvoiceDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { invoices, updateInvoiceStatus, deleteInvoice } = useInvoices();
  const { toast } = useToast();

  const invoice = invoices.find((inv) => inv.id === params.id);

  if (!invoice) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Link href="/invoices" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to invoices
        </Link>
        <Card>
          <CardContent className="py-14 text-center">
            <p className="text-sm font-medium text-foreground">Invoice not found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              This invoice may have been deleted, or the link is incorrect.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const client = getClientById(invoice.clientId);
  const status = effectiveStatus(invoice);
  const totals = calculateInvoiceTotals(invoice.items, invoice.taxRate, invoice.discount);

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <Link href="/invoices" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back to invoices
        </Link>
        <div className="flex gap-2">
          {invoice.status === "draft" && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => {
                updateInvoiceStatus(invoice.id, "sent");
                toast({ title: "Invoice marked as sent" });
              }}
            >
              <Send className="h-4 w-4" />
              Mark as sent
            </Button>
          )}
          {(status === "sent" || status === "overdue") && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={() => {
                updateInvoiceStatus(invoice.id, "paid");
                toast({ title: "Invoice marked as paid" });
              }}
            >
              <CheckCircle2 className="h-4 w-4" />
              Mark as paid
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="gap-2 text-destructive hover:text-destructive"
            onClick={() => {
              deleteInvoice(invoice.id);
              toast({ title: "Invoice deleted" });
              router.push("/invoices");
            }}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="flex-row items-start justify-between space-y-0">
          <div>
            <CardTitle className="text-lg">{invoice.number}</CardTitle>
            <p className="mt-1 text-sm text-muted-foreground">
              Issued {formatDate(invoice.issueDate)} · Due {formatDate(invoice.dueDate)}
            </p>
          </div>
          <StatusBadge status={status} />
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 gap-4 rounded-md border border-border p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Billed to</p>
              <p className="mt-1 text-sm font-medium text-foreground">{client?.company ?? "Unknown client"}</p>
              <p className="text-sm text-muted-foreground">{client?.name}</p>
              <p className="text-sm text-muted-foreground">{client?.email}</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-medium text-muted-foreground">Amount due</p>
              <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
                {formatCurrency(totals.total)}
              </p>
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-medium text-muted-foreground">Line items</p>
            <div className="overflow-hidden rounded-md border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left text-xs text-muted-foreground">
                    <th className="px-3 py-2 font-medium">Description</th>
                    <th className="px-3 py-2 text-right font-medium">Qty</th>
                    <th className="px-3 py-2 text-right font-medium">Unit price</th>
                    <th className="px-3 py-2 text-right font-medium">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoice.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-3 py-2.5 text-foreground">{item.description}</td>
                      <td className="px-3 py-2.5 text-right text-muted-foreground">{item.quantity}</td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-muted-foreground">
                        {formatCurrency(item.unitPrice)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono tabular-nums text-foreground">
                        {formatCurrency(calculateLineTotal(item))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="ml-auto max-w-xs space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono tabular-nums text-foreground">{formatCurrency(totals.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tax ({invoice.taxRate}%)</span>
              <span className="font-mono tabular-nums text-foreground">{formatCurrency(totals.taxAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Discount</span>
              <span className="font-mono tabular-nums text-foreground">
                {totals.discount > 0 ? `-${formatCurrency(totals.discount)}` : formatCurrency(0)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-medium">
              <span className="text-foreground">Total</span>
              <span className="font-mono tabular-nums text-foreground">{formatCurrency(totals.total)}</span>
            </div>
          </div>

          {invoice.notes && (
            <div className="border-t border-border pt-4">
              <p className="text-xs font-medium text-muted-foreground">Notes</p>
              <p className="mt-1 text-sm text-foreground">{invoice.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
