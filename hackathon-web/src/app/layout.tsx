import type { Metadata } from "next";
import "./globals.css";
import React from "react";
import {Header} from "@/widgets/Header";
import Footer from "@/widgets/Footer";

export const metadata: Metadata = {
  title: "ЦОДД",
  description: "Центр организации дорожного движения города Смоленска",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
