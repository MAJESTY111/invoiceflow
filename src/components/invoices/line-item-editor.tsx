"use client";

import { Trash2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { calculateLineTotal } from "@/lib/calculations";
import { formatCurrency } from "@/lib/format";
import type { InvoiceItem } from "@/types";

interface LineItemEditorProps {
  items: InvoiceItem[];
  onChange: (items: InvoiceItem[]) => void;
  errors?: Record<string, string>;
}

export function LineItemEditor({ items, onChange, errors }: LineItemEditorProps) {
  const updateItem = (id: string, patch: Partial<InvoiceItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const addItem = () => {
    onChange([
      ...items,
      { id: `item_${Date.now()}`, description: "", quantity: 1, unitPrice: 0 },
    ]);
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-3">
      {/* Column headers, desktop only */}
      <div className="hidden grid-cols-[1fr_90px_120px_110px_36px] gap-3 px-1 text-xs font-medium text-muted-foreground sm:grid">
        <span>Description</span>
        <span>Qty</span>
        <span>Unit price</span>
        <span className="text-right">Total</span>
        <span />
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={item.id}
            className="grid grid-cols-1 gap-2 rounded-md border border-border p-3 sm:grid-cols-[1fr_90px_120px_110px_36px] sm:items-center sm:border-0 sm:p-0"
          >
            <div>
              <Label htmlFor={`desc-${item.id}`} className="sm:sr-only">
                Description
              </Label>
              <Input
                id={`desc-${item.id}`}
                value={item.description}
                onChange={(e) => updateItem(item.id, { description: e.target.value })}
                placeholder="Item or service description"
                aria-invalid={errors?.[`item-${index}-description`] ? true : undefined}
              />
              {errors?.[`item-${index}-description`] && (
                <p className="mt-1 text-xs text-destructive">{errors[`item-${index}-description`]}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:contents">
              <div>
                <Label htmlFor={`qty-${item.id}`} className="sm:sr-only">
                  Quantity
                </Label>
                <Input
                  id={`qty-${item.id}`}
                  type="number"
                  min={0}
                  step="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor={`price-${item.id}`} className="sm:sr-only">
                  Unit price
                </Label>
                <Input
                  id={`price-${item.id}`}
                  type="number"
                  min={0}
                  step="0.01"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(item.id, { unitPrice: Number(e.target.value) })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end">
              <span className="text-xs text-muted-foreground sm:hidden">Line total</span>
              <span className="font-mono text-sm font-medium tabular-nums text-foreground">
                {formatCurrency(calculateLineTotal(item))}
              </span>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeItem(item.id)}
              disabled={items.length === 1}
              aria-label={`Remove line item ${index + 1}`}
              className="justify-self-end text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      <Button type="button" variant="outline" size="sm" onClick={addItem} className="gap-2">
        <Plus className="h-4 w-4" />
        Add line item
      </Button>
    </div>
  );
}
