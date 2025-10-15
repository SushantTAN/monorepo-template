import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "admin",
  description: "Monorepo app powered by Next.js 15 and Turborepo"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
