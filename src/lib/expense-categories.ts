import {
  Laptop,
  Cpu,
  Plane,
  Building2,
  Megaphone,
  Briefcase,
  UtensilsCrossed,
  MoreHorizontal,
} from "lucide-react";
import type { ExpenseCategory, PaymentMethod } from "@/types";

export const CATEGORY_CONFIG: Record<ExpenseCategory, { label: string; icon: typeof Laptop }> = {
  software: { label: "Software", icon: Laptop },
  hardware: { label: "Hardware", icon: Cpu },
  travel: { label: "Travel", icon: Plane },
  office: { label: "Office", icon: Building2 },
  marketing: { label: "Marketing", icon: Megaphone },
  "professional-services": { label: "Professional services", icon: Briefcase },
  meals: { label: "Meals", icon: UtensilsCrossed },
  other: { label: "Other", icon: MoreHorizontal },
};

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  card: "Card",
  "bank-transfer": "Bank transfer",
  cash: "Cash",
  paypal: "PayPal",
};

export const EXPENSE_CATEGORIES = Object.keys(CATEGORY_CONFIG) as ExpenseCategory[];
