"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface SettlementOptimizerProps {
  balances: Record<string, number>;
}

export function SettlementOptimizer({ balances }: SettlementOptimizerProps) {
  const [optimizedSettlements, setOptimizedSettlements] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const optimizeSettlements = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai/optimize-settlements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ balances }),
      });

      const data = await response.json();
      setOptimizedSettlements(data.settlements);
      toast.success("Settlements optimized!");
    } catch (error) {
      toast.error("Failed to optimize settlements");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          Smart Settlement Optimizer
        </CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={optimizeSettlements}
          disabled={loading || Object.keys(balances).length === 0}
        >
          Optimize
        </Button>
      </CardHeader>
      <CardContent>
        {optimizedSettlements.length > 0 ? (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground mb-3">
              Minimum transactions to settle all debts:
            </p>
            {optimizedSettlements.map((settlement, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-2">
                  <span className="font-medium">{settlement.from}</span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <span className="font-medium">{settlement.to}</span>
                </div>
                <span className="font-bold text-green-600">
                  ${settlement.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">
            Click Optimize to calculate the most efficient way to settle all debts
          </p>
        )}
      </CardContent>
    </Card>
  );
}
