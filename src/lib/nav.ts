import { LayoutDashboard, FileText, Users, Receipt, Settings } from "lucide-react";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Invoices", href: "/invoices", icon: FileText },
  { label: "Clients", href: "/clients", icon: Users },
  { label: "Expenses", href: "/expenses", icon: Receipt },
  { label: "Settings", href: "/settings", icon: Settings },
] as const;

export function pageTitle(pathname: string): string {
  const match = navItems.find((item) => pathname.startsWith(item.href));
  if (match) return match.label;
  if (pathname.startsWith("/invoices/new")) return "New Invoice";
  if (pathname.startsWith("/invoices/")) return "Invoice";
  if (pathname.startsWith("/clients/")) return "Client";
  return "InvoiceFlow";
}
