import { Suspense } from "react";
import { TableSkeleton } from "@/components/shared/table-skeleton";
import InvoicesContent from "./invoices-content";

export default function InvoicesPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <InvoicesContent />
    </Suspense>
  );
}
