import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Praava Legal — Manage every part of your legal work",
  description:
    "A single platform to manage matters, billing, tasks, documents, and client communication.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
