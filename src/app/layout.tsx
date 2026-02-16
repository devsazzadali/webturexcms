import type { Metadata } from "next";
import { Inter, Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WebTurex | প্রিমিয়াম ই-কমার্স ওয়েবসাইট ডেভেলপমেন্ট এজেন্সি",
  description: "WebTurex - আপনার ই-কমার্স ব্যবসার জন্য আধুনিক, দ্রুত এবং প্রিমিয়াম ওয়েবসাইট সমাধান। আমরা ওয়ার্ডপ্রেস, শপিফাই এবং কাস্টম কোড ই-কমার্স ওয়েবসাইট তৈরি করি।",
  keywords: "web design bangladesh, ecommerce website development, webturex, rangpur web agency, shopify bangladesh, wordpress ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${hindSiliguri.variable} font-hind antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <CustomCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

