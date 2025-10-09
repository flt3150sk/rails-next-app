import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rails + Next.js App",
  description: "Rails API with Next.js frontend",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        {children}
      </body>
    </html>
  );
}
