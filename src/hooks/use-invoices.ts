"use client";

import * as React from "react";
import { invoices as seedInvoices } from "@/data/invoices";
import type { Invoice, InvoiceStatus } from "@/types";

const STORAGE_KEY = "invoiceflow:invoices";

function readStorage(): Invoice[] {
  if (typeof window === "undefined") return seedInvoices;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedInvoices;
    return JSON.parse(raw) as Invoice[];
  } catch {
    return seedInvoices;
  }
}

function writeStorage(invoices: Invoice[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) — fail silently,
    // state still lives in memory for the session.
  }
}

type Listener = () => void;
let cache: Invoice[] | null = null;
const listeners = new Set<Listener>();

function getSnapshot(): Invoice[] {
  if (cache === null) cache = readStorage();
  return cache;
}

function setSnapshot(next: Invoice[]) {
  cache = next;
  writeStorage(next);
  listeners.forEach((l) => l());
}

function nextInvoiceNumber(invoices: Invoice[]): string {
  const numbers = invoices
    .map((inv) => parseInt(inv.number.replace(/\D/g, ""), 10))
    .filter((n) => !Number.isNaN(n));
  const max = numbers.length ? Math.max(...numbers) : 1000;
  return `INV-${max + 1}`;
}

export function useInvoices() {
  const invoices = React.useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getSnapshot,
    () => seedInvoices
  );

  const addInvoice = React.useCallback((invoice: Omit<Invoice, "id" | "number" | "createdAt">) => {
    const current = getSnapshot();
    const newInvoice: Invoice = {
      ...invoice,
      id: `inv_${Date.now()}`,
      number: nextInvoiceNumber(current),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setSnapshot([newInvoice, ...current]);
    return newInvoice;
  }, []);

  const updateInvoiceStatus = React.useCallback((id: string, status: InvoiceStatus) => {
    const current = getSnapshot();
    setSnapshot(current.map((inv) => (inv.id === id ? { ...inv, status } : inv)));
  }, []);

  const deleteInvoice = React.useCallback((id: string) => {
    const current = getSnapshot();
    setSnapshot(current.filter((inv) => inv.id !== id));
  }, []);

  return { invoices, addInvoice, updateInvoiceStatus, deleteInvoice };
}
