import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { Work_Sans } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import "./globals.css";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Gliforge",
    template: "%s | Gliforge",
  },
  description: "Open-core frontend for building, versioning and publishing SVG icon libraries.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${GeistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
