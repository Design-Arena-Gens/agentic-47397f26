"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, RefreshCw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface AIInsightsProps {
  expenses: any[];
  userLanguage?: string;
}

export function AIInsights({ expenses, userLanguage = "en" }: AIInsightsProps) {
  const [insights, setInsights] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const generateInsights = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/ai/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ expenses, userLanguage }),
      });

      const data = await response.json();
      setInsights(data.insights);
    } catch (error) {
      toast.error("Failed to generate insights");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-yellow-500" />
          AI Insights
        </CardTitle>
        <Button
          variant="outline"
          size="sm"
          onClick={generateInsights}
          disabled={loading || expenses.length === 0}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Generate
        </Button>
      </CardHeader>
      <CardContent>
        {insights ? (
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="whitespace-pre-wrap">{insights}</p>
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">
            Click Generate to get AI-powered insights about your spending patterns
          </p>
        )}
      </CardContent>
    </Card>
  );
}
