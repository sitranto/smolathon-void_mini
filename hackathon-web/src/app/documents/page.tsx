"use client";

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Badge} from "@/ui/Badge";
import {Input} from "@/ui/Input";
import Button from "@/ui/Button";
import {FileText, Download, Search, Calendar, Eye} from "lucide-react";
import {useState} from "react";
import Image from "next/image";

export default function Page() {
    const [searchTerm, setSearchTerm] = useState("");

    const documents = [
        {
            id: 1,
            title: "Правила дорожного движения Российской Федерации",
            description: "Официальный текст ПДД с последними изменениями",
            category: "Нормативные документы",
            date: "2024-01-15",
            size: "2.5 МБ",
            format: "PDF",
            downloads: 1250,
            isNew: true
        },
        {
            id: 2,
            title: "Схема организации дорожного движения в центре города",
            description: "Подробная схема с указанием всех дорожных знаков и разметки",
            category: "Схемы и планы",
            date: "2024-02-10",
            size: "5.8 МБ",
            format: "PDF",
            downloads: 890,
            isNew: false
        },
        {
            id: 3,
            title: "Отчет о состоянии дорожной инфраструктуры за 2023 год",
            description: "Аналитический отчет с статистикой и рекомендациями",
            category: "Отчеты",
            date: "2024-01-30",
            size: "4.2 МБ",
            format: "PDF",
            downloads: 645,
            isNew: false
        },
        {
            id: 4,
            title: "Техническое задание на установку светофоров",
            description: "Требования к установке и настройке светофорного оборудования",
            category: "Технические документы",
            date: "2024-02-20",
            size: "1.1 МБ",
            format: "DOCX",
            downloads: 234,
            isNew: true
        },
        {
            id: 5,
            title: "Регламент работы с нарушениями ПДД",
            description: "Порядок обработки и рассмотрения административных правонарушений",
            category: "Регламенты",
            date: "2024-01-05",
            size: "0.8 МБ",
            format: "PDF",
            downloads: 567,
            isNew: false
        },
        {
            id: 6,
            title: "План развития транспортной инфраструктуры на 2024-2026 гг.",
            description: "Стратегический документ по развитию дорожной сети",
            category: "Планы развития",
            date: "2024-02-25",
            size: "7.3 МБ",
            format: "PDF",
            downloads: 423,
            isNew: true
        },
        {
            id: 7,
            title: "Инструкция по эксплуатации дорожных знаков",
            description: "Руководство по установке, обслуживанию и замене дорожных знаков",
            category: "Инструкции",
            date: "2024-01-12",
            size: "3.4 МБ",
            format: "PDF",
            downloads: 312,
            isNew: false
        },
        {
            id: 8,
            title: "Статистика ДТП за I квартал 2024 года",
            description: "Аналитические данные о дорожно-транспортных происшествиях",
            category: "Статистика",
            date: "2024-02-28",
            size: "1.9 МБ",
            format: "XLSX",
            downloads: 178,
            isNew: true
        }
    ];

    const categories = [
        "Все категории",
        "Нормативные документы",
        "Схемы и планы",
        "Отчеты",
        "Технические документы",
        "Регламенты",
        "Планы развития",
        "Инструкции",
        "Статистика"
    ];

    const [selectedCategory, setSelectedCategory] = useState("Все категории");

    const filteredDocuments = documents.filter(doc => {
        const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "Все категории" || doc.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const getFormatColor = (format: string) => {
        switch (format) {
            case "PDF":
                return "bg-red-100 text-red-800";
            case "DOCX":
                return "bg-blue-100 text-blue-800";
            case "XLSX":
                return "bg-green-100 text-green-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <main className="pt-0">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Badge className="mb-4">Документы ЦОДД</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Официальные документы и материалы
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Официальные документы, регламенты, отчеты и другие материалы
                                Центра организации дорожного движения города Смоленска.
                            </p>
                        </div>
                        <div className="relative">
                            <Image
                                src="/Documents/mainPicture.png"
                                alt="Документы ЦОДД"
                                width={800}
                                height={600}
                                className="w-full h-96 object-cover rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-8">

                {/* Search and Filters */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                                    <Input
                                        placeholder="Поиск документов..."
                                        value={searchTerm}
                                        onChange={(e: any ) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                            <div className="lg:w-64">
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="w-full border-gray-300 p-2 border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                                >
                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Documents Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredDocuments.map((doc) => (
                        <Card key={doc.id} className="hover:shadow-lg transition-shadow !flex !flex-col">
                            <div className="flex-1 flex flex-col justify-between p-6">
                                <div>
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 min-w-0">
                                                <CardTitle className="text-lg line-clamp-2 mb-2">
                                                    {doc.title}
                                                    {doc.isNew && (
                                                        <Badge className="ml-2 bg-green-100 text-green-800">Новый</Badge>
                                                    )}
                                                </CardTitle>
                                                <CardDescription className="text-sm line-clamp-3">
                                                    {doc.description}
                                                </CardDescription>
                                            </div>
                                            <FileText className="w-8 h-8 text-gray-400 flex-shrink-0 ml-2"/>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-3 pt-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <Badge variant="outline">{doc.category}</Badge>
                                            <Badge className={getFormatColor(doc.format)}>
                                                {doc.format}
                                            </Badge>
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-4 h-4 mr-2"/>
                                            <span>{doc.date}</span>
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600">
                                            <span>Размер: {doc.size}</span>
                                        </div>
                                    </CardContent>
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button type="button" className="flex-1">
                                        <div className="flex items-center justify-center">
                                            <Eye className="w-4 h-4 mr-2"/>
                                            Просмотр
                                        </div>
                                    </Button>
                                    <Button type="button" className="flex-1">
                                        <div className="flex items-center justify-center">
                                            <Download className="w-4 h-4 mr-2"/>
                                            Скачать
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {filteredDocuments.length === 0 && (
                    <div className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4"/>
                        <h3 className="text-lg mb-2 text-gray-900">Документы не найдены</h3>
                        <p className="text-gray-600">
                            Попробуйте изменить параметры поиска или выбрать другую категорию
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}