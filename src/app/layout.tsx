import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "JSONPlaceholder Explorer",
  description: "Next.js 15 + Tailwind + TypeScript demo using JSONPlaceholder API",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="container-snap py-8">{children}</main>
        <footer className="border-t border-slate-800 py-10 text-center text-sm text-slate-400">
          Built with Next.js 15 · Tailwind CSS · TypeScript
        </footer>
      </body>
    </html>
  );
}
