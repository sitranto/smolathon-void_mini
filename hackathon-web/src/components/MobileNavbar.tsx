"use client";

import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/ui/Button";
import {NavbarProps} from "@/types/main";

/**
 * Компонент навигационного меню в мобильном отображении.
 * @param pathname - часть url после доменного имени.
 * @param navItems - массив навигационных элементов типа NavItem.
 */
function MobileNavbar({ pathname, navItems }: NavbarProps) {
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
            <Button
                type="button"
                className="lg:hidden rounded-xs bg-white p-1"
                onClick={() => setIsOpen(true)}
                aria-label="Открыть меню"
            >
                <Menu className="w-5 h-5 text-black" />
            </Button>

            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <div
                className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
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

                <nav className="p-4">
                    <div className="space-y-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;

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

export { MobileNavbar };
