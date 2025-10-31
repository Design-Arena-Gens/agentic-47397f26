"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { AIChatbot } from "@/components/chat/ai-chatbot";

export default function AIAssistantPage() {
  const { user } = useUser();
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );
  const expenses = useQuery(
    api.expenses.getUserExpenses,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );
  const balances = useQuery(api.settlements.calculateBalances, {});

  if (!user || !currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold">AI Assistant</h1>
        <p className="text-muted-foreground">
          Chat with your personal AI financial advisor
        </p>
      </div>

      <AIChatbot
        expenses={expenses || []}
        balances={balances || {}}
        userLanguage={currentUser.preferredLanguage}
      />
    </div>
  );
}
