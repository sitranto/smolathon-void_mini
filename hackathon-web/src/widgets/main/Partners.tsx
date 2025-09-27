"use client";

import {Card, CardContent, CardHeader, CardTitle} from "@/ui/Card";
import Button from "@/ui/Button";
import {ExternalLink} from "lucide-react";
import Image from "next/image";

const partners = [
    {
        id: 1,
        name: "Правительство Смоленской области",
        description: "Исполнительный орган государственной власти Смоленской области",
        website: "https://admin-smolensk.ru",
        logo: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=200&h=100&fit=crop&crop=center",
        category: "Государственные органы"
    },
    {
        id: 2,
        name: "Администрация города Смоленска",
        description: "Исполнительно-распорядительный орган местного самоуправления",
        website: "https://www.smoladmin.ru/",
        logo: "https://images.unsplash.com/photo-1532622785990-d2c36a76f5a6?w=200&h=100&fit=crop&crop=center",
        category: "Муниципальные органы"
    },
    {
        id: 4,
        name: "Главное Управление ЦОДД г. Москвы",
        description: "Государственное учреждение «Центр организации дорожного движения Правительства Москвы»",
        website: "https://67.xn--b1aew.xn--p1ai/",
        logo: "https://images.unsplash.com/photo-1581922819941-6ab31ab79afc?w=200&h=100&fit=crop&crop=center",
        category: "Профильные организации"
    }
];

export function PartnersSection() {
    return (
        <section id="partners" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">
                        Наши партнёры
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Мы сотрудничаем с ведущими государственными и общественными организациями
                        для обеспечения безопасности и эффективности дорожного движения
                    </p>
                </div>

                {/* Partners Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {partners.map((partner) => (
                        <Card key={partner.id} className="group hover:shadow-lg transition-all duration-300">
                            <CardHeader className="pb-4">
                                <div className="w-full h-24 bg-gray-100 rounded-lg mb-4 overflow-hidden">
                                    <Image
                                        src={partner.logo}
                                        alt={`Логотип ${partner.name}`}
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <CardTitle className="text-lg line-clamp-2 group-hover:text-primary transition-colors">
                                    {partner.name}
                                </CardTitle>
                                <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md inline-block">
                                    {partner.category}
                                </div>
                            </CardHeader>

                            <CardContent className={"flex-1 flex-col flex justify-between"}>
                                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                                    {partner.description}
                                </p>

                                {partner.website !== "#" && (
                                    <Button
                                        type={"button"}
                                        className="w-full flex justify-center p-2 bg-primary hover:bg-primary"
                                        onClick={() => window.open(partner.website, '_blank')}
                                    >
                                        <div className="flex items-center">
                                            Официальный сайт
                                            <ExternalLink className="w-3 h-3 ml-2"/>
                                        </div>
                                    </Button>
                                )}

                                {partner.website === "#" && (
                                    <div className="text-center text-sm text-gray-400">
                                        Информация уточняется
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Partnership Benefits */}
                <Card className="mt-12 bg-primary text-white">
                    <CardContent className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 className="text-2xl mb-4">
                                    Стать партнёром ЦОДД
                                </h3>
                                <p className="text-primary-foreground/90 mb-6">
                                    Мы открыты для сотрудничества с организациями, заинтересованными
                                    в развитии транспортной инфраструктуры и повышении безопасности
                                    дорожного движения в Смоленской области.
                                </p>
                                <ul className="space-y-2 text-primary-foreground/90">
                                    <li className="flex items-center">
                                        <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                        Совместные проекты и инициативы
                                    </li>
                                    <li className="flex items-center">
                                        <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                        Обмен передовым опытом
                                    </li>
                                    <li className="flex items-center">
                                        <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                                        Участие в тендерах и конкурсах
                                    </li>
                                </ul>
                            </div>

                            <div className="text-center lg:text-right">
                                <Button type={"button"} className="mb-4" onClick={() => window.open('mailto:codd@smolensk.ru', '_blank')}>
                                    <div className="flex items-center">
                                        Предложить сотрудничество
                                        <ExternalLink className="w-4 h-4 ml-2"/>
                                    </div>
                                </Button>
                                <div className="text-sm text-primary-foreground/80">
                                    <p>Контакт для партнёров:</p>
                                    <p>partnership@codd-smolensk.ru</p>
                                    <p>+7 (4812) 38-XX-XX (доб. 150)</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}