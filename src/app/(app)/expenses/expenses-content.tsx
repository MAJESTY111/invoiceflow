"use client";

import * as React from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { Receipt } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SearchInput } from "@/components/shared/search-input";
import { FilterSelect } from "@/components/shared/filter-select";
import { ExpenseTable } from "@/components/expenses/expense-table";
import { EmptyState } from "@/components/shared/empty-state";
import { expenses as allExpenses } from "@/data/expenses";
import { EXPENSE_CATEGORIES, CATEGORY_CONFIG } from "@/lib/expense-categories";
import { formatCurrency } from "@/lib/format";

const CATEGORY_OPTIONS = [
  { label: "All categories", value: "all" },
  ...EXPENSE_CATEGORIES.map((c) => ({ label: CATEGORY_CONFIG[c].label, value: c })),
];

const DATE_OPTIONS = [
  { label: "All time", value: "all" },
  { label: "Last 30 days", value: "30" },
  { label: "Last 90 days", value: "90" },
  { label: "This year", value: "year" },
];

export default function ExpensesContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  const [category, setCategory] = React.useState("all");
  const [dateRange, setDateRange] = React.useState("all");

  const setQuery = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("q", value);
    else params.delete("q");
    router.replace(`${pathname}?${params.toString()}`);
  };

  const filtered = allExpenses.filter((expense) => {
    if (category !== "all" && expense.category !== category) return false;

    if (dateRange !== "all") {
      const date = new Date(expense.date);
      const now = new Date();
      if (dateRange === "year") {
        if (date.getFullYear() !== now.getFullYear()) return false;
      } else {
        const days = Number(dateRange);
        const diff = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
        if (diff > days) return false;
      }
    }

    if (query) {
      const haystack = `${expense.description} ${expense.vendor ?? ""}`.toLowerCase();
      if (!haystack.includes(query.toLowerCase())) return false;
    }

    return true;
  });

  const sorted = [...filtered].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const total = sorted.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <Card>
        <CardContent className="flex items-center justify-between p-5">
          <div>
            <p className="text-sm text-muted-foreground">
              {sorted.length} expense{sorted.length === 1 ? "" : "s"}
              {category !== "all" || dateRange !== "all" || query ? " (filtered)" : ""}
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-foreground">
              {formatCurrency(total)}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by description or vendor…"
          className="sm:max-w-xs"
          ariaLabel="Search expenses"
        />
        <FilterSelect
          value={category}
          onChange={setCategory}
          options={CATEGORY_OPTIONS}
          placeholder="Category"
          className="sm:w-44"
          ariaLabel="Filter by category"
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
        <ExpenseTable expenses={sorted} />
      ) : (
        <EmptyState
          icon={Receipt}
          title="No matching expenses"
          description="Try adjusting your search or filters."
        />
      )}
    </div>
  );
}
