"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineItemEditor } from "@/components/invoices/line-item-editor";
import { InvoiceSummary } from "@/components/invoices/invoice-summary";
import { useInvoices } from "@/hooks/use-invoices";
import { useToast } from "@/hooks/use-toast";
import { clients } from "@/data/clients";
import type { InvoiceItem } from "@/types";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function addDaysISO(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function InvoiceForm() {
  const router = useRouter();
  const { addInvoice } = useInvoices();
  const { toast } = useToast();

  const [clientId, setClientId] = React.useState("");
  const [issueDate, setIssueDate] = React.useState(todayISO());
  const [dueDate, setDueDate] = React.useState(addDaysISO(14));
  const [items, setItems] = React.useState<InvoiceItem[]>([
    { id: "item_1", description: "", quantity: 1, unitPrice: 0 },
  ]);
  const [taxRate, setTaxRate] = React.useState(0);
  const [discount, setDiscount] = React.useState(0);
  const [notes, setNotes] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const selectedClient = clients.find((c) => c.id === clientId);

  function validate(): Record<string, string> {
    const next: Record<string, string> = {};
    if (!clientId) next.client = "Select a client for this invoice.";
    if (!issueDate) next.issueDate = "Issue date is required.";
    if (!dueDate) next.dueDate = "Due date is required.";
    if (issueDate && dueDate && new Date(dueDate) < new Date(issueDate)) {
      next.dueDate = "Due date can't be before the issue date.";
    }
    items.forEach((item, index) => {
      if (!item.description.trim()) {
        next[`item-${index}-description`] = "Add a description for this line item.";
      }
    });
    if (items.every((item) => item.quantity <= 0 || item.unitPrice <= 0)) {
      next.items = "Add at least one line item with a quantity and price.";
    }
    return next;
  }

  function handleSubmit(status: "draft" | "sent") {
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      toast({ title: "Check the highlighted fields", variant: "destructive" });
      return;
    }

    const invoice = addInvoice({
      clientId,
      issueDate,
      dueDate,
      status,
      items,
      taxRate,
      discount,
      notes: notes.trim() || undefined,
    });

    toast({
      title: status === "sent" ? "Invoice sent" : "Draft saved",
      description: `${invoice.number} for ${selectedClient?.company ?? "client"}`,
    });
    router.push(`/invoices/${invoice.id}`);
  }

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="client">Client</Label>
              <Select value={clientId} onValueChange={setClientId}>
                <SelectTrigger id="client" className="mt-1.5" aria-invalid={errors.client ? true : undefined}>
                  <SelectValue placeholder="Select a client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map((client) => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.company} — {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.client && <p className="mt-1 text-xs text-destructive">{errors.client}</p>}
            </div>

            <div>
              <Label htmlFor="issueDate">Issue date</Label>
              <Input
                id="issueDate"
                type="date"
                className="mt-1.5"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                aria-invalid={errors.issueDate ? true : undefined}
              />
              {errors.issueDate && <p className="mt-1 text-xs text-destructive">{errors.issueDate}</p>}
            </div>

            <div>
              <Label htmlFor="dueDate">Due date</Label>
              <Input
                id="dueDate"
                type="date"
                className="mt-1.5"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                aria-invalid={errors.dueDate ? true : undefined}
              />
              {errors.dueDate && <p className="mt-1 text-xs text-destructive">{errors.dueDate}</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Line items</CardTitle>
          </CardHeader>
          <CardContent>
            <LineItemEditor items={items} onChange={setItems} errors={errors} />
            {errors.items && <p className="mt-2 text-xs text-destructive">{errors.items}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tax, discount & notes</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="taxRate">Tax rate (%)</Label>
              <Input
                id="taxRate"
                type="number"
                min={0}
                step="0.01"
                className="mt-1.5"
                value={taxRate}
                onChange={(e) => setTaxRate(Number(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="discount">Discount ($)</Label>
              <Input
                id="discount"
                type="number"
                min={0}
                step="0.01"
                className="mt-1.5"
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
              />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="notes">Notes</Label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Payment terms, thank-you note, or other details for your client"
                className="mt-1.5 flex w-full rounded-md border border-input bg-card px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="outline" onClick={() => handleSubmit("draft")}>
            Save as draft
          </Button>
          <Button type="button" onClick={() => handleSubmit("sent")}>
            Save & send
          </Button>
        </div>
      </div>

      <div className="lg:self-start">
        <InvoiceSummary items={items} taxRate={taxRate} discount={discount} clientName={selectedClient?.company} />
      </div>
    </div>
  );
}
