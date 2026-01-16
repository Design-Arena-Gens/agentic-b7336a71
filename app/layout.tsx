import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "What is SaaS? | Agentic Guide",
  description:
    "Comprehensive, visual explanation of Software as a Service (SaaS) with examples, benefits, pricing models, and build tips.",
  keywords: [
    "SaaS",
    "Software as a Service",
    "cloud software",
    "subscription business",
    "startup guide"
  ]
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
