import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import StoreProvider from "@/components/StoreProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AetherStream - Premium OTT Streaming Platform",
  description: "Experience premium cinematic video streaming, live TV broadcast, sports coverage, and family shows in 4K resolution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#07070a] text-zinc-100 selection:bg-brand-purple selection:text-white">
        <StoreProvider>
          <Navbar />
          <div className="flex-1 flex flex-col w-full relative">
            {children}
          </div>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
