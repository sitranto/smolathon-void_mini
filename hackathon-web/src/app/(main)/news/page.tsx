"use client";

import {useState, useEffect, useRef} from "react";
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
import Image from "next/image";

const featuredNews = {
    id: 1,
    title: "Запуск новой системы интеллектуального управления трафиком в Смоленске",
    description: "ЦОДД Смоленска внедрил передовую систему ИИ для оптимизации дорожного движения, которая позволит сократить пробки на 30% и повысить безопасность на дорогах города.",
    content: "Центр организации дорожного движения Смоленска завершил масштабный проект по внедрению системы искусственного интеллекта для управления транспортными потоками. Новая система анализирует данные с 156 камер видеонаблюдения в режиме реального времени и автоматически адаптирует работу светофоров к текущей дорожной ситуации.\n\nИнновационное решение базируется на алгоритмах машинного обучения, которые способны предсказывать транспортные потоки на основе исторических данных, погодных условий и особых событий в городе. Это позволяет снизить время ожидания на перекрестках и оптимизировать движение общественного транспорта.\n\nПилотный запуск показал впечатляющие результаты: среднее время в пути сократилось на 25%, а количество заторов уменьшилось на 30%. Система также способствует снижению выбросов CO2 за счет более плавного движения транспорта.",
    date: "2024-12-20",
    author: "Пресс-служба ЦОДД",
    category: "Технологии",
    views: 2847,
    image: "/News/lastNews.png",
    featured: true
};

const newsItems = [
    {
        id: 2,
        title: "Установлены новые камеры видеофиксации на проспекте Гагарина",
        description: "Для повышения безопасности дорожного движения установлено дополнительное оборудование видеомониторинга.",
        content: "На проспекте Гагарина в Смоленске установлены 8 новых камер видеофиксации нарушений правил дорожного движения. Современное оборудование способно фиксировать превышения скорости, проезд на красный свет, нарушения правил остановки и стоянки.\n\nКамеры оснащены технологией распознавания номерных знаков и способны работать в любых погодных условиях, включая туман, дождь и снег. Система интегрирована с общегородской базой данных нарушений.\n\nУстановка дополнительного оборудования является частью программы 'Безопасный город' и направлена на снижение количества ДТП на одном из самых загруженных участков дорожной сети Смоленска.",
        date: "2024-12-18",
        author: "Технический отдел",
        category: "Инфраструктура",
        views: 1523,
        image: "/News/secondNews.png",
    },
    {
        id: 3,
        title: "Изменения в схеме движения на улице Ленина",
        description: "С 25 декабря вводятся временные изменения в организации движения в связи с ремонтными работами.",
        content: "В связи с проведением плановых ремонтных работ на участке улицы Ленина от площади Победы до улицы Докучаева с 25 декабря вводятся временные изменения в схеме организации дорожного движения.\n\nДвижение транспорта будет организовано по одной полосе в каждом направлении. Для объезда рекомендуется использовать улицы Кашена и Дзержинского. Общественный транспорт будет следовать по измененным маршрутам.\n\nРаботы планируется завершить к 15 января. Просим водителей проявить терпение и заранее планировать маршруты с учетом возможных задержек.",
        date: "2024-12-15",
        author: "Отдел планирования",
        category: "Изменения",
        views: 3241,
        image: "/News/thirdNews.png",
    },
    {
        id: 4,
        title: "Снижение количества ДТП на 15% благодаря новым мерам безопасности",
        description: "Анализ статистики показал положительную динамику в сфере безопасности дорожного движения.",
        content: "По итогам 11 месяцев 2024 года в Смоленске зафиксировано снижение количества дорожно-транспортных происшествий на 15% по сравнению с аналогичным периодом прошлого года.\n\nПоложительная динамика связана с комплексом мер, принятых ЦОДД: установкой дополнительных камер видеофиксации, оптимизацией работы светофоров, улучшением дорожной разметки и знаков.\n\nОсобенно значительное снижение наблюдается в категории ДТП с участием пешеходов - на 22%. Это результат установки дополнительных пешеходных светофоров и улучшения освещения переходов.",
        date: "2024-12-12",
        author: "Аналитический отдел",
        category: "Статистика",
        views: 1876,
        image: "/News/fortyNews.png",
    },
    {
        id: 5,
        title: "Модернизация светофорного комплекса на главных перекрестках города",
        description: "Завершены работы по обновлению светофорного оборудования на 12 ключевых перекрестках.",
        content: "ЦОДД Смоленска завершил масштабную программу модернизации светофорного оборудования на 12 ключевых перекрестках города. Установлены современные LED-светофоры с увеличенной яркостью и улучшенной видимостью.\n\nНовое оборудование потребляет на 70% меньше электроэнергии и имеет срок службы до 10 лет. Светофоры оснащены системой дистанционного мониторинга, что позволяет оперативно выявлять и устранять неисправности.\n\nВ рамках модернизации также обновлены контроллеры управления, что дает возможность более гибко настраивать режимы работы светофоров в зависимости от времени суток и дня недели.",
        date: "2024-12-10",
        author: "Технический отдел",
        category: "Модернизация",
        views: 2156,
        image: "/News/fiftyNews.png",
    },
    {
        id: 6,
        title: "Внедрение системы экологического мониторинга транспорта",
        description: "Новая система будет отслеживать выбросы автотранспорта и способствовать улучшению экологии города.",
        content: "В Смоленске запущена пилотная программа экологического мониторинга транспорта. Система включает датчики качества воздуха, установленные на основных транспортных артериях, и аналитическую платформу для обработки данных.\n\nТехнология позволяет в режиме реального времени отслеживать уровень загрязнения воздуха от автотранспорта и принимать оперативные меры по его снижению. При превышении допустимых норм система может автоматически изменять режимы работы светофоров для оптимизации потоков.\n\nДанные мониторинга будут использоваться для разработки экологически ориентированных маршрутов и зон с ограниченным движением транспорта.",
        date: "2024-12-08",
        author: "Экологический отдел",
        category: "Экология",
        views: 1432,
        image: "/News/sixtyNews.png",
    },
    {
        id: 7,
        title: "Расширение зоны платной парковки в центре города",
        description: "С нового года платная парковка будет действовать на дополнительных улицах центральной части Смоленска.",
        content: "С 1 января 2025 года зона платной парковки в центре Смоленска будет расширена на улицы Глинки, Октябрьской революции и части улицы Кашена. Решение принято для улучшения доступности парковочных мест и стимулирования использования общественного транспорта.\n\nСтоимость парковки составит 25 рублей за час в рабочие дни с 8:00 до 20:00. В выходные и праздничные дни парковка остается бесплатной. Первые 15 минут предоставляются бесплатно для краткосрочных остановок.\n\nДля оплаты можно использовать мобильное приложение 'Смоленск Парковки', паркоматы или SMS-сообщения. Льготы действуют для инвалидов и многодетных семей.",
        date: "2024-12-05",
        author: "Отдел парковок",
        category: "Парковка",
        views: 2893,
        image: "/News/seventyNews.png",
    },
    {
        id: 8,
        title: "Цифровая трансформация дорожной инфраструктуры: новые технологии в действии",
        description: "Статья о том, как современные технологии меняют подход к управлению дорожным движением в Смоленске.",
        content: "Цифровая трансформация дорожной инфраструктуры Смоленска набирает обороты. За последний год ЦОДД внедрил ряд инновационных решений, которые кардинально изменили подход к управлению транспортными потоками.\n\nОснову новой системы составляет интеллектуальная платформа, объединяющая данные от более чем 200 датчиков и камер, распределенных по всему городу. Искусственный интеллект анализирует эту информацию и принимает решения об оптимальных режимах работы светофоров.\n\nОсобое внимание уделяется интеграции с системами общественного транспорта. Новая технология позволяет предоставлять автобусам 'зеленую волну', что сокращает время в пути и повышает привлекательность общественного транспорта для горожан.\n\nВ планах на 2025 год - запуск мобильного приложения для водителей с функциями прогнозирования пробок и рекомендации оптимальных маршрутов в режиме реального времени.",
        date: "2024-12-01",
        author: "Главный инженер ЦОДД",
        category: "Статьи",
        views: 3456,
        image: "/News/eightyNews.png",
    },
    {
        id: 9,
        title: "Безопасность пешеходов: комплексный подход к защите участников дорожного движения",
        description: "Аналитическая статья о мерах, принимаемых для повышения безопасности пешеходов в городской среде.",
        content: "Безопасность пешеходов остается одним из приоритетных направлений работы ЦОДД Смоленска. В этом году был реализован комплекс мер, направленных на создание безопасной городской среды для всех участников дорожного движения.\n\nВ рамках программы 'Безопасный переход' было модернизировано 45 пешеходных переходов. Установлены новые светодиодные указатели, улучшено освещение, обновлена разметка с использованием светоотражающих материалов.\n\nОсобое внимание уделяется переходам возле школ и детских садов. Здесь установлены дополнительные предупреждающие знаки с мигающими светодиодами, действующие в часы наибольшей активности детей.\n\nВнедрена система 'умных' пешеходных светофоров, которые адаптируют время работы в зависимости от количества ожидающих пешеходов. Это особенно важно для людей с ограниченными возможностями передвижения.\n\nРезультаты работы впечатляют: количество ДТП с участием пешеходов сократилось на 22%, что является лучшим показателем среди городов Центрального федерального округа.",
        date: "2024-11-28",
        author: "Специалист по безопасности движения",
        category: "Статьи",
        views: 2234,
        image: "/News/ninghtyNews.png",
    }
];

const categories = [
    { name: "Все новости", count: 26 },
    { name: "Технологии", count: 8 },
    { name: "Инфраструктура", count: 6 },
    { name: "Изменения", count: 4 },
    { name: "Статистика", count: 3 },
    { name: "Модернизация", count: 2 },
    { name: "Экология", count: 1 },
    { name: "Статьи", count: 2 }
];

export default function NewsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Все новости");
    const [selectedNews, setSelectedNews] = useState<typeof featuredNews | typeof newsItems[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const newsPerPage = 6;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('ru-RU', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    // Фильтрация новостей
    const allFilteredNews = newsItems.filter(news => {
        const matchesSearch = news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            news.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === "Все новости" || news.category === selectedCategory;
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
                                src="/News/mainPicture.png"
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
                                    src={featuredNews.image}
                                    alt={featuredNews.title}
                                    width={800}
                                    height={600}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 left-4">
                                    <Badge className="bg-primary text-white">Последняя новость</Badge>
                                </div>
                            </div>
                            <div className="p-8 lg:p-12">
                                <div className="flex items-center space-x-4 mb-4">
                                    <Badge variant="secondary">{featuredNews.category}</Badge>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <Calendar className="w-4 h-4"/>
                                        <span>{formatDate(featuredNews.date)}</span>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {featuredNews.title}
                                </h3>

                                <p className="text-gray-600 mb-6">
                                    {featuredNews.description}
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
                                        onChange={(e: any) => setSearchTerm(e.target.value)}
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
                                                src={news.image}
                                                alt={news.title}
                                                width={800}
                                                height={600}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            />
                                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
                                            <div className="absolute top-4 left-4">
                                                <Badge className="bg-white/90 text-gray-900">{news.category}</Badge>
                                            </div>
                                        </div>

                                        <CardHeader className="p-4 flex-1">
                                            <div className="flex items-center space-x-2 mb-2 text-sm text-gray-600">
                                                <Calendar className="w-4 h-4" />
                                                <span>{formatDate(news.date)}</span>
                                            </div>
                                            <CardTitle className="group-hover:text-primary transition-colors line-clamp-2 h-12">
                                                {news.title}
                                            </CardTitle>
                                            <CardDescription className="line-clamp-3 mt-2 h-16">
                                                {news.description}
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
                                        src={selectedNews.image}
                                        alt={selectedNews.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/30"/>
                                    <div className="absolute bottom-4 left-6 right-6">
                                        <Badge className="mb-2">{selectedNews.category}</Badge>
                                        <DialogTitle className="text-white text-2xl">
                                            {selectedNews.title}
                                        </DialogTitle>
                                    </div>
                                </div>
                                <DialogDescription className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                                    <Calendar className="w-4 h-4"/>
                                    <span>{formatDate(selectedNews.date)}</span>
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