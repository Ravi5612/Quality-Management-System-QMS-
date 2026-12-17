import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { withBasePath } from "./types/chat";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Planet X - QMS",
    template: "%s | Planet X - QMS",
  },
  description: "Enterprise Quality Management System & AI Assistant",
  icons: {
    icon: [
      { url: withBasePath("/sidebar-logo.webp"), type: "image/webp" },
      { url: withBasePath("/dr-it-logo-transparent.png"), type: "image/png" },
    ],
    shortcut: withBasePath("/sidebar-logo.webp"),
    apple: withBasePath("/sidebar-logo.webp"),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
