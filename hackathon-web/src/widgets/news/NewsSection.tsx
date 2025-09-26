'use client';

import {Card, CardDescription, CardTitle} from "@/ui/Card";
import Button from "@/ui/Button";
import {Badge} from "@/ui/Badge";
import {Calendar, ArrowRight} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const news = [
    {
        id: 1,
        title: "Новая система управления светофорами запущена в центре города",
        description: "Внедрена современная система адаптивного управления светофорными объектами, которая позволит оптимизировать транспортные потоки.",
        date: "20 сентября 2025",
        category: "Технологии",
        image: "/smolensk_city.png",
        featured: true
    },
    {
        id: 2,
        title: "Расширение зон платной парковки",
        description: "С 1 октября вводятся новые зоны платной парковки в историческом центре Смоленска для улучшения транспортной доступности.",
        date: "18 сентября 2025",
        category: "Парковка",
        image: "/Services/callEvo.png",
    },
    {
        id: 3,
        title: "Обновление дорожной разметки завершено",
        description: "Проведены работы по обновлению горизонтальной дорожной разметки на основных магистралях города.",
        date: "15 сентября 2025",
        category: "Инфраструктура",
        image: "/Services/callEvo.png",
    },
    {
        id: 4,
        title: "Запуск мобильного приложения для водителей",
        description: "Представлено новое мобильное приложение для получения информации о дорожной обстановке и парковочных местах.",
        date: "12 сентября 2025",
        category: "Цифровизация",
        image: "/Services/callEvo.png",
    }
];

export function NewsSection() {
    return (
        <section id="news" className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Новости и события
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Последние новости о развитии дорожной инфраструктуры и
                        системы управления движением в Смоленске
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <Card
                        className="lg:row-span-2 group hover:shadow-xl transition-all duration-300 overflow-hidden !border-gray-300 h-[400px] sm:h-[500px] lg:h-130 flex flex-col"
                    >
                        <div className="relative h-[400px] sm:h-[500px] lg:h-130 overflow-hidden">
                            <Image
                                src={news[0].image}
                                alt={news[0].title}
                                width={1920}
                                height={1080}
                                priority
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"/>

                            {/* Категория — левый верхний угол */}
                            <div className="absolute top-4 left-4">
                                <Badge className="bg-primary hover:bg-primary">
                                    {news[0].category}
                                </Badge>
                            </div>

                            {/* Дата — правый верхний угол */}
                            <div className="absolute top-4 right-4 flex items-center space-x-1 text-xs text-white">
                                <Calendar className="w-3 h-3"/>
                                <span>{news[0].date}</span>
                            </div>

                            {/* Заголовок и описание — внизу */}
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <CardTitle className="text-white mb-2 sm:mb-3 text-xl leading-tight break-words max-w-full">
                                    {news[0].title}
                                </CardTitle>
                                <CardDescription className="text-white/90 mb-2 sm:mb-4 break-words max-w-full">
                                    {news[0].description}
                                </CardDescription>
                                <Button
                                    type="button"
                                    className="border-white text-white hover:bg-white hover:text-primary"
                                >
                                    <div className="flex items-center py-2 px-4">
                                        Читать далее
                                        <ArrowRight className="w-4 h-4 ml-2"/>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </Card>

                    {/* Other news */}
                    <div className="space-y-6">
                        {news.slice(1).map((item) => (
                            <Card
                                key={item.id}
                                className="group hover:shadow-lg transition-all duration-300 overflow-hidden !border-gray-300 !flex !flex-col !gap-0 min-h-[120px] sm:min-h-[150px]"
                            >
                                <div className="flex">
                                    <div className="relative w-32 sm:w-48 h-40 sm:h-38.5 flex-shrink-0 overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={1920}
                                            height={1080}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="p-3 sm:p-4 flex-1"> {/* ← добавил flex-1, чтобы текст растянулся */}
                                        <div className="flex items-center justify-between mb-1">
                                            <Badge variant="secondary" className="text-xs">
                                                {item.category}
                                            </Badge>
                                            <div className="flex items-center space-x-1 text-xs text-gray-500">
                                                <Calendar className="w-3 h-3"/>
                                                <span>{item.date}</span>
                                            </div>
                                        </div>
                                        <CardTitle className="text-base sm:text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                                            {item.title}
                                        </CardTitle>
                                        <CardDescription className="text-xs sm:text-sm break-words line-clamp-2">
                                            {item.description}
                                        </CardDescription>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-8">
                    <Link href="/news" className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-medium py-2 px-4 rounded-md transition-colors">
                        Читать новости
                    </Link>
                </div>
            </div>
        </section>
    );
}