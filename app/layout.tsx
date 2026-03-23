import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "10 API Next App",
  description: "Simple Next.js app with 10 API endpoints"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
