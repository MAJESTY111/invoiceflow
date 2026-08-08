import { CATEGORY_CONFIG } from "@/lib/expense-categories";
import { formatCurrency, formatDateShort } from "@/lib/format";
import type { Expense } from "@/types";

export function RecentExpenses({ expenses }: { expenses: Expense[] }) {
  return (
    <div className="divide-y divide-border">
      {expenses.map((expense) => {
        const category = CATEGORY_CONFIG[expense.category];
        const Icon = category.icon;
        return (
          <div key={expense.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
              <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{expense.description}</p>
              <p className="truncate text-xs text-muted-foreground">
                {category.label} · {formatDateShort(expense.date)}
              </p>
            </div>
            <span className="font-mono text-sm font-medium tabular-nums text-foreground">
              {formatCurrency(expense.amount)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
