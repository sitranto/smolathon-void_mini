import {useState, useMemo} from 'react';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Badge} from "@/ui/Badge";
import Button from "@/ui/Button";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/ui/Tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/Select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/ui/Table";
import {
    TrendingUp,
    TrendingDown,
    Download,
    Camera,
    AlertTriangle,
    FileText,
    Users
} from "lucide-react";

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
    {
        id: 1,
        type: 'Светофор',
        address: 'ул. Ленина, 45',
        year: 2019,
        status: 'Активен',
        district: 'Ленинский',
        model: 'Т.1.Л.1'
    },
    {
        id: 2,
        type: 'Камера ФВФ',
        address: 'пр. Гагарина, 12',
        year: 2021,
        status: 'Активен',
        district: 'Промышленный',
        model: 'Крис-П'
    },
    {
        id: 3,
        type: 'Светофор',
        address: 'ул. Кашена, 8',
        year: 2020,
        status: 'Активен',
        district: 'Заднепровский',
        model: 'Т.1.Л.2'
    },
    {
        id: 4,
        type: 'Камера скорости',
        address: 'Московское шоссе, 25',
        year: 2022,
        status: 'Активен',
        district: 'Промышленный',
        model: 'АВТОУУ-С'
    },
    {
        id: 5,
        type: 'Светофор',
        address: 'ул. Дзержинского, 15',
        year: 2018,
        status: 'Обслуживание',
        district: 'Ленинский',
        model: 'Т.1.Л.1'
    },
    {
        id: 6,
        type: 'Камера ФВФ',
        address: 'ул. Николаева, 30',
        year: 2023,
        status: 'Активен',
        district: 'Заднепровский',
        model: 'Крис-П'
    },
    {
        id: 7,
        type: 'Светофор пешеходный',
        address: 'пр. Строителей, 7',
        year: 2021,
        status: 'Активен',
        district: 'Промышленный',
        model: 'Т.1.П.1'
    },
    {
        id: 8,
        type: 'Камера нарушений',
        address: 'ул. Багратиона, 18',
        year: 2020,
        status: 'Активен',
        district: 'Ленинский',
        model: 'АВТОУУ-Н'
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

export function StatisticsPage() {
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
        if (previous === 0) return 0;
        return Math.round(((current - previous) / previous) * 100);
    };

    return (
        <main className="pt-0">
            <div className="container mx-auto px-4 py-8">
                <Tabs defaultValue="violations" className="space-y-6">
                    {/* Адаптивные табы */}
                    <div className="mb-4">
                        <TabsList className="flex w-full bg-gray-200 rounded-full p-1 gap-1">
                            <TabsTrigger
                                value="violations"
                                className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                            >
                                Нарушения ПДД
                            </TabsTrigger>
                            <TabsTrigger
                                value="accidents"
                                className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                            >
                                ДТП
                            </TabsTrigger>
                            <TabsTrigger
                                value="equipment"
                                className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                            >
                                Оборудование
                            </TabsTrigger>
                            <TabsTrigger
                                value="evacuation"
                                className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                            >
                                Эвакуация
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    {/* Violations Statistics */}
                    <TabsContent value="violations" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle
                                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <span>Статистика нарушений ПДД</span>
                                    <div className="flex flex-col sm:flex-row sm:items-center space-x-2 sm:space-x-4">
                                        <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                                            <SelectTrigger className="w-28 sm:w-32 text-xs">
                                                <SelectValue/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="2024">2024 год</SelectItem>
                                                <SelectItem value="2025">2025 год</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Button
                                            type="button"
                                            className="!text-black !bg-white !border !border-border px-2 py-1.5 text-xs hover:!bg-gray-200"
                                        >
                                            <div className={"flex items-center justify-center"}>
                                                <Download className="w-4 h-4 mr-1"/>
                                                Экспорт
                                            </div>
                                        </Button>
                                    </div>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 sm:p-6">
                                {/* Сводка */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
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
                                        {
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
                                        }
                                    ].map((stat, index) => (
                                        <Card key={index}>
                                            <CardContent className="p-3 sm:p-4">
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <stat.icon className="w-4 h-4 text-primary"/>
                                                    <span
                                                        className="text-xs sm:text-sm text-gray-600">{stat.title}</span>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="text-xl sm:text-2xl">{stat.value}</div>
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

                                {/* График */}
                                <Card className="mb-6">
                                    <CardHeader>
                                        <CardTitle className="text-sm sm:text-base">Динамика нарушений по
                                            месяцам</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-3 sm:p-4">
                                        <div
                                            className="h-40 sm:h-64 flex items-end justify-between space-x-1 sm:space-x-2 p-2 sm:p-4 bg-gray-50 rounded-lg">
                                            {currentData.map((data, index) => (
                                                <div key={index}
                                                     className="flex flex-col items-center space-y-1 flex-1">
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
                                        <div className="flex justify-center space-x-4 mt-2 sm:mt-4">
                                            <div className="flex items-center space-x-1">
                                                <div className="w-3 h-3 bg-primary rounded"></div>
                                                <span className="text-xs text-gray-600">Нарушения</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                                                <span className="text-xs text-gray-600">Постановления</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Таблица */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle
                                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                            <span className="text-sm sm:text-base">Сводная таблица по периодам</span>
                                            <Button
                                                type="button"
                                                className="!text-black !bg-white !border !border-border px-2 py-1.5 text-xs hover:!bg-gray-200"
                                            >
                                                <div className={"flex items-center justify-center"}>
                                                    <Download className="w-4 h-4 mr-1"/>
                                                    Экспорт
                                                </div>
                                            </Button>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-3 sm:p-4">
                                        {/* Мобильная версия: карточки вместо таблицы */}
                                        <div className="sm:hidden space-y-3">
                                            {(() => {
                                                const data2024 = violationsData2024.reduce((acc, month) => ({
                                                    violations: acc.violations + month.violations,
                                                    fines: acc.fines + month.fines,
                                                    fineAmount: acc.fineAmount + month.fineAmount,
                                                    collected: acc.collected + month.collected
                                                }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

                                                const data2025 = violationsData2025.reduce((acc, month) => ({
                                                    violations: acc.violations + month.violations,
                                                    fines: acc.fines + month.fines,
                                                    fineAmount: acc.fineAmount + month.fineAmount,
                                                    collected: acc.collected + month.collected
                                                }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

                                                return [
                                                    {period: '2024', ...data2024},
                                                    {period: '2025', ...data2025},
                                                    {
                                                        period: 'Изменение %',
                                                        violations: `${Math.round((data2025.violations / data2024.violations) * 100)}%`,
                                                        fines: `${Math.round((data2025.fines / data2024.fines) * 100)}%`,
                                                        fineAmount: `${Math.round((data2025.fineAmount / data2024.fineAmount) * 100)}%`,
                                                        collected: `${Math.round((data2025.collected / data2024.collected) * 100)}%`
                                                    }
                                                ].map((row, index) => (
                                                    <Card key={index} className={index === 2 ? 'bg-gray-50' : ''}>
                                                        <CardContent className="p-3">
                                                            <div className="font-medium mb-2">{row.period}</div>
                                                            <div className="space-y-1 text-xs">
                                                                <div className="flex justify-between">
                                                                    <span>Нарушения:</span>
                                                                    <span>{typeof row.violations === 'number' ? row.violations.toLocaleString() : row.violations}</span>
                                                                </div>
                                                                <div className="flex justify-between">
                                                                    <span>Постановления:</span>
                                                                    <span>{typeof row.fines === 'number' ? row.fines.toLocaleString() : row.fines}</span>
                                                                </div>
                                                                <div className="flex justify-between">
                                                                    <span>Штрафы:</span>
                                                                    <span>{typeof row.fineAmount === 'number' ? row.fineAmount.toLocaleString() : row.fineAmount}</span>
                                                                </div>
                                                                <div className="flex justify-between">
                                                                    <span>Взыскано:</span>
                                                                    <span>{typeof row.collected === 'number' ? row.collected.toLocaleString() : row.collected}</span>
                                                                </div>
                                                            </div>
                                                        </CardContent>
                                                    </Card>
                                                ));
                                            })()}
                                        </div>

                                        {/* Десктопная версия: таблица */}
                                        <div className="hidden sm:block">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow className="!border-border">
                                                        <TableHead className="!font-bold !text-black">Период</TableHead>
                                                        <TableHead
                                                            className="!font-bold !text-black">Нарушений</TableHead>
                                                        <TableHead
                                                            className="!font-bold !text-black">Постановлений</TableHead>
                                                        <TableHead className="!font-bold !text-black">Штрафов,
                                                            руб.</TableHead>
                                                        <TableHead className="!font-bold !text-black">Взыскано,
                                                            руб.</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    {(() => {
                                                        const data2024 = violationsData2024.reduce((acc, month) => ({
                                                            violations: acc.violations + month.violations,
                                                            fines: acc.fines + month.fines,
                                                            fineAmount: acc.fineAmount + month.fineAmount,
                                                            collected: acc.collected + month.collected
                                                        }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

                                                        const data2025 = violationsData2025.reduce((acc, month) => ({
                                                            violations: acc.violations + month.violations,
                                                            fines: acc.fines + month.fines,
                                                            fineAmount: acc.fineAmount + month.fineAmount,
                                                            collected: acc.collected + month.collected
                                                        }), {violations: 0, fines: 0, fineAmount: 0, collected: 0});

                                                        return [
                                                            {period: '2024 (01.01–31.07)', ...data2024},
                                                            {period: '2025 (01.01–31.07)', ...data2025},
                                                            {
                                                                period: 'Процентное соотношение',
                                                                violations: `${Math.round((data2025.violations / data2024.violations) * 100)}%`,
                                                                fines: `${Math.round((data2025.fines / data2024.fines) * 100)}%`,
                                                                fineAmount: `${Math.round((data2025.fineAmount / data2024.fineAmount) * 100)}%`,
                                                                collected: `${Math.round((data2025.collected / data2024.collected) * 100)}%`
                                                            }
                                                        ].map((row, index) => (
                                                            <TableRow
                                                                key={index}
                                                                className={`!border-border ${index === 2 ? 'bg-gray-50' : ''}`}
                                                            >
                                                                <TableCell
                                                                    className={index === 2 ? 'font-medium' : ''}>{row.period}</TableCell>
                                                                <TableCell>{typeof row.violations === 'number' ? row.violations.toLocaleString() : row.violations}</TableCell>
                                                                <TableCell>{typeof row.fines === 'number' ? row.fines.toLocaleString() : row.fines}</TableCell>
                                                                <TableCell>{typeof row.fineAmount === 'number' ? row.fineAmount.toLocaleString() : row.fineAmount}</TableCell>
                                                                <TableCell>{typeof row.collected === 'number' ? row.collected.toLocaleString() : row.collected}</TableCell>
                                                            </TableRow>
                                                        ));
                                                    })()}
                                                </TableBody>
                                            </Table>
                                        </div>
                                    </CardContent>
                                </Card>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Accidents Statistics */}
                    <TabsContent value="accidents" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle
                                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <span>Статистика ДТП</span>
                                    <div className="flex flex-col sm:flex-row sm:items-center space-x-2 sm:space-x-4">
                                        <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                                            <SelectTrigger className="w-32 sm:w-48 text-xs !bg-gray-100">
                                                <SelectValue placeholder="Район"/>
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
                            <CardContent className="p-4 sm:p-6">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertTriangle className="w-4 h-4 text-red-500"/>
                                                <span className="text-xs sm:text-sm text-gray-600">Всего ДТП</span>
                                            </div>
                                            <div className="text-xl sm:text-2xl">362</div>
                                            <div className="text-xs text-gray-500">за 7 мес.</div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <Users className="w-4 h-4 text-orange-500"/>
                                                <span className="text-xs sm:text-sm text-gray-600">Пострадавших</span>
                                            </div>
                                            <div className="text-xl sm:text-2xl">312</div>
                                            <div className="text-xs text-gray-500">чел.</div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="flex items-center space-x-2 mb-2">
                                                <AlertTriangle className="w-4 h-4 text-red-600"/>
                                                <span className="text-xs sm:text-sm text-gray-600">Погибших</span>
                                            </div>
                                            <div className="text-xl sm:text-2xl">20</div>
                                            <div className="text-xs text-gray-500">чел.</div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* График ДТП */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="text-sm sm:text-base">Динамика ДТП по месяцам</CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-3 sm:p-4">
                                        <div
                                            className="h-32 sm:h-48 flex items-end justify-between space-x-1 sm:space-x-2 p-2 sm:p-4 bg-gray-50 rounded-lg">
                                            {accidentsData.map((data, index) => (
                                                <div key={index}
                                                     className="flex flex-col items-center space-y-1 flex-1">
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
                                <CardTitle
                                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                    <span>Реестр оборудования</span>
                                    <div className="flex flex-col sm:flex-row sm:items-center space-x-2 sm:space-x-4">
                                        <Select value={equipmentFilter} onValueChange={setEquipmentFilter}>
                                            <SelectTrigger className="w-28 sm:w-40 text-xs !bg-gray-100">
                                                <SelectValue placeholder="Тип"/>
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="all">Все типы</SelectItem>
                                                <SelectItem value="Светофор">Светофоры</SelectItem>
                                                <SelectItem value="Камера">Камеры</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Select value={yearFilter} onValueChange={setYearFilter}>
                                            <SelectTrigger className="w-24 sm:w-32 text-xs !bg-gray-100">
                                                <SelectValue placeholder="Год"/>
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
                            <CardContent className="p-3 sm:p-4">
                                {/* Мобильная версия: карточки */}
                                <div className="sm:hidden space-y-3">
                                    {filteredEquipment.map((item) => (
                                        <Card key={item.id}>
                                            <CardContent className="p-3">
                                                <div className="flex justify-between mb-2">
                                                    <span className="font-medium">{item.type}</span>
                                                    <Badge variant={item.status === 'Активен' ? 'default' : 'secondary'}
                                                           className="text-xs">
                                                        {item.status}
                                                    </Badge>
                                                </div>
                                                <div className="text-xs space-y-1">
                                                    <div><strong>Адрес:</strong> {item.address}</div>
                                                    <div><strong>Модель:</strong> {item.model}</div>
                                                    <div><strong>Год:</strong> {item.year}</div>
                                                    <div><strong>Район:</strong> {item.district}</div>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>

                                {/* Десктопная версия: таблица */}
                                <div className="hidden sm:block">
                                    <div className="rounded-md border !border-border">
                                        <Table>
                                            <TableHeader>
                                                <TableRow className="!border-border">
                                                    <TableHead className="!text-black !font-bold">№</TableHead>
                                                    <TableHead className="!text-black !font-bold">Тип</TableHead>
                                                    <TableHead className="!text-black !font-bold">Модель</TableHead>
                                                    <TableHead className="!text-black !font-bold">Адрес</TableHead>
                                                    <TableHead className="!text-black !font-bold">Год</TableHead>
                                                    <TableHead className="!text-black !font-bold">Район</TableHead>
                                                    <TableHead className="!text-black !font-bold">Статус</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                {filteredEquipment.map((item) => (
                                                    <TableRow key={item.id} className="!border-border">
                                                        <TableCell>{item.id}</TableCell>
                                                        <TableCell>{item.type}</TableCell>
                                                        <TableCell
                                                            className="font-mono text-xs">{item.model}</TableCell>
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
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    {/* Evacuation Analytics */}
                    <TabsContent value="evacuation" className="space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm sm:text-base">Аналитика эвакуации</CardTitle>
                                <CardDescription className="text-xs sm:text-sm">Сравнение 2024 и 2025
                                    года</CardDescription>
                            </CardHeader>
                            <CardContent className="p-3 sm:p-6">
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="text-xs sm:text-sm text-gray-600 mb-2">Эвакуаторов</div>
                                            <div className="flex items-center justify-between">
                                                <div
                                                    className="text-xl sm:text-2xl">{evacuationData2024.evacuators}</div>
                                                <Badge variant="outline"
                                                       className="text-xs !text-black !border-border">Стабильно</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="text-xs sm:text-sm text-gray-600 mb-2">Эффективность</div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-xl sm:text-2xl">83.4%</div>
                                                <Badge variant="default" className="text-xs">+1.7%</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                    <Card>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="text-xs sm:text-sm text-gray-600 mb-2">Доходность</div>
                                            <div className="flex items-center justify-between">
                                                <div className="text-xl sm:text-2xl">102%</div>
                                                <Badge variant="default" className="text-xs">+2%</Badge>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>

                                {/* Сравнительная таблица */}
                                <Card>
                                    <CardHeader>
                                        <CardTitle
                                            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                            <span className="text-sm sm:text-base">Сравнительная таблица</span>
                                            <Button
                                                type="button"
                                                className="!text-black !bg-white !border !border-border px-2 py-1.5 text-xs hover:!bg-gray-200"
                                            >
                                                <div className="flex items-center justify-center">
                                                    <Download className="w-4 h-4 mr-1"/>
                                                    Экспорт
                                                </div>
                                            </Button>
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="p-3 sm:p-4">
                                        {/* Мобильная версия: карточки */}
                                        <div className="sm:hidden space-y-3">
                                            <Card>
                                                <CardContent className="p-3">
                                                    <div className="font-medium mb-2">2024 (01.01–31.07)</div>
                                                    <div className="space-y-1 text-xs">
                                                        <div className="flex justify-between">
                                                            <span>Вызовов:</span>
                                                            <span>{evacuationData2024.calls.toLocaleString()}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Эвакуаций:</span>
                                                            <span>{evacuationData2024.evacuations.toLocaleString()}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Доход:</span>
                                                            <span>{evacuationData2024.revenue.toLocaleString()} ₽</span>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                            <Card>
                                                <CardContent className="p-3">
                                                    <div className="font-medium mb-2">2025 (01.01–31.07)</div>
                                                    <div className="space-y-1 text-xs">
                                                        <div className="flex justify-between">
                                                            <span>Вызовов:</span>
                                                            <span>{evacuationData2025.calls.toLocaleString()}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Эвакуаций:</span>
                                                            <span>{evacuationData2025.evacuations.toLocaleString()}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Доход:</span>
                                                            <span>{evacuationData2025.revenue.toLocaleString()} ₽</span>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                            <Card className="bg-gray-50">
                                                <CardContent className="p-3">
                                                    <div className="font-medium mb-2">Изменение %</div>
                                                    <div className="space-y-1 text-xs">
                                                        <div className="flex justify-between">
                                                            <span>Вызовы:</span>
                                                            <span>{Math.round((evacuationData2025.calls / evacuationData2024.calls) * 100)}%</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Эвакуации:</span>
                                                            <span>{Math.round((evacuationData2025.evacuations / evacuationData2024.evacuations) * 100)}%</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span>Доход:</span>
                                                            <span>{Math.round((evacuationData2025.revenue / evacuationData2024.revenue) * 100)}%</span>
                                                        </div>
                                                    </div>
                                                </CardContent>
                                            </Card>
                                        </div>

                                        {/* Десктопная версия: таблица */}
                                        <div className="hidden sm:block">
                                            <Table>
                                                <TableHeader>
                                                    <TableRow className="!border-border">
                                                        <TableHead className="!text-black !font-bold">Период</TableHead>
                                                        <TableHead
                                                            className="!text-black !font-bold">Вызовов</TableHead>
                                                        <TableHead
                                                            className="!text-black !font-bold">Эвакуаций</TableHead>
                                                        <TableHead className="!text-black !font-bold">Доход,
                                                            ₽</TableHead>
                                                    </TableRow>
                                                </TableHeader>
                                                <TableBody>
                                                    <TableRow className="!border-border">
                                                        <TableCell>2024 (01.01–31.07)</TableCell>
                                                        <TableCell>{evacuationData2024.calls.toLocaleString()}</TableCell>
                                                        <TableCell>{evacuationData2024.evacuations.toLocaleString()}</TableCell>
                                                        <TableCell>{evacuationData2024.revenue.toLocaleString()}</TableCell>
                                                    </TableRow>
                                                    <TableRow className="!border-border">
                                                        <TableCell>2025 (01.01–31.07)</TableCell>
                                                        <TableCell>{evacuationData2025.calls.toLocaleString()}</TableCell>
                                                        <TableCell>{evacuationData2025.evacuations.toLocaleString()}</TableCell>
                                                        <TableCell>{evacuationData2025.revenue.toLocaleString()}</TableCell>
                                                    </TableRow>
                                                    <TableRow className="bg-gray-50">
                                                        <TableCell className="font-bold">Изменение %</TableCell>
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
                                        </div>
                                    </CardContent>
                                </Card>

                                {/* Простой график сравнения */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                                    <Card>
                                        <CardHeader>
                                            <CardTitle className="text-sm sm:text-base">Вызовы по годам</CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="space-y-3">
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1">
                                                        <span>2024</span>
                                                        <span>{evacuationData2024.calls}</span>
                                                    </div>
                                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                                        <div className="bg-primary h-2 rounded-full"
                                                             style={{width: '95%'}}></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-xs mb-1">
                                                        <span>2025</span>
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
                                            <CardTitle className="text-sm sm:text-base">Финансовые
                                                показатели</CardTitle>
                                        </CardHeader>
                                        <CardContent className="p-3 sm:p-4">
                                            <div className="space-y-3">
                                                <div className="flex justify-between">
                                                    <span className="text-xs text-gray-600">Доходы 2024:</span>
                                                    <span
                                                        className="font-medium text-sm">{(evacuationData2024.revenue / 1000000).toFixed(1)} млн ₽</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span className="text-xs text-gray-600">Доходы 2025:</span>
                                                    <span
                                                        className="font-medium text-sm">{(evacuationData2025.revenue / 1000000).toFixed(1)} млн ₽</span>
                                                </div>
                                                <div className="flex justify-between border-t pt-2 !border-border">
                                                    <span className="text-xs text-gray-600">Прирост:</span>
                                                    <span className="font-medium text-green-600 text-sm">
                                                        +{((evacuationData2025.revenue - evacuationData2024.revenue) / 1000).toLocaleString()} тыс. ₽
                                                    </span>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </main>
    );
}