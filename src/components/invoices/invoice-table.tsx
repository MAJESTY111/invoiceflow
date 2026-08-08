"use client";

import Link from "next/link";
import { MoreHorizontal, Send, CheckCircle2, Pencil, Trash2 } from "lucide-react";
import { getClientById } from "@/lib/selectors";
import { getInvoiceTotal, effectiveStatus } from "@/lib/calculations";
import { formatCurrency, formatDate, initials } from "@/lib/format";
import { StatusBadge } from "@/components/shared/status-badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import type { Invoice } from "@/types";

interface InvoiceTableProps {
  invoices: Invoice[];
  onMarkPaid?: (id: string) => void;
  onMarkSent?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function InvoiceTable({ invoices, onMarkPaid, onMarkSent, onDelete }: InvoiceTableProps) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">Invoice</th>
              <th className="px-4 py-2.5 font-medium">Client</th>
              <th className="px-4 py-2.5 font-medium">Issue date</th>
              <th className="px-4 py-2.5 font-medium">Due date</th>
              <th className="px-4 py-2.5 text-right font-medium">Amount</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {invoices.map((invoice) => {
              const client = getClientById(invoice.clientId);
              const status = effectiveStatus(invoice);
              return (
                <tr key={invoice.id} className="group hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <Link href={`/invoices/${invoice.id}`} className="font-medium text-foreground hover:text-primary">
                      {invoice.number}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-foreground">{client?.company ?? "Unknown client"}</p>
                    <p className="text-xs text-muted-foreground">{client?.name}</p>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(invoice.issueDate)}</td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(invoice.dueDate)}</td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                    {formatCurrency(getInvoiceTotal(invoice))}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={status} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <RowActions
                      invoice={invoice}
                      status={status}
                      onMarkPaid={onMarkPaid}
                      onMarkSent={onMarkSent}
                      onDelete={onDelete}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 md:hidden">
        {invoices.map((invoice) => {
          const client = getClientById(invoice.clientId);
          const status = effectiveStatus(invoice);
          return (
            <Link
              key={invoice.id}
              href={`/invoices/${invoice.id}`}
              className="block rounded-lg border border-border bg-card p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-medium text-white"
                    style={{ backgroundColor: client?.avatarColor ?? "#71717a" }}
                    aria-hidden
                  >
                    {client ? initials(client.name) : "?"}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{client?.company ?? "Unknown client"}</p>
                    <p className="text-xs text-muted-foreground">{invoice.number}</p>
                  </div>
                </div>
                <StatusBadge status={status} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>Due {formatDate(invoice.dueDate)}</span>
                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                  {formatCurrency(getInvoiceTotal(invoice))}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function RowActions({
  invoice,
  status,
  onMarkPaid,
  onMarkSent,
  onDelete,
}: {
  invoice: Invoice;
  status: Invoice["status"];
  onMarkPaid?: (id: string) => void;
  onMarkSent?: (id: string) => void;
  onDelete?: (id: string) => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100"
          aria-label={`Actions for invoice ${invoice.number}`}
        >
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link href={`/invoices/${invoice.id}`} className="flex items-center gap-2">
            <Pencil className="h-4 w-4" /> View / edit
          </Link>
        </DropdownMenuItem>
        {status === "draft" && onMarkSent && (
          <DropdownMenuItem onSelect={() => onMarkSent(invoice.id)} className="flex items-center gap-2">
            <Send className="h-4 w-4" /> Mark as sent
          </DropdownMenuItem>
        )}
        {(status === "sent" || status === "overdue") && onMarkPaid && (
          <DropdownMenuItem onSelect={() => onMarkPaid(invoice.id)} className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4" /> Mark as paid
          </DropdownMenuItem>
        )}
        {onDelete && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={() => onDelete(invoice.id)}
              className="flex items-center gap-2 text-destructive focus:text-destructive"
            >
              <Trash2 className="h-4 w-4" /> Delete
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
