import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Disarm — Trust Nothing. Re-encode Everything.",
  description:
    "An open-source file sanitisation library that destroys uploads and rebuilds them from scratch. Images, audio, video, text — every file re-encoded, every payload eliminated.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-stone-50 dark:bg-neutral-950 text-stone-900 dark:text-neutral-200 font-sans transition-colors`}
      >
        {children}
      </body>
    </html>
  );
}
