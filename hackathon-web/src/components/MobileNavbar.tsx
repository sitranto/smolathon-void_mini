"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import Link from "next/link";
import Button from "@/ui/Button";

export interface NavItem {
    href: string;
    label: string;
}

interface MobileNavBarProps {
    pathname: string;
    navItems: NavItem[];
}

export default function MobileNavbar({ pathname, navItems }: MobileNavBarProps) {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (isOpen) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }

        return () => {
            document.body.classList.remove("overflow-hidden");
        };
    }, [isOpen]);

    const handleNavigation = () => {
        setIsOpen(false);
    };

    return (
        <>
            {/* Кнопка открытия меню */}
            <Button
                type="button"
                className="lg:hidden rounded-xs bg-white p-1"
                onClick={() => setIsOpen(true)}
                aria-label="Открыть меню"
            >
                <Menu className="w-5 h-5 text-black" />
            </Button>

            {/* Overlay (затемнение фона) */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Полноэкранное боковое меню (слева) */}
            <div
                className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                {/* Кнопка закрытия (опционально — можно убрать, если закрытие по overlay) */}
                <div className="p-4 border-b border-gray-200 flex justify-end">
                    <Button
                        type="button"
                        className="p-1 px-2.5 rounded-md hover:bg-gray-100"
                        onClick={() => setIsOpen(false)}
                        aria-label="Закрыть меню"
                    >
                        <span className="text-gray-600 font-bold text-xl">×</span>
                    </Button>
                </div>

                {/* Список навигации */}
                <nav className="p-4">
                    <div className="space-y-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;

                            // Особый стиль для "Редактор"
                            if (item.label === 'Войти') {
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={handleNavigation}
                                        className="block px-4 py-3 text-base font-medium rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                );
                            }

                            // Обычный стиль для всех остальных
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={handleNavigation}
                                    className={`block px-4 py-3 text-base font-medium rounded-md transition-colors ${
                                        isActive
                                            ? "text-primary bg-primary/10"
                                            : "text-gray-700 hover:bg-gray-100"
                                    }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </div>
                </nav>
            </div>
        </>
    );
}