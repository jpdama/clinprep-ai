import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "VenturePilot AI",
  description:
    "A strategy copilot for student founders and small-business owners who need help validating ideas, planning launches, and sharpening business decisions.",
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
