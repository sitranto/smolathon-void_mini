'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/Card";
import Button from "@/ui/Button";
import {
    Car,
    MapPin,
    FileText,
    ArrowRight
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const services = [
    {
        icon: Car,
        title: "Вызов эвакуатора",
        description: "Вы можете вызвать эвакуатора и выбрать его маршрут в нашем сервисе",
        image: "/services/callEvo.png"
    },
    {
        icon: MapPin,
        title: "Аренда автовышки",
        description: "Вы можете арендовать автовышку в нашем сервисе",
        image: "/services/autoScrapper.png"
    },
    /*{
        icon: Camera,
        title: "Видеомониторинг",
        description: "Система видеонаблюдения за дорожным движением и нарушениями ПДД",
        image: "/services/video.png"},*/
    {
        icon: FileText,
        title: "Разработка проектно-сметной документации для строительства светофорных объектов",
        description: "Согласование установки и изменения дорожных знаков и разметки",
        image: "/services/devDoc.png"
    }
];

export function ServicesSection() {
    return (
        <section id="services" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Наши услуги
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Комплексное управление дорожным движением и обеспечение безопасности
                        на дорогах Смоленска
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden !border-gray-300 !flex !flex-col">
                            <div className="relative h-48 overflow-hidden">
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    width={600}
                                    height={400}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300" />
                                <div className="absolute top-4 left-4">
                                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                                        <service.icon className="w-6 h-6 text-primary" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-between p-6"> {/* ← добавил p-6 здесь */}
                                <CardHeader>
                                    <CardTitle className="group-hover:text-primary transition-colors">
                                        {service.title}
                                    </CardTitle>
                                    <CardDescription className="text-gray-600">
                                        {service.description}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="pt-0 mt-auto">
                                    <Button type={"button"} onClick={() => {}} className="p-2 h-auto bg-white !text-black group-hover:!text-primary">
                                        <div className="flex items-center justify-center">
                                            Подробнее
                                            <ArrowRight className="w-4 h-4 ml-3 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                    </Button>
                                </CardContent>
                            </div>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link href="/services" className="inline-block bg-primary hover:bg-primary/90 text-white font-medium py-3 px-5 rounded-md transition-colors">
                        Все услуги
                    </Link>
                </div>
            </div>
        </section>
    );
}