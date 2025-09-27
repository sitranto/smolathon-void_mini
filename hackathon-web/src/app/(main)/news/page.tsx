"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/Card";
import Button from "@/ui/Button";
import { Badge } from "@/ui/Badge";
import { Input } from "@/ui/Input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/Dialog";
import {
    Calendar,
    ArrowRight,
    Search,
    Filter,
    Bookmark
} from "lucide-react";
import {useState, useEffect, useRef} from "react";
import Image from "next/image";
import {getNews} from "@/api/services/materialService/service";
import {MaterialModel} from "@/types/main";

export default function NewsPage() {
    const [newsItems, setNewsItems] = useState<MaterialModel[]>([]);
    const [categories, setCategories] = useState<{ name: string, count: number }[]>([]);
    const [featuredNews, setFeaturedNews] = useState<MaterialModel>();
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Все новости");
    const [selectedNews, setSelectedNews] = useState<typeof featuredNews | typeof newsItems[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const newsPerPage = 6;

    useEffect(() => {
        getNews().then((res) => {
            setNewsItems(res);
            setFeaturedNews(res[0]);
        });
    }, [])

    useEffect(() => {
        if (newsItems.length === 0) {
            setCategories([{ name: "Все новости", count: 0 }]);
            return;
        }

        // Подсчёт категорий
        const categoryCount: Record<string, number> = {};

        newsItems.forEach((item) => {
            const tagName = item.tag?.name || 'Без категории'; // на случай, если tag.name отсутствует
            categoryCount[tagName] = (categoryCount[tagName] || 0) + 1;
        });

        // Преобразуем в массив
        const dynamicCategories = Object.entries(categoryCount).map(([name, count]) => ({
            name,
            count,
        }));

        // Добавляем "Все новости" в начало
        const allNewsCategory = { name: "Все новости", count: newsItems.length };

        setCategories([allNewsCategory, ...dynamicCategories]);
    }, [newsItems]);

    const formatDate = (dateString?: string) => {
        if (dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('ru-RU', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
    };

    const allFilteredNews = newsItems.filter(news => {
        const matchesSearch = news.title!.toLowerCase().includes(searchTerm.toLowerCase()) ||
            news.preview!.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "Все новости" || news.tag.name === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    // Расчет общего числа страниц
    const totalPages = Math.ceil(allFilteredNews.length / newsPerPage);

    // Получение новостей для текущей страницы
    const paginatedNews = allFilteredNews.slice(
        (currentPage - 1) * newsPerPage,
        currentPage * newsPerPage
    );

    function goUp() {
        const newsList = document.getElementById('news-list');
        if (newsList) {
            // Вариант 1: плавная прокрутка к началу блока
            newsList.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
    }

    const hasMounted = useRef(false);

// Сброс на 1-ю страницу при изменении фильтра
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedCategory]);

// Прокрутка к началу списка новостей ПОСЛЕ первой загрузки
    useEffect(() => {
        if (hasMounted.current) {
            goUp();
        } else {
            hasMounted.current = true;
        }
    }, [searchTerm, selectedCategory, currentPage]);

    const handleReadNews = (news: typeof newsItems[0] | typeof featuredNews) => {
        setSelectedNews(news);
        setIsModalOpen(true);
    };

    return (
        <main className="pt-0">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Badge className="mb-4">Новости и события</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Актуальные новости ЦОДД Смоленска
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Следите за последними событиями в сфере организации дорожного движения,
                                новыми технологиями, изменениями в правилах и модернизацией
                                транспортной инфраструктуры города.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button type="button" className="bg-primary hover:bg-primary/90 py-1 px-1.5">
                                    <div className={"items-center flex"}>
                                        <Bookmark className="w-4 h-4 mr-2"/>
                                        Подписаться на новости
                                    </div>
                                </Button>
                            </div>
                        </div>
                        <div className="relative">
                            <Image
                                src="/news/mainPicture.png"
                                alt="Новости ЦОДД"
                                width={800}
                                height={600}
                                className="w-full h-96 object-cover rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured News */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Последняя новость
                        </h2>
                    </div>

                    <Card className="overflow-hidden shadow-2xl border-primary/20">
                        <div className="grid lg:grid-cols-2">
                            <div className="relative h-64 lg:h-auto">
                                 <Image
                                    src={`https://188.134.69.242:8000/picture/${featuredNews?.pictureId}`}
                                    alt={featuredNews?.title || "Изображение"}
                                    width={400}
                                    height={400}
                                    className=" object-cover"
                                    unoptimized
                                />
                                <div className="absolute top-4 left-4">
                                    <Badge className="bg-primary text-white">Последняя новость</Badge>
                                </div>
                            </div>
                            <div className="p-8 lg:p-12">
                                <div className="flex items-center space-x-4 mb-4">
                                    <Badge variant="secondary">{featuredNews?.tag.name}</Badge>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <Calendar className="w-4 h-4"/>
                                        <span>{formatDate(featuredNews?.createdDate)}</span>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {featuredNews?.title}
                                </h3>

                                <p className="text-gray-600 mb-6">
                                    {featuredNews?.preview}
                                </p>

                                <Button
                                    type="button"
                                    className="bg-primary hover:bg-primary/90 py-1 px-1.5"
                                    onClick={() => handleReadNews(featuredNews)}
                                >
                                    <div className={"items-center flex"}>
                                        Читать полностью
                                        <ArrowRight className="w-4 h-4 ml-2"/>
                                    </div>
                                </Button>
                            </div>
                        </div>
                    </Card>
                </div>
            </section>

            {/* News Grid */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="sticky top-8">
                                <CardHeader>
                                    <CardTitle className="flex items-center space-x-2">
                                        <Filter className="w-5 h-5"/>
                                        <span>Категории</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {categories.map((category, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedCategory(category.name)}
                                                className={`w-full flex items-center justify-between p-2 text-left hover:bg-gray-50 rounded-lg transition-colors ${
                                                    selectedCategory === category.name ? 'bg-primary/10 text-primary' : ''
                                                }`}
                                            >
                                                <span className="text-gray-700">{category.name}</span>
                                                <Badge variant="secondary" className="text-xs">
                                                    {category.count}
                                                </Badge>
                                            </button>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* News List */}
                        <div className="lg:col-span-3" id="news-list">
                            <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
                                <h2 className="text-2xl font-bold text-gray-900">Все новости</h2>
                                <div className="relative w-full md:w-64">
                                    <Search
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                                    <Input
                                        placeholder="Поиск новостей..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-8">
                                {paginatedNews.map((news) => (
                                    <Card
                                        key={news.id}
                                        className="group hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-[420px]"
                                    >
                                        <div className="relative h-58 overflow-hidden">
                                            <Image
                                                src={`https://188.134.69.242:8000/picture/${news.pictureId}`}
                                                alt={news.title || "Изображение"}
                                                width={800}
                                                height={600}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                unoptimized
                                            />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                                            <div className="absolute top-4 left-4">
                                                <Badge className="bg-white/90 text-gray-900">
                                                    {news.tag.name}
                                                </Badge>
                                            </div>
                                        </div>

                                        <CardHeader className="p-4 flex-1">
                                            <div className="flex items-center space-x-2 mb-2 text-sm text-gray-600">
                                                <Calendar className="w-4 h-4" />
                                                <span>{formatDate(news.createdDate)}</span>
                                            </div>
                                            <CardTitle className="group-hover:text-primary transition-colors line-clamp-2 h-12">
                                                {news.title}
                                            </CardTitle>
                                            <CardDescription className="line-clamp-3 mt-2 h-16">
                                                {news.preview}
                                            </CardDescription>
                                        </CardHeader>

                                        <CardContent className="p-4 pt-0">
                                            <div className="flex justify-end">
                                                <Button
                                                    type="button"
                                                    className="bg-white group-hover:!text-primary !text-black px-1.5 py-1 hover:bg-gray-200"
                                                    onClick={() => handleReadNews(news)}
                                                >
                                                    <div className={"flex items-center space-x-2"}>
                                                        Читать
                                                        <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                                    </div>
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>

                            {allFilteredNews.length === 0 && (
                                <div className="text-center py-12">
                                    <Search className="w-16 h-16 text-gray-300 mx-auto mb-4"/>
                                    <h3 className="text-lg mb-2 text-gray-900">Новости не найдены</h3>
                                    <p className="text-gray-600">
                                        Попробуйте изменить параметры поиска или выбрать другую категорию
                                    </p>
                                </div>
                            )}

                            {/* Pagination */}
                            {allFilteredNews.length > 0 && (
                                <div className="flex justify-center mt-12">
                                    <div className="flex items-center space-x-2">
                                        <Button
                                            type="button"
                                            className={`py-2 px-3.5 !bg-white !border-1 !border-border !text-black ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            onClick={() => {
                                                setCurrentPage(prev => Math.max(prev - 1, 1))
                                                goUp()
                                            }}
                                            disabled={currentPage === 1}
                                        >
                                            Предыдущая
                                        </Button>

                                        {[...Array(totalPages)].map((_, i) => {
                                            const pageNum = i + 1;
                                            return (
                                                <Button
                                                    key={pageNum}
                                                    type="button"
                                                    className={`py-2 px-4  ${currentPage === pageNum ? '!bg-primary !text-white' : '!border-1 !border-border !bg-white !text-black'}`}
                                                    onClick={() => {
                                                        setCurrentPage(pageNum)
                                                        goUp()
                                                    }}
                                                >
                                                    {pageNum}
                                                </Button>
                                            );
                                        })}

                                        <Button
                                            type="button"
                                            className={`py-2 px-3.5 !bg-white !border-1 !border-border !text-black ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                                            onClick={() => {
                                                setCurrentPage(prev => Math.min(prev + 1, totalPages))
                                                goUp()
                                            }}
                                            disabled={currentPage === totalPages}
                                        >
                                            Следующая
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Subscription */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <Card className="bg-primary text-white">
                        <CardContent className="p-12 text-center">
                            <h2 className="text-3xl font-bold mb-4">
                                Подпишитесь на новости ЦОДД
                            </h2>
                            <p className="text-lg mb-8 opacity-90">
                                Получайте актуальную информацию о дорожной ситуации и новых услугах
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Ваш email"
                                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 !border-2 border-white"
                                />
                                <Button type="button" className={"!bg-white !text-black text-md px-4"}>
                                    Подписаться
                                </Button>
                            </div>
                            <p className="text-sm opacity-75 mt-4">
                                Мы не передаем ваши данные третьим лицам и не рассылаем спам
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Modal for reading news */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    {selectedNews && (
                        <>
                            <DialogHeader>
                                <div className="relative h-48 -mx-6 -mt-6 mb-6">
                                     <Image
                                        src={`https://188.134.69.242:8000/picture/${selectedNews.pictureId}`}
                                        width={800}
                                        height={600}
                                        alt={selectedNews.title || "Изображение"}
                                        className="w-full h-full object-cover"
                                        unoptimized
                                    />
                                    <div className="absolute inset-0 bg-black/30"/>
                                    <div className="absolute bottom-4 left-6 right-6">
                                        <Badge className="mb-2">{selectedNews.tag.name}</Badge>
                                        <DialogTitle className="text-white text-2xl">
                                            {selectedNews.title}
                                        </DialogTitle>
                                    </div>
                                </div>
                                <DialogDescription className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                                    <Calendar className="w-4 h-4"/>
                                    <span>{formatDate(selectedNews.createdDate)}</span>
                                </DialogDescription>
                            </DialogHeader>
                            <div className="prose prose-gray max-w-none">
                                <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                                    {selectedNews.content}
                                </div>
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </main>
    );
}