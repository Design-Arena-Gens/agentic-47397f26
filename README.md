# Splitwise AI - Smart Expense Management Platform

A modern, AI-powered expense management application built with Next.js 15, featuring real-time collaboration, intelligent insights, and automated financial analysis.

## 🌟 Features

### Core Functionality
- **Expense Tracking**: Create and manage personal and group expenses with flexible splitting (equal, percentage, exact)
- **Group Management**: Create groups for trips, households, or any shared expenses
- **Real-Time Sync**: Instant updates across all devices using Convex real-time database
- **Smart Settlements**: AI-optimized debt settlement calculations to minimize transactions

### AI-Powered Features
- **AI Insights**: Gemini AI analyzes spending patterns and provides personalized recommendations
- **Chatbot Assistant**: Conversational interface for expense queries and financial advice  
- **Receipt Scanner**: OCR + AI Vision automatically extracts data from uploaded bills
- **Budget Alerts**: Intelligent notifications when approaching spending limits
- **Auto Reports**: AI-generated monthly summaries with charts and analytics
- **Multi-language**: AI adapts insights to user's preferred language

## 🛠️ Tech Stack

- **Framework**: Next.js 15, React 19, TypeScript
- **Database**: Convex (real-time database)
- **Authentication**: Clerk
- **AI**: Google Gemini AI (2.0 Flash)
- **Styling**: Tailwind CSS, shadcn/ui
- **Charts**: Recharts

## 📦 Installation

\`\`\`bash
npm install
\`\`\`

## 🔑 Environment Setup

Create `.env.local`:

\`\`\`env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key
CLERK_SECRET_KEY=your_clerk_secret
NEXT_PUBLIC_CONVEX_URL=your_convex_url
GEMINI_API_KEY=your_gemini_key
\`\`\`

## 🚀 Development

\`\`\`bash
npm run dev
\`\`\`

## 🌐 Deployment

\`\`\`bash
vercel deploy --prod --yes --name agentic-47397f26
\`\`\`

Built with Next.js, Convex, Gemini AI, and shadcn/ui.
