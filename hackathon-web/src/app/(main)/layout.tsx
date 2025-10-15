import type { Metadata } from "next";
import "@/app/globals.css";
import React from "react";
import {Header} from "@/widgets/Header";
import {Footer} from "@/widgets/Footer";
import {Toaster} from "sonner";

export const metadata: Metadata = {
  title: "ЦОДД",
  description: "Центр организации дорожного движения города Смоленска",
};

export default function EditLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
      <Toaster/>
        <Header />
        <main className="bg-white">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
