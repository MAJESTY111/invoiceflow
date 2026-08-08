import { Suspense } from "react";
import { TableSkeleton } from "@/components/shared/table-skeleton";
import ClientsContent from "./clients-content";

export default function ClientsPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <ClientsContent />
    </Suspense>
  );
}
