import type { Metadata } from "next";
import { Recursive, Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar/header";
import { cn } from "@/lib/utils";
import Footer from "@/components/footer";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const recursive = Recursive({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Global MarketX",
  description: "Global marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(recursive.className, "font-sans", geist.variable)}>
      <body suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}