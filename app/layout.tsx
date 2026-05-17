import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Adarsh Shinde",
  description: "Personal site of Adarsh Shinde.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Nav />
        <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-12">
          {children}
        </main>
        <footer className="max-w-2xl mx-auto w-full px-6 py-8 text-sm text-muted">
          © {new Date().getFullYear()} Adarsh Shinde
        </footer>
      </body>
    </html>
  );
}
