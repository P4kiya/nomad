import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "./ClientBody";

export const metadata: Metadata = {
  title: "Cases & Accessories by NOMAD | Official Store",
  description: "Welcome to Nomad! Explore our latest product releases across all collections. Premium cases, bands, and accessories for iPhone, Apple Watch, and more.",
  icons: {
    icon: "https://ext.same-assets.com/1719384165/3416806804.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ClientBody>{children}</ClientBody>
    </html>
  );
}
