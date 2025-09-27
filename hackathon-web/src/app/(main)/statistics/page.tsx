"use client";

import {useState, useMemo} from 'react';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Badge} from "@/ui/Badge";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/Tabs";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/Select";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/Table";
<<<<<<< HEAD:hackathon-web/src/app/(main)/statistics/page.tsx
import {
     Camera, AlertTriangle, FileText, Users
} from "lucide-react";
=======
import {Download, Camera, AlertTriangle, FileText, Users} from "lucide-react";
>>>>>>> b20311d98d125f9af69357b5a61850dcc7b62fe1:hackathon-web/src/app/statistics/page.tsx
import Image from "next/image";

// Simplified data structures
const violationsData2024 = [
    {month: 'Янв', violations: 22450, fines: 18200, fineAmount: 19525000, collected: 8736500},
    {month: 'Фев', violations: 21850, fines: 17950, fineAmount: 18975000, collected: 8548750},
    {month: 'Мар', violations: 24120, fines: 19350, fineAmount: 20580000, collected: 9261000},
    {month: 'Апр', violations: 25630, fines: 20100, fineAmount: 21450000, collected: 9652500},
    {month: 'Май', violations: 27200, fines: 21800, fineAmount: 23100000, collected: 10395000},
    {month: 'Июн', violations: 28900, fines: 23100, fineAmount: 24570000, collected: 11056500},
    {month: 'Июл', violations: 31500, fines: 25200, fineAmount: 26775000, collected: 12048750},
];

const violationsData2025 = [
    {month: 'Янв', violations: 24700, fines: 19800, fineAmount: 21075000, collected: 9483750},
    {month: 'Фев', violations: 26100, fines: 20900, fineAmount: 22275000, collected: 10023750},
    {month: 'Мар', violations: 28350, fines: 22680, fineAmount: 24157500, collected: 10870875},
    {month: 'Апр', violations: 29800, fines: 23840, fineAmount: 25410000, collected: 11434500},
    {month: 'Май', violations: 30900, fines: 24720, fineAmount: 26334000, collected: 11850300},
    {month: 'Июн', violations: 32150, fines: 25720, fineAmount: 27391500, collected: 12326175},
    {month: 'Июл', violations: 33800, fines: 27040, fineAmount: 28819500, collected: 12968775},
];

const trafficEquipment = [
    {id: 1, type: 'Светофор', address: 'ул. Ленина, 45', year: 2019, status: 'Активен', district: 'Ленинский'},
    {id: 2, type: 'Камера ФВФ', address: 'пр. Гагарина, 12', year: 2021, status: 'Активен', district: 'Промышленный'},
    {id: 3, type: 'Светофор', address: 'ул. Кашена, 8', year: 2020, status: 'Активен', district: 'Заднепровский'},
    {
        id: 4,
        type: 'Камера скорости',
        address: 'Московское шоссе, 25',
        year: 2022,
        status: 'Активен',
        district: 'Промышленный'
    },
    {
        id: 5,
        type: 'Светофор',
        address: 'ул. Дзержинского, 15',
        year: 2018,
        status: 'Обслуживание',
        district: 'Ленинский'
    },
    {id: 6, type: 'Камера ФВФ', address: 'ул. Николаева, 30', year: 2023, status: 'Активен', district: 'Заднепровский'},
    {
        id: 7,
        type: 'Светофор пешеходный',
        address: 'пр. Строителей, 7',
        year: 2021,
        status: 'Активен',
        district: 'Промышленный'
    },
    {
        id: 8,
        type: 'Камера нарушений',
        address: 'ул. Багратиона, 18',
        year: 2020,
        status: 'Активен',
        district: 'Ленинский'
    },
];

const accidentsData = [
    {month: 'Янв', accidents: 45, injured: 38, fatal: 2},
    {month: 'Фев', accidents: 42, injured: 35, fatal: 1},
    {month: 'Мар', accidents: 51, injured: 44, fatal: 3},
    {month: 'Апр', accidents: 48, injured: 41, fatal: 2},
    {month: 'Май', accidents: 55, injured: 47, fatal: 4},
    {month: 'Июн', accidents: 59, injured: 52, fatal: 3},
    {month: 'Июл', accidents: 62, injured: 55, fatal: 5},
];

const evacuationData2024 = {evacuators: 12, calls: 1084, evacuations: 901, revenue: 4505000};
const evacuationData2025 = {evacuators: 12, calls: 1102, evacuations: 919, revenue: 4533000};

export default function StatisticsPage() {
    const [selectedPeriod, setSelectedPeriod] = useState('2024');
    const [selectedDistrict, setSelectedDistrict] = useState('all');
    const [equipmentFilter, setEquipmentFilter] = useState('all');
    const [yearFilter, setYearFilter] = useState('all');

    // Memoized calculations
    const currentData = useMemo(() => {
        return selectedPeriod === '2024' ? violationsData2024 : violationsData2025;
    }, [selectedPeriod]);

    const summaryData = useMemo(() => {
        const data = currentData;
        const total = data.reduce((acc, month) => ({
            violations: acc.violations + month.violations,
            fines: acc.fines + month.fines,
            fineAmount: acc.fineAmount + month.fineAmount,
            collected: acc.collected + month.collected
        }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

        const prevData = selectedPeriod === '2024' ? violationsData2024 : violationsData2025;
        const prevTotal = prevData.reduce((acc, month) => ({
            violations: acc.violations + month.violations,
            fines: acc.fines + month.fines,
            fineAmount: acc.fineAmount + month.fineAmount,
            collected: acc.collected + month.collected
        }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

        return {total, prevTotal};
    }, [currentData, selectedPeriod]);

    const filteredEquipment = useMemo(() => {
        return trafficEquipment.filter(item => {
            const typeMatch = equipmentFilter === 'all' || item.type.includes(equipmentFilter);
            const yearMatch = yearFilter === 'all' || item.year.toString() === yearFilter;
            return typeMatch && yearMatch;
        });
    }, [equipmentFilter, yearFilter]);

    const getComparisonPercentage = (current: number, previous: number) => {
        return Math.round(((current - previous) / previous) * 100);
    };

    return (
        <main className="pt-0">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Badge className="mb-4">Статистика ЦОДД</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Аналитика и статистика дорожного движения
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Комплексная система мониторинга и анализа дорожного движения в городе Смоленске
                            </p>
                        </div>
                        <div className="relative">
                            <Image
                                src="/Statistic/mainPicture.png"
                                alt="Статистика ЦОДД"
                                width={800}
                                height={600}
                                className="w-full h-96 object-cover rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-8">

                <Tabs defaultValue="violations" className="space-y-6">
                    <TabsList className="flex w-full bg-gray-300 rounded-full p-1">
                        <TabsTrigger
                            value="violations"
                            className="flex-1 py-3.5 px-2 !text-bold font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full"
                        >
                            Нарушения ПДД
                        </TabsTrigger>
                        <TabsTrigger
                            value="accidents"
                            className="flex-1 py-3.5 px-2 !text-bold font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full"
                        >
                            ДТП
                        </TabsTrigger>
                        <TabsTrigger
                            value="equipment"
                            className="flex-1 py-3.5 px-2 !text-bold font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full"
                        >
                            Оборудование
                        </TabsTrigger>
                        <TabsTrigger
                            value="evacuation"
                            className="flex-1 py-3.5 px-2 !text-bold font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full"
                        >
                            Эвакуация
                        </TabsTrigger>
                    </TabsList>

                    {/* Violations Statistics */}
                    <TabsContent value="violations" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>Статистика нарушений ПДД</span>
                                    <div className="flex items-center space-x-4">
                                        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                                            <SelectTrigger className="w-32">
                                                <SelectValue/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="2024">2024 год</SelectItem>
                                                <SelectItem value="2025">2025 год</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {/*<Button type="button"
                                                className={"py-1 px-1.5 bg-white border border-border !text-black hover:!bg-gray-200"}>
                                            <div className="flex items-center space-x-4">
                                                <Download className="w-4 h-4 mr-2"/>
                                                Экспорт
                                            </div>
                                        </Button>*/}
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                    {[
                                        {
                                            title: 'Зафиксировано нарушений',
                                            value: summaryData.total.violations.toLocaleString(),
                                            change: getComparisonPercentage(summaryData.total.violations, summaryData.prevTotal.violations),
                                            icon: Camera
                                        },
                                        {
                                            title: 'Вынесено постановлений',
                                            value: summaryData.total.fines.toLocaleString(),
                                            change: getComparisonPercentage(summaryData.total.fines, summaryData.prevTotal.fines),
                                            icon: FileText
                                        },
                                        /*{
                                            title: 'Сумма штрафов',
                                            value: `${(summaryData.total.fineAmount / 1000000).toFixed(1)} млн ₽`,
                                            change: getComparisonPercentage(summaryData.total.fineAmount, summaryData.prevTotal.fineAmount),
                                            icon: TrendingUp
                                        },
                                        {
                                            title: 'Взыскано средств',
                                            value: `${(summaryData.total.collected / 1000000).toFixed(1)} млн ₽`,
                                            change: getComparisonPercentage(summaryData.total.collected, summaryData.prevTotal.collected),
                                            icon: TrendingDown
                                        }*/
                                    ].map((stat, index) => (
                                        <Card key={index}>
                                            <CardContent className="p-4 border-border">
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <stat.icon className="w-4 h-4 text-primary"/>
                                                    <span className="text-sm text-gray-600">{stat.title}</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="text-2xl">{stat.value}</div>
                                                    <Badge
                                                        variant={stat.change >= 0 ? "default" : "destructive"}
                                                        className="text-xs"
                                                    >
                                                        {stat.change >= 0 ? '+' : ''}{stat.change}%
                                                    </Badge>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>

                                {/* Simplified Chart */}
                                <Card className="mb-6">
                                    <CardHeader>
                                        <CardTitle>Динамика нарушений по месяцам</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div
                                            className="h-64 flex items-end justify-between space-x-2 p-4 bg-gray-50 rounded-lg">
                                            {currentData.map((data, index) => (
                                                <div key={index}
                                                     className="flex flex-col items-center space-y-2 flex-1">
                                                    <div className="w-full flex flex-col space-y-1">
                                                        <div
                                                            className="bg-primary rounded-sm w-full"
                                                            style={{height: `${Math.max((data.violations / 500), 10)}px`}}
                                                            title={`Нарушения: ${data.violations.toLocaleString()}`}
                                                        ></div>
                                                        <div
                                                            className="bg-blue-500 rounded-sm w-full"
                                                            style={{height: `${Math.max((data.fines / 500), 8)}px`}}
                                                            title={`Постановления: ${data.fines.toLocaleString()}`}
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="text-xs text-gray-600 text-center">{data.month}</div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex justify-center space-x-6 mt-4">
                                            <div className="flex items-center space-x-2">
                                                <div className="w-4 h-4 bg-primary rounded"></div>
                                                <span className="text-sm text-gray-600">Нарушения</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                                                <span className="text-sm text-gray-600">Постановления</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Summary Table */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center justify-between">
                                            <span>Сводная таблица по периодам</span>
                                            {/*<Button type="button"
                                                    className={"py-1 px-1.5 bg-white border border-border !text-black hover:!bg-gray-200"}>
                                                <div className={"items-center flex items-center space-x-4"}>
                                                    <Download className="w-4 h-4 mr-2"/>
                                                    Экспорт
                                                </div>
                                            </Button>*/}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow className={"border-border "}>
                                                    <TableHead className={"text-black font-bold"}>Период</TableHead>
                                                    <TableHead className={"text-black font-bold"}>Зафиксировано
                                                        нарушений</TableHead>
                                                    <TableHead className={"text-black font-bold"}>Вынесено
                                                        постановлений</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {(() => {
                                                    const data2024 = violationsData2024.reduce((acc, month) => ({
                                                        violations: acc.violations + month.violations,
                                                        fines: acc.fines + month.fines,
                                                    }), {violations: 0, fines: 0});

                                                    const data2025 = violationsData2025.reduce((acc, month) => ({
                                                        violations: acc.violations + month.violations,
                                                        fines: acc.fines + month.fines,
                                                    }), {violations: 0, fines: 0});

                                                    return [
                                                        {period: '2024 (с 01.01.2024 по 31.07.2024)', ...data2024},
                                                        {period: '2025 (с 01.01.2025 по 31.07.2025)', ...data2025},
                                                        {
                                                            period: 'Процентное соотношение',
                                                            violations: `${Math.round((data2025.violations / data2024.violations) * 100)}%`,
                                                            fines: `${Math.round((data2025.fines / data2024.fines) * 100)}%`,
                                                        }
                                                    ].map((row, index) => (
                                                        <TableRow key={index}
                                                                  className={`border-border ${index === 2 ? 'bg-gray-50' : ''}`}>
                                                            <TableCell
                                                                className={index === 2 ? 'font-medium' : ''}>{row.period}</TableCell>
                                                            <TableCell>{typeof row.violations === 'number' ? row.violations.toLocaleString() : row.violations}</TableCell>
                                                            <TableCell>{typeof row.fines === 'number' ? row.fines.toLocaleString() : row.fines}</TableCell>
                                                        </TableRow>
                                                    ));
                                                })()}
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Accidents Statistics */}
                    <TabsContent value="accidents" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>Статистика дорожно-транспортных происшествий</span>
                                    <div className="flex items-center space-x-4">
                                        <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                                            <SelectTrigger className="w-48">
                                                <SelectValue placeholder="Выберите район"/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">Все районы</SelectItem>
                                                <SelectItem value="leninsky">Ленинский</SelectItem>
                                                <SelectItem value="promyshlenny">Промышленный</SelectItem>
                                                <SelectItem value="zadneprovsky">Заднепровский</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertTriangle className="w-4 h-4 text-red-500"/>
                                                <span className="text-sm text-gray-600">Всего ДТП</span>
                                            </div>
                                            <div className="text-2xl">362</div>
                                            <div className="text-sm text-gray-500">за 7 месяцев</div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Users className="w-4 h-4 text-orange-500"/>
                                                <span className="text-sm text-gray-600">Пострадавших</span>
                                            </div>
                                            <div className="text-2xl">312</div>
                                            <div className="text-sm text-gray-500">человек</div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertTriangle className="w-4 h-4 text-red-600"/>
                                                <span className="text-sm text-gray-600">Погибших</span>
                                            </div>
                                            <div className="text-2xl">20</div>
                                            <div className="text-sm text-gray-500">человек</div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Simplified accidents chart */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Динамика ДТП по месяцам</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div
                                            className="h-48 flex items-end justify-between space-x-2 p-4 bg-gray-50 rounded-lg">
                                            {accidentsData.map((data, index) => (
                                                <div key={index}
                                                     className="flex flex-col items-center space-y-2 flex-1">
                                                    <div className="w-full">
                                                        <div
                                                            className="bg-red-500 rounded-sm w-full"
                                                            style={{height: `${Math.max((data.accidents * 2), 10)}px`}}
                                                            title={`ДТП: ${data.accidents}`}
                                                        ></div>
                                                    </div>
                                                    <div
                                                        className="text-xs text-gray-600 text-center">{data.month}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </CardContent>
                                </Card>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Equipment Registry */}
                    <TabsContent value="equipment" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>Реестр светофоров и камер</span>
                                    <div className="flex items-center space-x-4">
                                        <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
                                            <SelectTrigger className="w-35">
                                                <SelectValue placeholder="Тип оборудования"/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">Все типы</SelectItem>
                                                <SelectItem value="Светофор">Светофоры</SelectItem>
                                                <SelectItem value="Камера">Камеры</SelectItem>
                                            </SelectContent>
                                        </Select>

                                        <Select value={yearFilter} onValueChange={setYearFilter}>
                                            <SelectTrigger className="w-28">
                                                <SelectValue placeholder="Год установки"/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">Все годы</SelectItem>
                                                <SelectItem value="2023">2023</SelectItem>
                                                <SelectItem value="2022">2022</SelectItem>
                                                <SelectItem value="2021">2021</SelectItem>
                                                <SelectItem value="2020">2020</SelectItem>
                                                <SelectItem value="2019">2019</SelectItem>
                                                <SelectItem value="2018">2018</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="rounded-md border !border-border">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className={"border-border "}>
                                                <TableHead className={"!text-black !font-bold"}>№</TableHead>
                                                <TableHead className={"!text-black !font-bold"}>Тип оборудования</TableHead>
                                                <TableHead className={"!text-black !font-bold"}>Адрес</TableHead>
                                                <TableHead className={"!text-black !font-bold"}>Год установки</TableHead>
                                                <TableHead className={"!text-black !font-bold"}>Район</TableHead>
                                                <TableHead className={"!text-black !font-bold"}>Статус</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredEquipment.map((item) => (
                                                <TableRow key={item.id} className={"border-border "}>
                                                    <TableCell>{item.id}</TableCell>
                                                    <TableCell>{item.type}</TableCell>
                                                    <TableCell>{item.address}</TableCell>
                                                    <TableCell>{item.year}</TableCell>
                                                    <TableCell>{item.district}</TableCell>
                                                    <TableCell>
                                                        <Badge
                                                            variant={item.status === 'Активен' ? 'default' : 'secondary'}>
                                                            {item.status}
                                                        </Badge>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Evacuation Analytics */}
                    <TabsContent value="evacuation" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Аналитика эвакуации транспортных средств</CardTitle>
                                <CardDescription>Сравнение показателей 2024 и 2025 года</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="text-sm text-gray-600 mb-2">Эвакуаторов на линии</div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-2xl">{evacuationData2024.evacuators}</div>
                                                <Badge variant="outline">Стабильно</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="text-sm text-gray-600 mb-2">Эффективность</div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-2xl">83.4%</div>
                                                <Badge variant="default">+1.7%</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardContent className="p-4">
                                            <div className="text-sm text-gray-600 mb-2">Доходность</div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-2xl">102%</div>
                                                <Badge variant="default">+2%</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center justify-between">
                                            <span>Сравнительная таблица по периодам</span>
                                            {/*<Button type="button"
                                                    className={"py-1 px-1.5 bg-white border border-border !text-black hover:!bg-gray-200"}>
                                                <div className="flex items-center justify-between">
                                                    <Download className="w-4 h-4 mr-2"/>
                                                    Экспорт
                                                </div>
                                            </Button>*/}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <Table>
                                            <TableHeader>
                                                <TableRow className={"border-border "}>
                                                    <TableHead className={"font-bold text-black"}>Период</TableHead>
                                                    <TableHead className={"font-bold text-black"}>Количество вызовов</TableHead>
                                                    <TableHead className={"font-bold text-black"}>Количество эвакуаций</TableHead>
                                                    <TableHead className={"font-bold text-black"}>Сумма поступлений</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow className={"border-border "}>
                                                    <TableCell>2024 (с 01.01.2024 по 31.07.2024)</TableCell>
                                                    <TableCell>{evacuationData2024.calls.toLocaleString()}</TableCell>
                                                    <TableCell>{evacuationData2024.evacuations.toLocaleString()}</TableCell>
                                                    <TableCell>{evacuationData2024.revenue.toLocaleString()}</TableCell>
                                                </TableRow>
                                                <TableRow className={"border-border "}>
                                                    <TableCell>2025 (с 01.01.2025 по 31.07.2025)</TableCell>
                                                    <TableCell>{evacuationData2025.calls.toLocaleString()}</TableCell>
                                                    <TableCell>{evacuationData2025.evacuations.toLocaleString()}</TableCell>
                                                    <TableCell>{evacuationData2025.revenue.toLocaleString()}</TableCell>
                                                </TableRow>
                                                <TableRow className="bg-gray-50">
                                                    <TableCell className="font-medium">Процентное
                                                        соотношение</TableCell>
                                                    <TableCell className="font-medium">
                                                        {Math.round((evacuationData2025.calls / evacuationData2024.calls) * 100)}%
                                                    </TableCell>
                                                    <TableCell className="font-medium">
                                                        {Math.round((evacuationData2025.evacuations / evacuationData2024.evacuations) * 100)}%
                                                    </TableCell>
                                                    <TableCell className="font-medium">
                                                        {Math.round((evacuationData2025.revenue / evacuationData2024.revenue) * 100)}%
                                                    </TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                    </CardContent>
                                </Card>

                                {/* Simple comparison chart */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                                    {/*<Card>
                                        <CardHeader>
                                            <CardTitle>Сравнение по годам</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex justify-between text-sm mb-2">
                                                        <span>Вызовы 2024</span>
                                                        <span>{evacuationData2024.calls}</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div className="bg-primary h-2 rounded-full"
                                                             style={{width: '95%'}}></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-sm mb-2">
                                                        <span>Вызовы 2025</span>
                                                        <span>{evacuationData2025.calls}</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div className="bg-blue-500 h-2 rounded-full"
                                                             style={{width: '100%'}}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Финансовые показатели</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-4">
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Доходы 2024:</span>
                                                    <span
                                                        className="font-medium">{(evacuationData2024.revenue / 1000000).toFixed(1)} млн ₽</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Доходы 2025:</span>
                                                    <span
                                                        className="font-medium">{(evacuationData2025.revenue / 1000000).toFixed(1)} млн ₽</span>
                                                </div>
                                                <div className="flex justify-between border-t pt-2">
                                                    <span className="text-sm text-gray-600">Прирост:</span>
                                                    <span className="font-medium text-green-600">
                            +{((evacuationData2025.revenue - evacuationData2024.revenue) / 1000).toLocaleString()} тыс. ₽
                          </span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>*/}
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </main>
    );
}