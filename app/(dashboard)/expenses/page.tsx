"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ExpenseList } from "@/components/expenses/expense-list";
import { AddExpenseDialog } from "@/components/expenses/add-expense-dialog";

export default function ExpensesPage() {
  const { user } = useUser();
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );
  const expenses = useQuery(
    api.expenses.getUserExpenses,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );

  if (!user || !currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Expenses</h1>
          <p className="text-muted-foreground">Track and manage all your expenses</p>
        </div>
        <AddExpenseDialog userId={currentUser._id} />
      </div>

      <ExpenseList expenses={expenses || []} />
    </div>
  );
}
