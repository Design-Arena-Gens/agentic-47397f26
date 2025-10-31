import { inngest } from "./client";
import { generateBudgetAlert } from "../gemini";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const checkBudgetAlerts = inngest.createFunction(
  { id: "check-budget-alerts" },
  { cron: "0 */6 * * *" }, // Every 6 hours
  async ({ step }) => {
    await step.run("check-budgets", async () => {
      // This would query Convex for users approaching budget limits
      // and send alerts via email
      console.log("Checking budget alerts...");
    });
  }
);

export const sendPaymentReminder = inngest.createFunction(
  { id: "send-payment-reminder" },
  { event: "expense/settlement.created" },
  async ({ event, step }) => {
    const { toUserEmail, fromUserName, amount, currency } = event.data;

    await step.sleep("wait-3-days", "3d");

    await step.run("send-reminder-email", async () => {
      await resend.emails.send({
        from: "Splitwise AI <noreply@yourdomain.com>",
        to: toUserEmail,
        subject: "Friendly Payment Reminder",
        html: `
          <h2>Payment Reminder</h2>
          <p>Hi there!</p>
          <p>This is a friendly reminder that you have a pending payment of <strong>${currency} ${amount}</strong> to ${fromUserName}.</p>
          <p>Please settle when convenient.</p>
          <p>Thanks!</p>
        `,
      });
    });
  }
);

export const generateWeeklyReport = inngest.createFunction(
  { id: "generate-weekly-report" },
  { cron: "0 9 * * 1" }, // Every Monday at 9 AM
  async ({ step }) => {
    await step.run("generate-reports", async () => {
      console.log("Generating weekly reports for all users...");
      // Query Convex for user expenses from last week
      // Generate AI insights
      // Send via email
    });
  }
);

export const budgetAlertTrigger = inngest.createFunction(
  { id: "budget-alert-trigger" },
  { event: "expense/created" },
  async ({ event, step }) => {
    const { userId, userEmail, currentSpending, budgetLimit, userName } = event.data;

    const percentage = (currentSpending / budgetLimit) * 100;

    if (percentage >= 80) {
      await step.run("generate-alert", async () => {
        const alertMessage = await generateBudgetAlert(
          currentSpending,
          budgetLimit
        );

        await resend.emails.send({
          from: "Splitwise AI <noreply@yourdomain.com>",
          to: userEmail,
          subject: "Budget Alert - You're approaching your limit!",
          html: `
            <h2>Budget Alert</h2>
            <p>Hi ${userName},</p>
            <p>You've used <strong>${percentage.toFixed(1)}%</strong> of your monthly budget.</p>
            <p><strong>Current Spending:</strong> $${currentSpending}</p>
            <p><strong>Budget Limit:</strong> $${budgetLimit}</p>
            <hr />
            <p>${alertMessage}</p>
          `,
        });
      });
    }
  }
);
