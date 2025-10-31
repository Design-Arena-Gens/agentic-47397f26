import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createExpense = mutation({
  args: {
    description: v.string(),
    amount: v.number(),
    currency: v.string(),
    paidBy: v.id("users"),
    groupId: v.optional(v.id("groups")),
    category: v.string(),
    splitType: v.string(),
    splits: v.array(
      v.object({
        userId: v.id("users"),
        amount: v.number(),
        percentage: v.optional(v.number()),
      })
    ),
    date: v.number(),
    receiptUrl: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const expenseId = await ctx.db.insert("expenses", {
      description: args.description,
      amount: args.amount,
      currency: args.currency,
      paidBy: args.paidBy,
      groupId: args.groupId,
      category: args.category,
      splitType: args.splitType,
      splits: args.splits,
      date: args.date,
      receiptUrl: args.receiptUrl,
      notes: args.notes,
      createdAt: Date.now(),
    });
    return expenseId;
  },
});

export const getExpense = query({
  args: { expenseId: v.id("expenses") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.expenseId);
  },
});

export const getGroupExpenses = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx, args) => {
    const expenses = await ctx.db.query("expenses").collect();
    return expenses.filter((e: any) => e.groupId === args.groupId);
  },
});

export const getUserExpenses = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allExpenses = await ctx.db.query("expenses").collect();
    const paidExpenses = allExpenses.filter((e: any) => e.paidBy === args.userId);
    const involvedExpenses = allExpenses.filter((expense: any) =>
      expense.splits.some((split: any) => split.userId === args.userId)
    );

    return [...new Set([...paidExpenses, ...involvedExpenses])];
  },
});

export const updateExpense = mutation({
  args: {
    expenseId: v.id("expenses"),
    description: v.optional(v.string()),
    amount: v.optional(v.number()),
    category: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { expenseId, ...updates } = args;
    await ctx.db.patch(expenseId, updates);
    return expenseId;
  },
});

export const deleteExpense = mutation({
  args: { expenseId: v.id("expenses") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.expenseId);
  },
});

export const getRecentExpenses = query({
  args: { limit: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const expenses = await ctx.db.query("expenses").collect();
    return expenses
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, args.limit || 10);
  },
});
