import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createSettlement = mutation({
  args: {
    fromUserId: v.id("users"),
    toUserId: v.id("users"),
    amount: v.number(),
    currency: v.string(),
    groupId: v.optional(v.id("groups")),
  },
  handler: async (ctx, args) => {
    const settlementId = await ctx.db.insert("settlements", {
      fromUserId: args.fromUserId,
      toUserId: args.toUserId,
      amount: args.amount,
      currency: args.currency,
      groupId: args.groupId,
      status: "pending",
      createdAt: Date.now(),
    });
    return settlementId;
  },
});

export const settlePayment = mutation({
  args: { settlementId: v.id("settlements") },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.settlementId, {
      status: "completed",
      settledAt: Date.now(),
    });
    return args.settlementId;
  },
});

export const getUserSettlements = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const allSettlements = await ctx.db.query("settlements").collect();
    const fromUser = allSettlements.filter((s: any) => s.fromUserId === args.userId);
    const toUser = allSettlements.filter((s: any) => s.toUserId === args.userId);

    return [...fromUser, ...toUser];
  },
});

export const getGroupSettlements = query({
  args: { groupId: v.id("groups") },
  handler: async (ctx, args) => {
    const allSettlements = await ctx.db.query("settlements").collect();
    return allSettlements.filter((s: any) => s.groupId === args.groupId);
  },
});

export const calculateBalances = query({
  args: { groupId: v.optional(v.id("groups")) },
  handler: async (ctx, args) => {
    const allExpenses = await ctx.db.query("expenses").collect();
    const expenses = args.groupId
      ? allExpenses.filter((e: any) => e.groupId === args.groupId)
      : allExpenses;

    const balances: Record<string, number> = {};

    for (const expense of expenses) {
      // Person who paid gets credited
      balances[expense.paidBy] = (balances[expense.paidBy] || 0) + expense.amount;

      // People who owe get debited
      for (const split of expense.splits) {
        balances[split.userId] = (balances[split.userId] || 0) - split.amount;
      }
    }

    return balances;
  },
});
