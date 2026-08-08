import { Suspense } from "react";
import { TableSkeleton } from "@/components/shared/table-skeleton";
import ExpensesContent from "./expenses-content";

export default function ExpensesPage() {
  return (
    <Suspense fallback={<TableSkeleton />}>
      <ExpensesContent />
    </Suspense>
  );
}
