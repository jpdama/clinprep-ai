import type { Metadata } from "next";

import { assistantProfile } from "@/lib/assistant-profile";
import "./globals.css";

export const metadata: Metadata = {
  title: assistantProfile.assistantName,
  description: assistantProfile.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
