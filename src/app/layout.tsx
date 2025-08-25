import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Risk Engineering | Your Company",
  description: "Risk engineering, PHA/HAZOP, fire & explosion analysis, reliability.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-b from-gray-50 to-gray-100">

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
