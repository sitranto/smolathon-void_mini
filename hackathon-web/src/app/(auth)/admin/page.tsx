"use client";

import {useEffect, useState} from 'react';
import {Button} from '@/ui/Button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/ui/Tabs';
import {
    LogOut,
    FileText,
    Users,
    Settings,
    Upload,
    Download,
    Navigation,
    TrendingUp,
    Shield,
    Activity, MapIcon
} from 'lucide-react';
import {StatisticsPage} from '@/widgets/auth/StatisticsPage';
import {AboutEditor} from '@/widgets/auth/AboutEditor';
import {VacanciesEditor} from "@/widgets/auth/VacancyEditor";
import {ContactsEditor} from "@/widgets/auth/ContactsEditor";
import {NewsEditor} from "@/widgets/auth/NewsEditor";
import {ProjectsEditor} from "@/widgets/auth/ProjectEditor";
import {DocumentsEditor} from "@/widgets/auth/DocumentEditor";
import {AnalyticsReports} from "@/widgets/auth/AnalyticsReports";
import {redirect, useRouter} from "next/navigation";
import {DataImportExport} from "@/widgets/auth/DataImportExport";
import {TrafficRegistry} from "@/widgets/auth/TrafficRegistry";

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [isMobile, setIsMobile] = useState(false);
    const {replace} = useRouter();

    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);
        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    const stats = [
        {label: 'Всего новостей', value: '156', change: '+12', icon: FileText, color: 'bg-blue-500'},
        {label: 'Светофорных объектов', value: '342', change: '+8', icon: Navigation, color: 'bg-yellow-500'},
        {label: 'Системных уведомлений', value: '7', change: '-2', icon: Shield, color: 'bg-orange-500'}
    ];

    const recentActivities = [
        {action: 'Импорт данных статистики', user: 'Администратор', time: '10 минут назад', type: 'import'},
        {action: 'Обновление реестра светофоров', user: 'Администратор', time: '25 минут назад', type: 'update'},
        {action: 'Экспорт отчета по эвакуациям', user: 'Администратор', time: '1 час назад', type: 'export'},
        {action: 'Добавление нового пользователя', user: 'Администратор', time: '2 часа назад', type: 'user'},
        {action: 'Создание резервной копии', user: 'Система', time: '4 часа назад', type: 'system'}
    ];

    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'import':
                return Upload;
            case 'export':
                return Download;
            case 'update':
                return Settings;
            case 'user':
                return Users;
            case 'system':
                return Shield;
            default:
                return Activity;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Admin Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <Shield className="h-5 w-5 text-white"/>
                            </div>
                            <div>
                                <h1 className="text-lg font-semibold text-gray-900">Админ панель</h1>
                                <p className="text-sm text-gray-600">ЦОДД Смоленск</p>
                            </div>
                        </div>

                        <div className={"space-x-2"}>
                            <Button
                                type="button"
                                onClick={() => {
                                    const token = document.cookie
                                        .split('; ')
                                        .find(row => row.startsWith('token='))
                                        ?.split('=')[1];

                                    if (token) {
                                        document.cookie = `token=${token}; path=/; SameSite=Lax`;
                                    }

                                    redirect("https://map.void-inc.ru");
                                }}
                                className="!border !border-border !bg-white !text-black hover:!bg-gray-200 py-1.5 px-2.5"
                            >
                                <div className="flex items-center justify-center">
                                    <MapIcon className="h-4 w-4" />
                                    {!isMobile && <span className="ml-2">Анализ потоков</span>}
                                </div>
                            </Button>

                            <Button
                                type="button"
                                onClick={() => {
                                    document.cookie = `token=; path=/`;
                                    replace('/');
                                }}
                                className="!border !border-border !bg-white !text-black hover:!bg-gray-200 py-1.5 px-2.5"
                            >
                                <div className="flex items-center justify-center">
                                    <LogOut className="h-4 w-4 mr-2"/>
                                    Выйти
                                </div>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    {/* Адаптивная навигация */}
                    <div className="mb-6">
                        {isMobile ? (
                            <select
                                value={activeTab}
                                onChange={(e) => setActiveTab(e.target.value)}
                                className="w-full p-2 text-black font-medium bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="overview">Обзор</option>
                                <option value="statistics">Статистика</option>
                                <option value="data">Данные</option>
                                <option value="registry">Реестры</option>
                                <option value="analytics">Аналитика</option>
                                <option value="content">Контент</option>
                            </select>
                        ) : (
                            <TabsList className="flex w-full bg-gray-200 rounded-full p-2 gap-2">
                                <TabsTrigger value="overview"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Обзор
                                </TabsTrigger>
                                <TabsTrigger value="statistics"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Статистика
                                </TabsTrigger>
                                <TabsTrigger value="data"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Данные
                                </TabsTrigger>
                                <TabsTrigger value="registry"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Реестры
                                </TabsTrigger>
                                <TabsTrigger value="analytics"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Аналитика
                                </TabsTrigger>
                                <TabsTrigger value="content"
                                             className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white">
                                    Контент
                                </TabsTrigger>
                            </TabsList>
                        )}
                    </div>

                    {/* Вкладки содержимого */}
                    <TabsContent value="statistics">
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900">Полная статистика системы</h2>
                            <div className="bg-white rounded-lg">
                                <StatisticsPage/>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="overview" className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Обзор системы</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {stats.map((stat, index) => {
                                    const Icon = stat.icon;
                                    return (
                                        <Card key={index}>
                                            <CardContent className="p-6">
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="text-sm text-gray-600">{stat.label}</p>
                                                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                                        <p className={`text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                                            {stat.change} за месяц
                                                        </p>
                                                    </div>
                                                    <div className={`p-3 rounded-lg ${stat.color}`}>
                                                        <Icon className="h-6 w-6 text-white"/>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Быстрые действия</CardTitle>
                                    <CardDescription>Основные административные функции</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button
                                        className="w-full !flex !justify-center py-1.5 px-2.5"
                                        type="button"
                                        onClick={() => setActiveTab('data')}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Upload className="h-4 w-4 mr-2"/>
                                            Импорт данных
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full !flex !justify-center py-1.5 px-2.5"
                                        type="button"
                                        onClick={() => setActiveTab('analytics')}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <TrendingUp className="h-4 w-4 mr-2"/>
                                            Создать отчет
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full !flex !justify-center py-1.5 px-2.5"
                                        type="button"
                                        onClick={() => setActiveTab('registry')}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Navigation className="h-4 w-4 mr-2"/>
                                            Управление реестрами
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full !flex !justify-center py-1.5 px-2.5"
                                        type="button"
                                        onClick={() => setActiveTab('settings')}
                                    >
                                        <div className="flex items-center space-x-3">
                                            <Settings className="h-4 w-4 mr-2"/>
                                            Системные настройки
                                        </div>
                                    </Button>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Последняя активность</CardTitle>
                                    <CardDescription>Недавние действия в системе</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentActivities.map((activity, index) => {
                                            const Icon = getActivityIcon(activity.type);
                                            return (
                                                <div key={index} className="flex items-center space-x-3">
                                                    <div className="p-2 bg-gray-100 rounded-lg">
                                                        <Icon className="h-4 w-4 text-gray-600"/>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-gray-900 truncate">
                                                            {activity.action}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {activity.user} • {activity.time}
                                                        </p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="data">
                        <DataImportExport/>
                    </TabsContent>

                    <TabsContent value="registry">
                        <TrafficRegistry/>
                    </TabsContent>

                    <TabsContent value="analytics">
                        <AnalyticsReports/>
                    </TabsContent>

                    <TabsContent value="content">
                        <div className="space-y-6">
                            <h2 className="text-2xl font-bold text-gray-900">Управление контентом</h2>
                            <Tabs defaultValue="about">
                                {isMobile ? (
                                    <select
                                        value={activeTab}
                                        onChange={(e) => setActiveTab(e.target.value)}
                                        className="w-full p-2 text-black font-medium bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="about">О ЦОДД</option>
                                        <option value="news">Новости</option>
                                        <option value="projects">Проекты</option>
                                        <option value="documents">Документы</option>
                                        <option value="vacancies">Вакансии</option>
                                        <option value="contacts">Контакты</option>
                                    </select>
                                ) : (
                                    <TabsList className="flex bg-gray-200 rounded-full p-2 gap-2">
                                        <TabsTrigger value="about"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >О ЦОДД</TabsTrigger>
                                        <TabsTrigger value="news"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >Новости</TabsTrigger>
                                        <TabsTrigger value="projects"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >Проекты</TabsTrigger>
                                        <TabsTrigger value="documents"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >Документы</TabsTrigger>
                                        <TabsTrigger value="vacancies"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >Вакансии</TabsTrigger>
                                        <TabsTrigger value="contacts"
                                                     className="min-w-max py-3.5 px-6 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                        >Контакты</TabsTrigger>
                                    </TabsList>
                                )}
                                <TabsContent value="about">
                                    <AboutEditor/>
                                </TabsContent>
                                <TabsContent value="news">
                                    <NewsEditor/>
                                </TabsContent>
                                <TabsContent value="projects">
                                    <ProjectsEditor/>
                                </TabsContent>
                                <TabsContent value="documents">
                                    <DocumentsEditor/>
                                </TabsContent>
                                <TabsContent value="vacancies">
                                    <VacanciesEditor/>
                                </TabsContent>
                                <TabsContent value="contacts">
                                    <ContactsEditor/>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}