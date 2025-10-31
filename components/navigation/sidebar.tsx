"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Receipt,
  Users,
  DollarSign,
  Settings,
  Sparkles,
} from "lucide-react";
import { UserButton } from "@clerk/nextjs";

const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "Expenses",
    icon: Receipt,
    href: "/expenses",
  },
  {
    label: "Groups",
    icon: Users,
    href: "/groups",
  },
  {
    label: "Settlements",
    icon: DollarSign,
    href: "/settlements",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    href: "/ai-assistant",
  },
  {
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col gap-y-4 border-r bg-card/50 backdrop-blur-sm p-4">
      <div className="flex items-center gap-2 px-3 py-2">
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold">Splitwise AI</h1>
      </div>

      <nav className="flex-1 space-y-1">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent",
              pathname === route.href
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground"
            )}
          >
            <route.icon className="h-5 w-5" />
            {route.label}
          </Link>
        ))}
      </nav>

      <div className="border-t pt-4">
        <div className="flex items-center gap-3 px-3">
          <UserButton afterSignOutUrl="/" />
          <span className="text-sm font-medium">My Account</span>
        </div>
      </div>
    </div>
  );
}
