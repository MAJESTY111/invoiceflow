"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/shared/search-input";
import { FilterSelect } from "@/components/shared/filter-select";
import { InvoiceTable } from "@/components/invoices/invoice-table";
import { EmptyState } from "@/components/shared/empty-state";
import { useInvoices } from "@/hooks/use-invoices";
import { useToast } from "@/hooks/use-toast";
import { getClientById } from "@/lib/selectors";
import { effectiveStatus } from "@/lib/calculations";

const STATUS_OPTIONS = [
  { label: "All statuses", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Sent", value: "sent" },
  { label: "Paid", value: "paid" },
  { label: "Overdue", value: "overdue" },
];

const DATE_OPTIONS = [
  { label: "All time", value: "all" },
  { label: "Last 30 days", value: "30" },
  { label: "Last 90 days", value: "90" },
  { label: "This year", value: "year" },
];

export default function InvoicesContent() {
  const { invoices, updateInvoiceStatus, deleteInvoice } = useInvoices();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const [status, setStatus] = React.useState("all");
  const [dateRange, setDateRange] = React.useState("all");

  const setQuery = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("q", value);
    else params.delete("q");
    router.replace(`${pathname}?${params.toString()}`);
  };

  const filtered = invoices.filter((invoice) => {
    const client = getClientById(invoice.clientId);
    const effStatus = effectiveStatus(invoice);

    if (status !== "all" && effStatus !== status) return false;

    if (dateRange !== "all") {
      const issueDate = new Date(invoice.issueDate);
      const now = new Date();
      if (dateRange === "year") {
        if (issueDate.getFullYear() !== now.getFullYear()) return false;
      } else {
        const days = Number(dateRange);
        const diff = (now.getTime() - issueDate.getTime()) / (1000 * 60 * 60 * 24);
        if (diff > days) return false;
      }
    }

    if (query) {
      const haystack = `${invoice.number} ${client?.name ?? ""} ${client?.company ?? ""}`.toLowerCase();
      if (!haystack.includes(query.toLowerCase())) return false;
    }

    return true;
  });

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          {invoices.length} invoice{invoices.length === 1 ? "" : "s"} total
        </p>
        <Button asChild className="gap-2">
          <Link href="/invoices/new">
            <Plus className="h-4 w-4" />
            Create Invoice
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by invoice number or client…"
          className="sm:max-w-xs"
          ariaLabel="Search invoices"
        />
        <FilterSelect
          value={status}
          onChange={setStatus}
          options={STATUS_OPTIONS}
          placeholder="Status"
          className="sm:w-40"
          ariaLabel="Filter by status"
        />
        <FilterSelect
          value={dateRange}
          onChange={setDateRange}
          options={DATE_OPTIONS}
          placeholder="Date"
          className="sm:w-40"
          ariaLabel="Filter by date"
        />
      </div>

      {sorted.length > 0 ? (
        <InvoiceTable
          invoices={sorted}
          onMarkPaid={(id) => {
            updateInvoiceStatus(id, "paid");
            toast({ title: "Invoice marked as paid" });
          }}
          onMarkSent={(id) => {
            updateInvoiceStatus(id, "sent");
            toast({ title: "Invoice marked as sent" });
          }}
          onDelete={(id) => {
            deleteInvoice(id);
            toast({ title: "Invoice deleted" });
          }}
        />
      ) : invoices.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No invoices yet"
          description="Create your first invoice to start tracking payments from clients."
          action={
            <Button asChild size="sm" className="gap-2">
              <Link href="/invoices/new">
                <Plus className="h-4 w-4" />
                Create Invoice
              </Link>
            </Button>
          }
        />
      ) : (
        <EmptyState
          icon={FileText}
          title="No matching invoices"
          description="Try adjusting your search or filters to find what you're looking for."
        />
      )}
    </div>
  );
}
