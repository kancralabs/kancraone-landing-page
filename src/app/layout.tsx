import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "KancraOne - Modern Enterprise Resource Planning (ERP) System",
  description: "KancraOne is a modern, modular, and scalable Enterprise Resource Planning (ERP) system designed to streamline and digitize complex business operations. Complete ERP, WMS, TMS, and User Management solution.",
  keywords: "ERP, Enterprise Resource Planning, WMS, TMS, Business Management, Inventory Management, KancraOne",
  authors: [{ name: "Putra Mahardika" }],
  robots: "index, follow",
  openGraph: {
    title: "KancraOne - Modern Enterprise Resource Planning (ERP) System",
    description: "Modular and scalable ERP system for modern businesses. Complete solution for ERP, WMS, TMS, and User Management.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "KancraOne - Modern Enterprise Resource Planning (ERP) System",
    description: "Modular and scalable ERP system for modern businesses.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
