import type { Metadata } from "next";
import "@/app/globals.css";
import React from "react";
import {Toaster} from "sonner";

export const metadata: Metadata = {
    title: "ЦОДД",
    description: "Центр организации дорожного движения города Смоленска",
};

export default function EditorLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
        <body>
        <Toaster/>
        <main className="bg-white">
            {children}
        </main>
        </body>
        </html>
    );
}