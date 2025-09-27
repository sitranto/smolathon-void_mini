import {useState} from 'react';
import Button from '@/ui/Button';
import {Textarea} from '@/ui/TextArea';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Label} from '@/ui/Label';
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/ui/Tabs';
import {
    Save,
    RotateCcw,
    FileText,
    History,
    Users,
    Target,
    Award
} from 'lucide-react';
import {toast} from 'sonner';

interface TextBlock {
    id: string;
    title: string;
    content: string;
    lastModified: string;
}

export function AboutEditor() {
    const [textBlocks, setTextBlocks] = useState<TextBlock[]>([
        {
            id: 'history',
            title: 'История ЦОДД',
            content: `Центр организации дорожного движения города Смоленска был создан в 2018 году для координации и управления транспортными потоками в городе.

За годы работы ЦОДД стал ключевым звеном в обеспечении безопасности дорожного движения и оптимизации транспортной системы города.

Основными задачами центра являются:
• Мониторинг дорожной ситуации в режиме реального времени
• Координация работы светофорных объектов
• Анализ транспортных потоков
• Разработка мер по улучшению дорожного движения`,
            lastModified: '2024-12-20'
        },
        {
            id: 'mission',
            title: 'Миссия и цели',
            content: `Миссия ЦОДД Смоленска — обеспечение безопасного, эффективного и комфортного движения транспорта и пешеходов в городе.

Наши основные цели:
• Снижение количества дорожно-транспортных происшествий
• Оптимизация транспортных потоков
• Внедрение современных технологий управления движением
• Повышение качества жизни горожан
• Развитие интеллектуальной транспортной системы`,
            lastModified: '2024-12-18'
        },
        {
            id: 'team',
            title: 'Наша команда',
            content: `В ЦОДД Смоленска работают высококвалифицированные специалисты различных профилей:

• Инженеры по организации дорожного движения
• Специалисты по техническому обслуживанию
• Аналитики транспортных потоков
• Операторы центра управления
• IT-специалисты

Общая численность сотрудников — 45 человек. Средний стаж работы в сфере дорожного движения — 8 лет.`,
            lastModified: '2024-12-15'
        },
        {
            id: 'achievements',
            title: 'Достижения',
            content: `За период работы ЦОДД достиг значительных результатов:

2018-2024 гг.:
• Снижение количества ДТП на 23%
• Увеличение пропускной способности дорог на 15%
• Внедрение 120 современных светофорных объектов
• Создание единой системы мониторинга

Награды и признания:
• Диплом Минтранса РФ за инновационные решения (2023)
• Благодарность администрации Смоленской области (2022)
• Сертификат качества ISO 9001:2015 (2021)`,
            lastModified: '2024-12-10'
        }
    ]);

    const [activeTab, setActiveTab] = useState('history');
    const [editingContent, setEditingContent] = useState<{ [key: string]: string }>({});
    const [hasChanges, setHasChanges] = useState<{ [key: string]: boolean }>({});

    const handleContentChange = (blockId: string, content: string) => {
        setEditingContent(prev => ({...prev, [blockId]: content}));
        const originalContent = textBlocks.find(block => block.id === blockId)?.content || '';
        setHasChanges(prev => ({...prev, [blockId]: content !== originalContent}));
    };

    const handleSave = (blockId: string) => {
        const newContent = editingContent[blockId];
        if (!newContent) return;

        setTextBlocks(prev => prev.map(block =>
            block.id === blockId
                ? {...block, content: newContent, lastModified: new Date().toISOString().split('T')[0]}
                : block
        ));

        setEditingContent(prev => ({...prev, [blockId]: ''}));
        setHasChanges(prev => ({...prev, [blockId]: false}));

        toast.success('Изменения сохранены');
    };

    const handleReset = (blockId: string) => {
        const originalContent = textBlocks.find(block => block.id === blockId)?.content || '';
        setEditingContent(prev => ({...prev, [blockId]: originalContent}));
        setHasChanges(prev => ({...prev, [blockId]: false}));

        toast.success('Изменения отменены');
    };

    const getCurrentContent = (blockId: string) => {
        return editingContent[blockId] !== undefined
            ? editingContent[blockId]
            : textBlocks.find(block => block.id === blockId)?.content || '';
    };

    const tabConfig = [
        {id: 'history', label: 'История', icon: History},
        {id: 'mission', label: 'Миссия', icon: Target},
        {id: 'team', label: 'Команда', icon: Users},
        {id: 'achievements', label: 'Достижения', icon: Award}
    ];
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Редактирование страницы «О ЦОДД»</h2>
                    <p className="text-gray-600 text-sm sm:text-base">Управляйте содержимым текстовых блоков
                        страницы</p>
                </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="flex w-full bg-gray-200 rounded-full p-1">
                    {tabConfig.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <TabsTrigger
                                key={tab.id}
                                value={tab.id}
                                className="flex items-center justify-center flex-1 py-2 px-2 sm:px-3 md:px-4 text-xs sm:text-sm md:text-base font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap min-w-0"
                            >
                                <Icon className="h-4 w-4" />
                                <span className="hidden sm:inline ml-2">{tab.label}</span>
                            </TabsTrigger>
                        );
                    })}
                </TabsList>

                {textBlocks.map((block) => (
                    <TabsContent key={block.id} value={block.id} className="outline-none">
                        <Card>
                            <CardHeader>
                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                                    <div>
                                        <CardTitle className="flex items-center space-x-2 text-base sm:text-lg">
                                            <FileText className="h-5 w-5 flex-shrink-0"/>
                                            <span>{block.title}</span>
                                        </CardTitle>
                                        <CardDescription className="text-xs sm:text-sm">
                                            Последнее
                                            изменение: {new Date(block.lastModified).toLocaleDateString('ru-RU')}
                                        </CardDescription>
                                    </div>
                                    {hasChanges[block.id] && (
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                type="button"
                                                onClick={() => handleReset(block.id)}
                                                className="!bg-white !border !border-border !text-black hover:!bg-gray-200 py-1.5 px-2.5 text-xs sm:text-sm"
                                            >
                                                <div className="flex items-center">
                                                    <RotateCcw className="h-3 w-3 sm:h-4 sm:w-4 mr-1"/>
                                                    <span className="hidden xs:inline">Отменить</span>
                                                </div>
                                            </Button>
                                            <Button
                                                type="button"
                                                onClick={() => handleSave(block.id)}
                                                className="hover:!bg-primary/90 py-1.5 px-2.5 text-xs sm:text-sm"
                                            >
                                                <div className="flex items-center">
                                                    <Save className="h-3 w-3 sm:h-4 sm:w-4 mr-1"/>
                                                    <span className="hidden xs:inline">Сохранить</span>
                                                </div>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label htmlFor={`content-${block.id}`} className="text-sm">
                                        Содержание
                                    </Label>
                                    <Textarea
                                        id={`content-${block.id}`}
                                        value={getCurrentContent(block.id)}
                                        onChange={(e) => handleContentChange(block.id, e.target.value)}
                                        rows={12} // немного уменьшено для мобильных
                                        className="mt-2 font-mono text-xs sm:text-sm !p-3"
                                        placeholder="Введите содержание блока..."
                                    />
                                </div>

                                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                                    <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Предварительный
                                        просмотр:</h4>
                                    <div
                                        className="prose prose-xs sm:prose-sm max-w-none text-gray-700 whitespace-pre-wrap break-words">
                                        {getCurrentContent(block.id) || 'Содержимое пустое'}
                                    </div>
                                </div>

                                {!hasChanges[block.id] && (
                                    <div className="flex justify-end">
                                        <Button
                                            type="button"
                                            onClick={() => {
                                                setEditingContent((prev) => ({...prev, [block.id]: block.content}));
                                            }}
                                            className="!border !border-border !text-black !bg-white hover:!bg-gray-200 py-1.5 px-3 text-xs sm:text-sm"
                                        >
                                            <div className="flex items-center">
                                                <FileText className="h-3 w-3 sm:h-4 sm:w-4 mr-1"/>
                                                <span>Начать редактирование</span>
                                            </div>
                                        </Button>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </TabsContent>
                ))}
            </Tabs>

            {/* Help Section */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg sm:text-xl">Справка по редактированию</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 gap-4 text-xs sm:text-sm">
                        <div>
                            <h4 className="font-medium mb-2">Форматирование текста:</h4>
                            <ul className="space-y-1 text-gray-600">
                                <li>• Используйте символ «•» для списков</li>
                                <li>• Двойной перенос строки для абзацев</li>
                                <li>• Заголовки выделяйте заглавными буквами</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">Рекомендации:</h4>
                            <ul className="space-y-1 text-gray-600">
                                <li>• Сохраняйте изменения регулярно</li>
                                <li>• Проверяйте предварительный просмотр</li>
                                <li>• Используйте простые и понятные формулировки</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}