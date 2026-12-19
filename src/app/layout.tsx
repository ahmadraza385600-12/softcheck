import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    // Pass-through: every page that sets its own title already ends in
    // "| SoftCheck", so appending it here would double the site name.
    template: "%s",
    default: "POS Software Reviews and Comparison | SoftCheck",
  },
  description:
    "Compare POS software reviews, features, and pricing to find the right point-of-sale system for your business.",
  openGraph: {
    siteName: "SoftCheck",
    title: "POS Software Reviews and Comparison | SoftCheck",
    description:
      "Compare POS software reviews, features, and pricing to find the right point-of-sale system for your business.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
