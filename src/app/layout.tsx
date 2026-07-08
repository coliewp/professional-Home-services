import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Perfect Pro Homes | Carpenter Contractor Handyman | Yorkville IL",
  description:
    "Professional Home Services in Big Rock, IL specializing in carpentry, interior/exterior finishing, deck work, painting, and maintenance/repair services.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="m-0 bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
