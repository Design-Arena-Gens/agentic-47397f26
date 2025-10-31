"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { AIInsights } from "@/components/dashboard/ai-insights";
import { ExpenseList } from "@/components/expenses/expense-list";
import { AddExpenseDialog } from "@/components/expenses/add-expense-dialog";
import { format, subDays } from "date-fns";

export default function DashboardPage() {
  const { user } = useUser();
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );
  const expenses = useQuery(
    api.expenses.getUserExpenses,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );
  const groups = useQuery(
    api.groups.getUserGroups,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );
  const settlements = useQuery(
    api.settlements.getUserSettlements,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );

  const totalExpenses = expenses?.reduce((sum, e) => sum + e.amount, 0) || 0;

  const now = Date.now();
  const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).getTime();
  const monthlySpending = expenses?.filter(e => e.date >= monthStart)
    .reduce((sum, e) => sum + e.amount, 0) || 0;

  const activeGroups = groups?.length || 0;
  const pendingSettlements = settlements?.filter(s => s.status === "pending").length || 0;

  // Generate chart data for last 7 days
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayStart = new Date(date).setHours(0, 0, 0, 0);
    const dayEnd = new Date(date).setHours(23, 59, 59, 999);

    const dayExpenses = expenses?.filter(
      e => e.date >= dayStart && e.date <= dayEnd
    ) || [];

    return {
      date: format(date, "MMM dd"),
      amount: dayExpenses.reduce((sum, e) => sum + e.amount, 0),
    };
  });

  if (!user || !currentUser) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.firstName}!</p>
        </div>
        <AddExpenseDialog userId={currentUser._id} />
      </div>

      <StatsCards
        totalExpenses={totalExpenses}
        monthlySpending={monthlySpending}
        activeGroups={activeGroups}
        pendingSettlements={pendingSettlements}
      />

      <div className="grid gap-8 md:grid-cols-2">
        <SpendingChart data={chartData} />
        <AIInsights expenses={expenses || []} />
      </div>

      <ExpenseList expenses={expenses?.slice(0, 10) || []} />
    </div>
  );
}
