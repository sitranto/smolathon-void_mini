"use client";

import { Phone, Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import MobileNavbar from "@/components/MobileNavbar";
import Image from "next/image";
import DesktopNavbar from "@/components/DesktopNavbar";

export function Header() {
    const pathname = usePathname();

    const navItems = [
        { href: "/", label: "Главная" },
        { href: "/about", label: "О нас" },
        { href: "/services", label: "Услуги" },
        { href: "/projects", label: "Проекты" },
        { href: "/documents", label: "Документы" },
        { href: "/statistics", label: "Статистика" },
        { href: "/news", label: "Новости" },
        { href: "/vacancy", label: "Вакансии" },
        { href: "/editor", label: "Войти" }
    ];

    return (
        <header className="bg-white shadow-sm">
            {/* Top contact bar */}
            <div className="bg-gray-50 py-2">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center text-sm text-gray-600">
                        <div className="flex items-center space-x-6">
                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4" />
                                <span>+7 (4812) 38-XX-XX</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4" />
                                <span>codd@smolensk.ru</span>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <span>Время работы: Пн-Пт 9:00-18:00</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main navigation */}
            <div className="container mx-auto py-4 px-2">
                <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-3">
                            <Image src="/logo.svg" alt="Лого" width={49} height={49} />
                            <div>
                                <h1 className="text-lg font-semibold text-gray-900 hidden md:block">
                                    Центр организации дорожного движения
                                </h1>
                                <h1 className="text-lg font-semibold text-gray-900 md:hidden">
                                    ЦОДД
                                </h1>
                                <p className="text-sm text-gray-600">города Смоленска</p>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <DesktopNavbar pathname={pathname} navItems={navItems} />

                    {/* Mobile menu button */}
                    <MobileNavbar pathname={pathname} navItems={navItems}/>
                </div>
            </div>
        </header>
    );
}