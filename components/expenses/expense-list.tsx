"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { Receipt } from "lucide-react";

interface Expense {
  _id: string;
  description: string;
  amount: number;
  currency: string;
  category: string;
  date: number;
  paidBy: string;
}

interface ExpenseListProps {
  expenses: Expense[];
}

const categoryColors: Record<string, string> = {
  food: "bg-orange-500",
  transport: "bg-blue-500",
  entertainment: "bg-purple-500",
  utilities: "bg-green-500",
  shopping: "bg-pink-500",
  other: "bg-gray-500",
};

export function ExpenseList({ expenses }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <Card className="glass-card">
        <CardContent className="py-8 text-center text-muted-foreground">
          <Receipt className="mx-auto h-12 w-12 mb-2 opacity-50" />
          <p>No expenses yet. Add your first expense to get started!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>Recent Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {expenses.map((expense) => (
            <div
              key={expense._id}
              className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    categoryColors[expense.category] || categoryColors.other
                  }`}
                />
                <div>
                  <p className="font-medium">{expense.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(expense.date), { addSuffix: true })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold">
                  {expense.currency} {expense.amount.toFixed(2)}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {expense.category}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
