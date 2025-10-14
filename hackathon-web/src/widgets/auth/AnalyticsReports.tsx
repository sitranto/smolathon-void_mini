import {useState} from 'react';
import Button from '@/ui/Button';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Input} from '@/ui/Input';
import {Label} from '@/ui/Label';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/ui/Tabs';
import {
    TrendingUp,
    BarChart3,
    FileText,
    RefreshCw,
    Archive,
    Car,
    AlertTriangle,
    Clock,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
    LineChart as RechartsLineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart as RechartsPieChart,
    Pie,
    Cell
} from 'recharts';
import {toast} from 'sonner';

interface ReportTemplate {
    id: string;
    name: string;
    description: string;
    category: 'violations' | 'accidents' | 'evacuations' | 'traffic' | 'performance';
    icon: LucideIcon;
    defaultPeriod: 'week' | 'month' | 'quarter' | 'year';
}

export function AnalyticsReports() {
    const [activeTab, setActiveTab] = useState('generate');
    const [selectedTemplate, setSelectedTemplate] = useState<string>('');
    const [selectedPeriod, setSelectedPeriod] = useState('month');
    const [startDate, setStartDate] = useState('2024-11-01');
    const [endDate, setEndDate] = useState('2024-12-31');
    const [isGenerating, setIsGenerating] = useState(false);

    const reportTemplates: ReportTemplate[] = [
        {
            id: 'violations-summary',
            name: 'Сводка по нарушениям ПДД',
            description: 'Детальный анализ нарушений с разбивкой по типам и районам',
            category: 'violations',
            icon: AlertTriangle,
            defaultPeriod: 'month'
        },
        {
            id: 'accidents-analysis',
            name: 'Анализ дорожно-транспортных происшествий',
            description: 'Статистика ДТП с анализом причин и локаций',
            category: 'accidents',
            icon: Car,
            defaultPeriod: 'quarter'
        },
        {
            id: 'evacuations-report',
            name: 'Отчет по эвакуациям транспортных средств',
            description: 'Полная статистика эвакуаций с финансовыми показателями',
            category: 'evacuations',
            icon: Archive,
            defaultPeriod: 'month'
        },
        {
            id: 'traffic-flow',
            name: 'Анализ транспортных потоков',
            description: 'Исследование интенсивности движения на основных магистралях',
            category: 'traffic',
            icon: BarChart3,
            defaultPeriod: 'week'
        },
        {
            id: 'performance-kpi',
            name: 'KPI эффективности ЦОДД',
            description: 'Ключевые показатели эффективности работы центра',
            category: 'performance',
            icon: TrendingUp,
            defaultPeriod: 'month'
        }
    ];


    // Mock data for charts
    const violationsData = [
        {month: 'Янв', violations: 1240, fines: 850},
        {month: 'Фев', violations: 1180, fines: 920},
        {month: 'Мар', violations: 1350, fines: 1100},
        {month: 'Апр', violations: 1290, fines: 980},
        {month: 'Май', violations: 1420, fines: 1200},
        {month: 'Июн', violations: 1380, fines: 1150},
        {month: 'Июл', violations: 1560, fines: 1320},
        {month: 'Авг', violations: 1480, fines: 1250},
        {month: 'Сен', violations: 1320, fines: 1080},
        {month: 'Окт', violations: 1450, fines: 1190},
        {month: 'Ноя', violations: 1520, fines: 1280},
        {month: 'Дек', violations: 1380, fines: 1150}
    ];

    const evacuationsData = [
        {name: 'Парковка на тротуаре', value: 45, color: '#ef4444'},
        {name: 'Неправильная парковка', value: 35, color: '#f97316'},
        {name: 'Блокировка проезда', value: 12, color: '#eab308'},
        {name: 'Другие нарушения', value: 8, color: '#22c55e'}
    ];

    const trafficFlowData = [
        {time: '06:00', flow: 180},
        {time: '07:00', flow: 420},
        {time: '08:00', flow: 680},
        {time: '09:00', flow: 520},
        {time: '10:00', flow: 380},
        {time: '11:00', flow: 350},
        {time: '12:00', flow: 420},
        {time: '13:00', flow: 480},
        {time: '14:00', flow: 450},
        {time: '15:00', flow: 380},
        {time: '16:00', flow: 520},
        {time: '17:00', flow: 720},
        {time: '18:00', flow: 850},
        {time: '19:00', flow: 620},
        {time: '20:00', flow: 420},
        {time: '21:00', flow: 280}
    ];

    const getTemplateIcon = (template: ReportTemplate) => {
        const Icon = template.icon;
        return <Icon className="h-5 w-5"/>;
    };

    const handleGenerateReport = async () => {
        if (!selectedTemplate) {
            toast.error('Выберите шаблон отчета');
            return;
        }

        setIsGenerating(true);

        // Симуляция генерации отчета
        await new Promise(resolve => setTimeout(resolve, 3000));

        setIsGenerating(false);
        toast.success('Отчет успешно сгенерирован и готов к скачиванию');
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">Аналитика и отчеты</h2>
                <p className="text-gray-600">Создание и управление аналитическими отчетами</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="flex w-full bg-gray-200 rounded-full p-2 gap-2">
                    <TabsTrigger value="generate"
                                 className="min-w-max py-3.5 px-6 text-sm !font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                    >Создать отчет</TabsTrigger>
                    <TabsTrigger value="preview"
                                 className="min-w-max py-3.5 px-6 text-sm !font-medium !text-black rounded-full !border transition-colors duration-200 data-[state=active]:!bg-white"
                    >Просмотр</TabsTrigger>
                </TabsList>

                <TabsContent value="generate" className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Report Templates */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Шаблоны отчетов</CardTitle>
                                <CardDescription>Выберите тип отчета для генерации</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {reportTemplates.map((template) => (
                                    <div
                                        key={template.id}
                                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                                            selectedTemplate === template.id
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                        onClick={() => {
                                            setSelectedTemplate(template.id);
                                            setSelectedPeriod(template.defaultPeriod);
                                        }}
                                    >
                                        <div className="flex items-start space-x-3">
                                            <div className="p-2 bg-gray-100 rounded-lg">
                                                {getTemplateIcon(template)}
                                            </div>
                                            <div className="flex-1">
                                                <h4 className="font-medium text-gray-900">{template.name}</h4>
                                                <p className="text-sm text-gray-600 mt-1">{template.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Report Configuration */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Параметры отчета</CardTitle>
                                <CardDescription>Настройте период и формат отчета</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor="period">Период отчета</Label>
                                    <select
                                        id="period"
                                        value={selectedPeriod}
                                        onChange={(e) => setSelectedPeriod(e.target.value)}
                                        className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
                                    >
                                        <option value="week">Неделя</option>
                                        <option value="month">Месяц</option>
                                        <option value="quarter">Квартал</option>
                                        <option value="year">Год</option>
                                        <option value="custom">Произвольный период</option>
                                    </select>
                                </div>

                                {selectedPeriod === 'custom' && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="startDate">Дата начала</Label>
                                            <Input
                                                id="startDate"
                                                type="date"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                                className="mt-1"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="endDate">Дата окончания</Label>
                                            <Input
                                                id="endDate"
                                                type="date"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                                className="mt-1"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div>
                                    <Label>Формат экспорта</Label>
                                    <div className="mt-2 space-y-2">
                                        <label className="flex items-center space-x-2">
                                            <input type="radio" name="format" value="xlsx" defaultChecked/>
                                            <span className="text-sm">Excel (.xlsx)</span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input type="radio" name="format" value="pdf"/>
                                            <span className="text-sm">PDF документ</span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input type="radio" name="format" value="csv"/>
                                            <span className="text-sm">CSV файл</span>
                                        </label>
                                    </div>
                                </div>

                                <div>
                                    <Label>Дополнительные опции</Label>
                                    <div className="mt-2 space-y-2">
                                        <label className="flex items-center space-x-2">
                                            <input type="checkbox" defaultChecked/>
                                            <span className="text-sm">Включить графики</span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input type="checkbox" defaultChecked/>
                                            <span className="text-sm">Сравнение с предыдущим периодом</span>
                                        </label>
                                        <label className="flex items-center space-x-2">
                                            <input type="checkbox"/>
                                            <span className="text-sm">Детализация по районам</span>
                                        </label>
                                    </div>
                                </div>

                                <Button
                                    type={"button"}
                                    onClick={handleGenerateReport}
                                    disabled={!selectedTemplate || isGenerating}
                                    className="w-full"
                                >
                                    <div className={"flex items-center justify-center space-x-2 py-1.5"}>
                                        {isGenerating ? (
                                            <RefreshCw className="h-4 w-4 mr-2 animate-spin"/>
                                        ) : (
                                            <FileText className="h-4 w-4 mr-2"/>
                                        )}
                                        {isGenerating ? 'Генерация отчета...' : 'Сгенерировать отчет'}
                                    </div>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                <TabsContent value="preview" className="space-y-6">
                    {/* Sample Analytics Charts */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Нарушения ПДД по месяцам</CardTitle>
                                <CardDescription>Динамика выявленных нарушений за 2024 год</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <RechartsLineChart data={violationsData}>
                                        <CartesianGrid strokeDasharray="3 3"/>
                                        <XAxis dataKey="month"/>
                                        <YAxis/>
                                        <Tooltip/>
                                        <Line type="monotone" dataKey="violations" stroke="#ef4444" strokeWidth={2}/>
                                        <Line type="monotone" dataKey="fines" stroke="#22c55e" strokeWidth={2}/>
                                    </RechartsLineChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Типы эвакуаций</CardTitle>
                                <CardDescription>Распределение по типам нарушений</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <RechartsPieChart>
                                        <Pie
                                            data={evacuationsData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={120}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {evacuationsData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color}/>
                                            ))}
                                        </Pie>
                                        <Tooltip/>
                                    </RechartsPieChart>
                                </ResponsiveContainer>
                                <div className="mt-4 space-y-2">
                                    {evacuationsData.map((item) => (
                                        <div key={item.name} className="flex items-center space-x-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{backgroundColor: item.color}}
                                            ></div>
                                            <span className="text-sm">{item.name}: {item.value}%</span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="lg:col-span-2">
                            <CardHeader>
                                <CardTitle>Интенсивность транспортного потока</CardTitle>
                                <CardDescription>Среднее количество автомобилей в час на основных
                                    магистралях</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={trafficFlowData}>
                                        <CartesianGrid strokeDasharray="3 3"/>
                                        <XAxis dataKey="time"/>
                                        <YAxis/>
                                        <Tooltip/>
                                        <Bar dataKey="flow" fill="#3b82f6"/>
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Key Metrics */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Всего нарушений</p>
                                        <p className="text-2xl font-bold text-gray-900">16,820</p>
                                        <p className="text-sm text-green-600">+8.5% к пред. месяцу</p>
                                    </div>
                                    <AlertTriangle className="h-8 w-8 text-red-500"/>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Эвакуации</p>
                                        <p className="text-2xl font-bold text-gray-900">342</p>
                                        <p className="text-sm text-red-600">-2.1% к пред. месяцу</p>
                                    </div>
                                    <Archive className="h-8 w-8 text-orange-500"/>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Средний штраф</p>
                                        <p className="text-2xl font-bold text-gray-900">2,500₽</p>
                                        <p className="text-sm text-green-600">+12.3% к пред. месяцу</p>
                                    </div>
                                    <TrendingUp className="h-8 w-8 text-green-500"/>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600">Время обработки</p>
                                        <p className="text-2xl font-bold text-gray-900">4.2 мин</p>
                                        <p className="text-sm text-green-600">-15% к пред. месяцу</p>
                                    </div>
                                    <Clock className="h-8 w-8 text-blue-500"/>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}