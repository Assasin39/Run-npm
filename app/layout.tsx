import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hero Token",
  description: "A token to help low-income residents access vital resources.",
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
