"use client";

import {useEffect, useState} from 'react';
import {Button} from '@/ui/Button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/ui/Tabs';
import {
    LogOut,
    FileText,
    Newspaper,
    FolderOpen,
    Users,
    Edit3,
    Plus,
    Upload
} from 'lucide-react';
import {NewsEditor} from "@/widgets/auth/NewsEditor";
import {AboutEditor} from "@/widgets/auth/AboutEditor";
import {ProjectsEditor} from "@/widgets/auth/ProjectEditor";
import {VacanciesEditor} from "@/widgets/auth/VacancyEditor";
import {DocumentsEditor} from "@/widgets/auth/DocumentEditor";
import {ContactsEditor} from "@/widgets/auth/ContactsEditor";
import {useRouter} from "next/navigation";

export default function EditorDashboard() {
    const [activeTab, setActiveTab] = useState('overview');
    const [isMobile, setIsMobile] = useState(false);
    const { replace } = useRouter();

    // Определяем, мобильное ли устройство
    useEffect(() => {
        const checkIsMobile = () => {
            setIsMobile(window.innerWidth < 768); // md breakpoint
        };
        checkIsMobile();
        window.addEventListener('resize', checkIsMobile);
        return () => window.removeEventListener('resize', checkIsMobile);
    }, []);

    const stats = [
        {label: 'Всего новостей', value: '24', icon: Newspaper, color: 'bg-blue-500'},
        {label: 'Вакансий', value: '5', icon: Users, color: 'bg-green-500'},
        {label: 'Проектов', value: '12', icon: FolderOpen, color: 'bg-purple-500'},
        {label: 'Документов', value: '18', icon: FileText, color: 'bg-purple-600'},
        {label: 'Контактов', value: '8', icon: FileText, color: 'bg-orange-500'}
    ];

    const recentActivity = [
        {action: 'Обновлена новость', title: 'Новая система светофоров', time: '2 часа назад'},
        {action: 'Добавлен проект', title: 'Реконструкция ул. Ленина', time: '5 часов назад'},
        {action: 'Изменен текст', title: 'О ЦОДД - История', time: '1 день назад'},
        {action: 'Добавлена новость', title: 'Статистика за декабрь', time: '2 дня назад'}
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="flex items-center">
                            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center mr-3">
                                <Edit3 className="h-5 w-5 text-white"/>
                            </div>
                            <div>
                                <h1 className="text-xl font-semibold text-gray-900">Редактор ЦОДД</h1>
                                <p className="text-sm text-gray-500">Панель управления контентом</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Button type={"button"} onClick={() => {
                                document.cookie = `token=; path=/`;
                                replace('/');
                            }}
                                    className="mr-5 flex items-center py-1.5 px-3.5 border border-border !bg-white !text-black hover:!bg-gray-200">
                                <div className={"flex items-center"}>
                                    <LogOut className="h-4 w-4 mr-2"/>
                                    Выйти
                                </div>
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    {isMobile ? (
                        // Mobile: Select dropdown
                        <div className="mb-4">
                            <select
                                value={activeTab}
                                onChange={(e) => setActiveTab(e.target.value)}
                                className="w-full p-2 text-black font-medium bg-white border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            >
                                <option value="overview">Обзор</option>
                                <option value="news">Новости</option>
                                <option value="about">О ЦОДД</option>
                                <option value="projects">Проекты</option>
                                <option value="vacancies">Вакансии</option>
                                <option value="documents">Документы</option>
                                <option value="contacts">Контакты</option>
                            </select>
                        </div>
                    ) : (
                        // Desktop: Tabs
                        <div className="mb-4">
                            <TabsList className="flex w-full bg-gray-200 rounded-full p-2 gap-2">
                                <TabsTrigger
                                    value="overview"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Обзор
                                </TabsTrigger>
                                <TabsTrigger
                                    value="news"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Новости
                                </TabsTrigger>
                                <TabsTrigger
                                    value="about"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    О ЦОДД
                                </TabsTrigger>
                                <TabsTrigger
                                    value="projects"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Проекты
                                </TabsTrigger>
                                <TabsTrigger
                                    value="vacancies"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Вакансии
                                </TabsTrigger>
                                <TabsTrigger
                                    value="documents"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Документы
                                </TabsTrigger>
                                <TabsTrigger
                                    value="contacts"
                                    className="min-w-max py-3.5 px-8 text-sm font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                                >
                                    Контакты
                                </TabsTrigger>
                            </TabsList>
                        </div>
                    )}

                    <TabsContent value="overview" className="space-y-6">
                        {/* Statistics Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                            {stats.map((stat, index) => {
                                const Icon = stat.icon;
                                return (
                                    <Card key={index}>
                                        <CardContent className="p-6 flex justify-between align-center">
                                            <div className="flex items-center">
                                                <div className={`${stat.color} p-2 rounded-lg`}>
                                                    <Icon className="h-6 w-6 text-white"/>
                                                </div>
                                                <div className="ml-4">
                                                    <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                                                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>

                        {/* Recent Activity */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Последняя активность</CardTitle>
                                    <CardDescription>Недавние изменения контента</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {recentActivity.map((activity, index) => (
                                            <div key={index} className="flex items-start space-x-3">
                                                <div className="h-2 w-2 bg-primary rounded-full mt-2"></div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                                                    <p className="text-sm text-gray-500">{activity.title}</p>
                                                    <p className="text-xs text-gray-400">{activity.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Быстрые действия</CardTitle>
                                    <CardDescription>Часто используемые функции</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button
                                        className="w-full justify-start py-1.5 px-2.5"
                                        type={"button"}
                                        onClick={() => setActiveTab('news')}
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Plus className="h-4 w-4 mr-2"/>
                                            Добавить новость
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full justify-start py-1.5 px-2.5"
                                        type={"button"}
                                        onClick={() => setActiveTab('about')}
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Edit3 className="h-4 w-4 mr-2"/>
                                            Редактировать О ЦОДД
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full justify-start py-1.5 px-2.5"
                                        type={"button"}
                                        onClick={() => setActiveTab('projects')}
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <FolderOpen className="h-4 w-4 mr-2"/>
                                            Управление проектами
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full justify-start py-1.5 px-2.5"
                                        type={"button"}
                                        onClick={() => setActiveTab('vacancies')}
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Users className="h-4 w-4 mr-2"/>
                                            Управление вакансиями
                                        </div>
                                    </Button>
                                    <Button
                                        className="w-full justify-start py-1.5 px-2.5"
                                        type={"button"}
                                        onClick={() => setActiveTab('documents')}
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Upload className="h-4 w-4 mr-2"/>
                                            Управление документами
                                        </div>
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="news">
                        <NewsEditor/>
                    </TabsContent>

                    <TabsContent value="about">
                        <AboutEditor/>
                    </TabsContent>

                    <TabsContent value="projects">
                        <ProjectsEditor/>
                    </TabsContent>

                    <TabsContent value="vacancies">
                        <VacanciesEditor/>
                    </TabsContent>

                    <TabsContent value="documents">
                        <DocumentsEditor/>
                    </TabsContent>

                    <TabsContent value="contacts">
                        <ContactsEditor/>
                    </TabsContent>
                </Tabs>
            </main>
        </div>
    );
}