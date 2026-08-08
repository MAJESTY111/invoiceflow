import type { Invoice, InvoiceItem, InvoiceTotals } from "@/types";

/**
 * Single source of truth for invoice math. Every place that needs a
 * subtotal, tax amount, or grand total should go through here so the
 * calculation logic never drifts between the list view, the detail
 * view, and the create/edit form.
 */
export function calculateLineTotal(item: Pick<InvoiceItem, "quantity" | "unitPrice">): number {
  return item.quantity * item.unitPrice;
}

export function calculateSubtotal(items: InvoiceItem[]): number {
  return items.reduce((sum, item) => sum + calculateLineTotal(item), 0);
}

export function calculateInvoiceTotals(
  items: InvoiceItem[],
  taxRate: number,
  discount: number
): InvoiceTotals {
  const subtotal = calculateSubtotal(items);
  const taxAmount = subtotal * (taxRate / 100);
  const total = Math.max(subtotal + taxAmount - discount, 0);

  return {
    subtotal,
    taxAmount,
    discount,
    total,
  };
}

export function getInvoiceTotal(invoice: Pick<Invoice, "items" | "taxRate" | "discount">): number {
  return calculateInvoiceTotals(invoice.items, invoice.taxRate, invoice.discount).total;
}

export function isOverdue(invoice: Pick<Invoice, "status" | "dueDate">): boolean {
  if (invoice.status !== "sent") return false;
  return new Date(invoice.dueDate).getTime() < Date.now();
}

/**
 * Resolves the *effective* status for display purposes: a "sent"
 * invoice whose due date has passed should read as overdue even
 * though its stored status hasn't been changed yet.
 */
export function effectiveStatus(invoice: Pick<Invoice, "status" | "dueDate">) {
  if (isOverdue(invoice)) return "overdue" as const;
  return invoice.status;
}
