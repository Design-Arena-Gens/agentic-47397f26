import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Users, Shield, Zap, BarChart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center px-6 py-24 text-center lg:py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />

        <div className="mb-6 flex items-center gap-2 rounded-full border bg-card/50 px-4 py-2 backdrop-blur">
          <Sparkles className="h-4 w-4 text-yellow-500" />
          <span className="text-sm font-medium">AI-Powered Expense Management</span>
        </div>

        <h1 className="mb-6 max-w-4xl text-5xl font-bold tracking-tight lg:text-7xl">
          Split Expenses Smarter with{" "}
          <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
            AI Insights
          </span>
        </h1>

        <p className="mb-8 max-w-2xl text-lg text-muted-foreground">
          Track expenses, split bills, and get AI-powered financial insights in real-time.
          The smartest way to manage group expenses and personal spending.
        </p>

        <div className="flex gap-4">
          <Link href="/sign-up">
            <Button size="lg" className="gap-2">
              Get Started Free
              <Sparkles className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/sign-in">
            <Button size="lg" variant="outline">
              Sign In
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold">
            Powered by AI, Built for Everyone
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <FeatureCard
              icon={<Sparkles className="h-6 w-6" />}
              title="AI Insights"
              description="Get personalized spending analysis, budget alerts, and saving recommendations"
            />
            <FeatureCard
              icon={<Users className="h-6 w-6" />}
              title="Group Expenses"
              description="Create groups, split bills easily with equal, percentage, or exact amounts"
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6" />}
              title="Real-Time Sync"
              description="Instant updates across all devices with Convex real-time database"
            />
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6" />}
              title="Smart Settlements"
              description="AI optimizes payment flows to minimize transaction count"
            />
            <FeatureCard
              icon={<BarChart className="h-6 w-6" />}
              title="Analytics Dashboard"
              description="Visual charts, spending trends, and monthly reports"
            />
            <FeatureCard
              icon={<Shield className="h-6 w-6" />}
              title="Secure & Private"
              description="Enterprise-grade security with Clerk authentication"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-2xl border bg-card/50 p-12 text-center backdrop-blur">
          <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
          <p className="mb-8 text-muted-foreground">
            Join thousands managing their expenses smarter with AI
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="gap-2">
              Start Free Today
              <Sparkles className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>Built with Next.js, Convex, Gemini AI, and shadcn/ui</p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass-card rounded-lg p-6">
      <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-xl font-semibold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
