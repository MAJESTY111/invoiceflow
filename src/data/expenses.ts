import type { Expense } from "@/types";

function daysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export const expenses: Expense[] = [
  { id: "ex_01", description: "Figma — annual team plan", category: "software", date: daysAgo(2), amount: 540, paymentMethod: "card", vendor: "Figma Inc." },
  { id: "ex_02", description: "Client dinner — Northwind kickoff", category: "meals", date: daysAgo(5), amount: 128.4, paymentMethod: "card", vendor: "Otto's Table" },
  { id: "ex_03", description: "MacBook Pro 14\" for contractor", category: "hardware", date: daysAgo(9), amount: 2399, paymentMethod: "bank-transfer", vendor: "Apple" },
  { id: "ex_04", description: "Flight to Chicago — Fernbank review", category: "travel", date: daysAgo(12), amount: 386.5, paymentMethod: "card", vendor: "United Airlines" },
  { id: "ex_05", description: "Co-working desk, October", category: "office", date: daysAgo(14), amount: 320, paymentMethod: "bank-transfer", vendor: "Canopy Collective" },
  { id: "ex_06", description: "Google Ads — Q3 promotion", category: "marketing", date: daysAgo(18), amount: 750, paymentMethod: "card", vendor: "Google" },
  { id: "ex_07", description: "Accountant — quarterly filing", category: "professional-services", date: daysAgo(21), amount: 600, paymentMethod: "bank-transfer", vendor: "Reyes & Partners CPA" },
  { id: "ex_08", description: "Notion — workspace upgrade", category: "software", date: daysAgo(24), amount: 96, paymentMethod: "card", vendor: "Notion Labs" },
  { id: "ex_09", description: "Hotel — Denver client visit", category: "travel", date: daysAgo(27), amount: 412, paymentMethod: "card", vendor: "The Maven Hotel" },
  { id: "ex_10", description: "Printer paper & toner", category: "office", date: daysAgo(30), amount: 64.2, paymentMethod: "cash", vendor: "Staples" },
  { id: "ex_11", description: "Adobe Creative Cloud", category: "software", date: daysAgo(33), amount: 59.99, paymentMethod: "card", vendor: "Adobe" },
  { id: "ex_12", description: "Business cards — reprint", category: "marketing", date: daysAgo(37), amount: 85, paymentMethod: "paypal", vendor: "Moo" },
  { id: "ex_13", description: "Legal review — MSA template", category: "professional-services", date: daysAgo(41), amount: 450, paymentMethod: "bank-transfer", vendor: "Kessler Law" },
  { id: "ex_14", description: "External SSD, 2TB", category: "hardware", date: daysAgo(45), amount: 189.99, paymentMethod: "card", vendor: "B&H Photo" },
  { id: "ex_15", description: "Client lunch — Solstice renewal", category: "meals", date: daysAgo(48), amount: 74.6, paymentMethod: "card", vendor: "Green Fig" },
];
