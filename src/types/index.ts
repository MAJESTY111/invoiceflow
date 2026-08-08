export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue";

export type ExpenseCategory =
  | "software"
  | "hardware"
  | "travel"
  | "office"
  | "marketing"
  | "professional-services"
  | "meals"
  | "other";

export type PaymentMethod = "card" | "bank-transfer" | "cash" | "paypal";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone?: string;
  address?: string;
  avatarColor: string;
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface Invoice {
  id: string;
  number: string;
  clientId: string;
  issueDate: string;
  dueDate: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  taxRate: number; // percentage, e.g. 7.5
  discount: number; // flat amount
  notes?: string;
  createdAt: string;
}

export interface Expense {
  id: string;
  description: string;
  category: ExpenseCategory;
  date: string;
  amount: number;
  paymentMethod: PaymentMethod;
  vendor?: string;
}

export interface InvoiceTotals {
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
}
