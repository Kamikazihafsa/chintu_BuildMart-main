import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BuildMart Uganda - Construction Materials Marketplace",
  description:
    "Uganda's leading online marketplace for construction materials. Buy cement, steel, timber, tiles, sand and more from verified local suppliers. Fair prices, fast delivery.",
  keywords: "construction materials Uganda, cement Uganda, steel bars Uganda, building materials Kampala",
  openGraph: {
    title: "BuildMart Uganda",
    description: "The smarter way to buy building materials in Uganda",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
