import { clients } from "@/data/clients";
import { expenses as seedExpenses } from "@/data/expenses";
import { effectiveStatus, getInvoiceTotal } from "@/lib/calculations";
import type { Client, Expense, Invoice } from "@/types";

export function getClientById(id: string): Client | undefined {
  return clients.find((c) => c.id === id);
}

export function getInvoicesForClient(invoices: Invoice[], clientId: string): Invoice[] {
  return invoices.filter((inv) => inv.clientId === clientId);
}

export function getClientStats(invoices: Invoice[], clientId: string) {
  const clientInvoices = getInvoicesForClient(invoices, clientId);
  const totalBilled = clientInvoices.reduce((sum, inv) => sum + getInvoiceTotal(inv), 0);
  const outstanding = clientInvoices
    .filter((inv) => {
      const s = effectiveStatus(inv);
      return s === "sent" || s === "overdue";
    })
    .reduce((sum, inv) => sum + getInvoiceTotal(inv), 0);

  return {
    invoiceCount: clientInvoices.length,
    totalBilled,
    outstanding,
  };
}

export function getDashboardStats(invoices: Invoice[]) {
  let totalRevenue = 0;
  let paidCount = 0;
  let outstandingAmount = 0;
  let overdueAmount = 0;
  let overdueCount = 0;

  for (const inv of invoices) {
    const status = effectiveStatus(inv);
    const total = getInvoiceTotal(inv);

    if (status === "paid") {
      totalRevenue += total;
      paidCount += 1;
    }
    if (status === "sent") {
      outstandingAmount += total;
    }
    if (status === "overdue") {
      overdueAmount += total;
      overdueCount += 1;
      outstandingAmount += total;
    }
  }

  return { totalRevenue, paidCount, outstandingAmount, overdueAmount, overdueCount };
}

/** Monthly revenue for the last 6 months, based on paid invoices' issue date. */
export function getMonthlyRevenue(invoices: Invoice[]) {
  const months: { key: string; label: string; revenue: number }[] = [];
  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${d.getMonth()}`,
      label: d.toLocaleDateString("en-US", { month: "short" }),
      revenue: 0,
    });
  }

  for (const inv of invoices) {
    if (effectiveStatus(inv) !== "paid") continue;
    const d = new Date(inv.issueDate);
    const key = `${d.getFullYear()}-${d.getMonth()}`;
    const bucket = months.find((m) => m.key === key);
    if (bucket) bucket.revenue += getInvoiceTotal(inv);
  }

  return months;
}

export function getTotalExpenses(expenses: Expense[] = seedExpenses) {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

export function getRecentInvoices(invoices: Invoice[], limit = 5) {
  return [...invoices]
    .sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime())
    .slice(0, limit);
}

export function getRecentExpenses(limit = 5) {
  return [...seedExpenses]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}
