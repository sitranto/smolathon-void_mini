import type { Metadata } from "next";
import "../globals.css";
import React from "react";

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
        <main className="bg-white">
            {children}
        </main>
        </body>
        </html>
    );
}