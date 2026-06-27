import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "LiveScore – Live Sports Scores",
  description: "Real-time scores for football, basketball, cricket, tennis, and more",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
          {children}
        </main>
        <footer className="border-t border-[var(--border)] text-center text-[var(--text-muted)] text-xs py-4">
          LiveScore © 2026 — Built with Next.js
        </footer>
      </body>
    </html>
  );
}
