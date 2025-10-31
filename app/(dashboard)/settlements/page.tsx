"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { SettlementOptimizer } from "@/components/settlements/settlement-optimizer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function SettlementsPage() {
  const { user } = useUser();
  const currentUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );
  const settlements = useQuery(
    api.settlements.getUserSettlements,
    currentUser?._id ? { userId: currentUser._id } : "skip"
  );
  const balances = useQuery(api.settlements.calculateBalances, {});

  if (!user || !currentUser) {
    return <div>Loading...</div>;
  }

  const pendingSettlements = settlements?.filter(s => s.status === "pending") || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settlements</h1>
        <p className="text-muted-foreground">Manage your payments and balances</p>
      </div>

      <SettlementOptimizer balances={balances || {}} />

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Pending Settlements</CardTitle>
        </CardHeader>
        <CardContent>
          {pendingSettlements.length > 0 ? (
            <div className="space-y-3">
              {pendingSettlements.map((settlement) => (
                <div
                  key={settlement._id}
                  className="flex items-center justify-between p-4 rounded-lg border bg-card"
                >
                  <div>
                    <p className="font-medium">
                      {settlement.fromUserId === currentUser._id ? "You owe" : "Owes you"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {settlement.currency} {settlement.amount.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={settlement.status === "completed" ? "default" : "secondary"}>
                      {settlement.status}
                    </Badge>
                    {settlement.status === "pending" && (
                      <Button size="sm">
                        <Check className="h-4 w-4 mr-1" />
                        Settle
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No pending settlements. You're all settled up!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
