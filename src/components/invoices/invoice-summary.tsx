import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { calculateInvoiceTotals } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import type { InvoiceItem } from "@/types";

interface InvoiceSummaryProps {
  items: InvoiceItem[];
  taxRate: number;
  discount: number;
  clientName?: string;
}

export function InvoiceSummary({ items, taxRate, discount, clientName }: InvoiceSummaryProps) {
  const totals = calculateInvoiceTotals(items, taxRate, discount);

  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle>Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {clientName && (
          <p className="text-sm text-muted-foreground">
            Billed to <span className="font-medium text-foreground">{clientName}</span>
          </p>
        )}

        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-mono tabular-nums text-foreground">{formatCurrency(totals.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Tax ({taxRate || 0}%)</dt>
            <dd className="font-mono tabular-nums text-foreground">{formatCurrency(totals.taxAmount)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Discount</dt>
            <dd className="font-mono tabular-nums text-foreground">
              {totals.discount > 0 ? `-${formatCurrency(totals.discount)}` : formatCurrency(0)}
            </dd>
          </div>
        </dl>

        <div className="border-t border-border pt-3">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-foreground">Total due</span>
            <span className="font-mono text-xl font-semibold tabular-nums text-foreground">
              {formatCurrency(totals.total)}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
