import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const geminiModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

export async function generateSpendingInsights(
  expenses: any[],
  userLanguage = "en"
) {
  const expenseData = expenses.map((e) => ({
    description: e.description,
    amount: e.amount,
    category: e.category,
    date: new Date(e.date).toLocaleDateString(),
  }));

  const prompt = `Analyze these expenses and provide insights in ${userLanguage}:
${JSON.stringify(expenseData, null, 2)}

Provide:
1. Spending patterns and trends
2. Top spending categories
3. Recommendations to save money
4. Any unusual or concerning spending behavior

Keep it concise and actionable.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function generateBudgetAlert(
  currentSpending: number,
  budget: number,
  category?: string,
  userLanguage = "en"
) {
  const prompt = `Generate a friendly budget alert in ${userLanguage}:
Current spending: $${currentSpending}
Budget limit: $${budget}
${category ? `Category: ${category}` : ""}

Create a short, encouraging message about managing expenses and staying within budget.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function optimizeSettlements(balances: Record<string, number>) {
  const prompt = `Given these user balances (positive = owed money, negative = owes money):
${JSON.stringify(balances, null, 2)}

Calculate the minimum number of transactions needed to settle all debts.
Return as JSON array: [{ from: "userId", to: "userId", amount: number }]`;

  const result = await geminiModel.generateContent(prompt);
  const text = result.response.text();

  try {
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch {
    return [];
  }
}

export async function extractReceiptData(imageBase64: string) {
  const visionModel = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

  const prompt = `Extract expense information from this receipt image.
Return JSON with: { "description": string, "amount": number, "date": string, "items": string[] }`;

  const result = await visionModel.generateContent([
    prompt,
    {
      inlineData: {
        data: imageBase64,
        mimeType: "image/jpeg",
      },
    },
  ]);

  const text = result.response.text();
  try {
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  } catch {
    return null;
  }
}

export async function chatbotResponse(
  userMessage: string,
  context: { expenses?: any[]; balances?: any; userLanguage?: string }
) {
  const prompt = `You are a helpful expense management assistant. Respond in ${context.userLanguage || "en"}.

User context:
${context.expenses ? `Recent expenses: ${JSON.stringify(context.expenses.slice(0, 5))}` : ""}
${context.balances ? `Current balances: ${JSON.stringify(context.balances)}` : ""}

User message: ${userMessage}

Provide helpful, concise responses about their expenses, balances, and financial advice.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}

export async function generateMonthlyReport(
  expenses: any[],
  settlements: any[],
  userLanguage = "en"
) {
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const categories = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const prompt = `Create a comprehensive monthly expense report in ${userLanguage}:

Total Spent: $${totalSpent}
Number of Expenses: ${expenses.length}
Categories: ${JSON.stringify(categories)}
Settlements: ${settlements.length} transactions

Provide:
1. Executive summary
2. Category breakdown analysis
3. Spending trends
4. Recommendations for next month
5. Money-saving tips

Format as markdown.`;

  const result = await geminiModel.generateContent(prompt);
  return result.response.text();
}
