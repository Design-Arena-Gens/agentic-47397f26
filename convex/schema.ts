import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
    name: v.string(),
    imageUrl: v.optional(v.string()),
    preferredLanguage: v.optional(v.string()),
    monthlyBudget: v.optional(v.number()),
  }).index("by_clerk_id", ["clerkId"]),

  groups: defineTable({
    name: v.string(),
    description: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    createdBy: v.id("users"),
    members: v.array(v.id("users")),
    createdAt: v.number(),
  }),

  expenses: defineTable({
    description: v.string(),
    amount: v.number(),
    currency: v.string(),
    paidBy: v.id("users"),
    groupId: v.optional(v.id("groups")),
    category: v.string(),
    splitType: v.string(), // "equal", "percentage", "exact"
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
    createdAt: v.number(),
  })
    .index("by_group", ["groupId"])
    .index("by_user", ["paidBy"]),

  settlements: defineTable({
    fromUserId: v.id("users"),
    toUserId: v.id("users"),
    amount: v.number(),
    currency: v.string(),
    groupId: v.optional(v.id("groups")),
    status: v.string(), // "pending", "completed"
    settledAt: v.optional(v.number()),
    createdAt: v.number(),
  })
    .index("by_from_user", ["fromUserId"])
    .index("by_to_user", ["toUserId"])
    .index("by_group", ["groupId"]),

  aiInsights: defineTable({
    userId: v.id("users"),
    type: v.string(), // "spending_pattern", "budget_alert", "settlement_optimization", "monthly_summary"
    content: v.string(),
    metadata: v.optional(v.any()),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  budgetAlerts: defineTable({
    userId: v.id("users"),
    threshold: v.number(),
    currentSpending: v.number(),
    period: v.string(), // "monthly", "weekly"
    alertSent: v.boolean(),
    lastAlertAt: v.optional(v.number()),
  }).index("by_user", ["userId"]),
});
