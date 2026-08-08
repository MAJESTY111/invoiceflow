"use client";

import Link from "next/link";
import { DollarSign, CheckCircle2, Clock, AlertTriangle, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/stat-card";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { RecentInvoices } from "@/components/dashboard/recent-invoices";
import { RecentExpenses } from "@/components/dashboard/recent-expenses";
import { useInvoices } from "@/hooks/use-invoices";
import {
  getDashboardStats,
  getMonthlyRevenue,
  getRecentInvoices,
  getRecentExpenses,
} from "@/lib/selectors";
import { formatCurrency } from "@/lib/format";

export default function DashboardPage() {
  const { invoices } = useInvoices();
  const stats = getDashboardStats(invoices);
  const monthlyRevenue = getMonthlyRevenue(invoices);
  const recentInvoices = getRecentInvoices(invoices, 5);
  const recentExpenses = getRecentExpenses(5);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Here&apos;s how your business is doing.</p>
        </div>
        <Button asChild className="gap-2 sm:w-auto">
          <Link href="/invoices/new">
            <Plus className="h-4 w-4" />
            New Invoice
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          hint={`From ${stats.paidCount} paid invoices`}
          accent="primary"
        />
        <StatCard
          label="Paid invoices"
          value={String(stats.paidCount)}
          icon={CheckCircle2}
          hint="This billing period"
          accent="primary"
        />
        <StatCard
          label="Outstanding"
          value={formatCurrency(stats.outstandingAmount)}
          icon={Clock}
          hint="Sent & awaiting payment"
          accent="warning"
        />
        <StatCard
          label="Overdue"
          value={formatCurrency(stats.overdueAmount)}
          icon={AlertTriangle}
          hint={`${stats.overdueCount} invoice${stats.overdueCount === 1 ? "" : "s"} past due`}
          accent="destructive"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue, last 6 months</CardTitle>
        </CardHeader>
        <CardContent>
          <RevenueChart data={monthlyRevenue} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent invoices</CardTitle>
            <Link href="/invoices" className="text-xs font-medium text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {recentInvoices.length > 0 ? (
              <RecentInvoices invoices={recentInvoices} />
            ) : (
              <p className="py-6 text-center text-sm text-muted-foreground">No invoices yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Recent expenses</CardTitle>
            <Link href="/expenses" className="text-xs font-medium text-primary hover:underline">
              View all
            </Link>
          </CardHeader>
          <CardContent>
            <RecentExpenses expenses={recentExpenses} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
