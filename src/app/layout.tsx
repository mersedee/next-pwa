import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";

const APP_NAME = "PWA App";
const APP_DEFAULT_TITLE = "JSONPlaceholder Explorer";
const APP_TITLE_TEMPLATE = "%s - PWA App";
const APP_DESCRIPTION = "Next.js 15 + Tailwind + TypeScript demo using JSONPlaceholder API";

export const metadata: Metadata = {
  applicationName: APP_NAME,
  title: {
    default: APP_DEFAULT_TITLE,
    template: APP_TITLE_TEMPLATE,
  },
  description: APP_DESCRIPTION,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: APP_DEFAULT_TITLE,
    // startUpImage: [],
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: {
      default: APP_DEFAULT_TITLE,
      template: APP_TITLE_TEMPLATE,
    },
    description: APP_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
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
