import { CATEGORY_CONFIG, PAYMENT_METHOD_LABELS } from "@/lib/expense-categories";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Expense } from "@/types";

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-lg border border-border md:block">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs font-medium text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">Description</th>
              <th className="px-4 py-2.5 font-medium">Category</th>
              <th className="px-4 py-2.5 font-medium">Date</th>
              <th className="px-4 py-2.5 font-medium">Payment method</th>
              <th className="px-4 py-2.5 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {expenses.map((expense) => {
              const category = CATEGORY_CONFIG[expense.category];
              const Icon = category.icon;
              return (
                <tr key={expense.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{expense.description}</p>
                    {expense.vendor && <p className="text-xs text-muted-foreground">{expense.vendor}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <Icon className="h-3.5 w-3.5" />
                      {category.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{formatDate(expense.date)}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {PAYMENT_METHOD_LABELS[expense.paymentMethod]}
                  </td>
                  <td className="px-4 py-3 text-right font-mono tabular-nums text-foreground">
                    {formatCurrency(expense.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="space-y-2 md:hidden">
        {expenses.map((expense) => {
          const category = CATEGORY_CONFIG[expense.category];
          const Icon = category.icon;
          return (
            <div key={expense.id} className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{expense.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {category.label} · {formatDate(expense.date)}
                  </p>
                </div>
                <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                  {formatCurrency(expense.amount)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
