"use client";

import Button from "@/ui/Button";
import { Phone, Mail } from "lucide-react";
import { PageType } from "@/types/main";
import {useState} from "react";
import MenuButton from "@/components/MenuButton";
import Image from "next/image";

export function Header() {
    const [currentPage, setCurrentPage] = useState<PageType>("home");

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
                                <p className="text-sm text-gray-600">
                                    города Смоленска
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-6">
                        <button
                            onClick={() => setCurrentPage('home')}
                            className={`transition-colors ${
                                currentPage === 'home'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Главная
                        </button>
                        <button
                            onClick={() => setCurrentPage('about')}
                            className={`transition-colors ${
                                currentPage === 'about'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            О нас
                        </button>
                        <button
                            onClick={() => setCurrentPage('services')}
                            className={`transition-colors ${
                                currentPage === 'services'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Услуги
                        </button>
                        <button
                            onClick={() => setCurrentPage('projects')}
                            className={`transition-colors ${
                                currentPage === 'projects'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Проекты
                        </button>
                        <button
                            onClick={() => setCurrentPage('documents')}
                            className={`transition-colors ${
                                currentPage === 'documents'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Документы
                        </button>
                        <button
                            onClick={() => setCurrentPage('statistics')}
                            className={`transition-colors ${
                                currentPage === 'statistics'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Статистика
                        </button>
                        <button
                            onClick={() => setCurrentPage('news')}
                            className={`transition-colors ${
                                currentPage === 'news'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Новости
                        </button>
                        <button
                            onClick={() => setCurrentPage('vacancies')}
                            className={`transition-colors ${
                                currentPage === 'vacancies'
                                    ? 'text-primary font-medium'
                                    : 'text-gray-700 hover:text-primary'
                            }`}
                        >
                            Вакансии
                        </button>
                    </nav>

                    {/* Mobile menu button */}
                    <MenuButton />
                </div>
            </div>
        </header>
    );
}