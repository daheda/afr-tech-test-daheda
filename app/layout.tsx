import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ContactHub – Contact Management",
  description: "A modern contact management application built with Next.js 15, Tailwind CSS v4, and shadcn/ui",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        <Navbar />
        <main className="w-full flex flex-col items-center justify-center">{children}</main>
      </body>
    </html>
  );
}
