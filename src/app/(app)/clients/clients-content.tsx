"use client";

import { useSearchParams } from "next/navigation";
import { Users } from "lucide-react";
import { ClientTable } from "@/components/clients/client-table";
import { EmptyState } from "@/components/shared/empty-state";
import { useInvoices } from "@/hooks/use-invoices";
import { clients } from "@/data/clients";

export default function ClientsContent() {
  const { invoices } = useInvoices();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").toLowerCase();

  const filtered = clients.filter((client) => {
    if (!query) return true;
    return (
      client.name.toLowerCase().includes(query) ||
      client.company.toLowerCase().includes(query) ||
      client.email.toLowerCase().includes(query)
    );
  });

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <p className="text-sm text-muted-foreground">
        {clients.length} client{clients.length === 1 ? "" : "s"} total
      </p>

      {filtered.length > 0 ? (
        <ClientTable clients={filtered} invoices={invoices} />
      ) : (
        <EmptyState
          icon={Users}
          title="No matching clients"
          description="Try a different search term."
        />
      )}
    </div>
  );
}
