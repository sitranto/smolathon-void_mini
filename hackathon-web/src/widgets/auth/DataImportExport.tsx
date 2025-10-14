'use client';

import { useState } from 'react';
import Button from '@/ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/Card';
import { Input } from '@/ui/Input';
import { Label } from '@/ui/Label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/Tabs';
import { Progress } from '@/components/Progress';
import { Badge } from '@/ui/Badge';
import {
    Upload,
    Download,
    FileSpreadsheet,
    Database,
    RefreshCw,
    FileText,
    BarChart3,
    Car,
    Camera,
    Archive
} from 'lucide-react';
import { toast } from 'sonner';

interface ImportJob {
    id: string;
    filename: string;
    type: 'violations' | 'accidents' | 'evacuations' | 'traffic_lights' | 'cameras';
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    recordsTotal: number;
    recordsProcessed: number;
    errors: number;
    startTime: string;
    endTime?: string;
}

interface ExportJob {
    id: string;
    name: string;
    type: 'violations' | 'accidents' | 'evacuations' | 'traffic_lights' | 'cameras' | 'full_report';
    format: 'csv' | 'xlsx' | 'json';
    status: 'pending' | 'processing' | 'completed' | 'failed';
    progress: number;
    fileSize?: string;
    downloadUrl?: string;
    createdAt: string;
}

type AllExportTypes = ExportJob['type'];

export function DataImportExport() {
    const [activeTab, setActiveTab] = useState('import');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [importType, setImportType] = useState<ImportJob['type']>('violations');
    const [isUploading, setIsUploading] = useState(false);

    const [importJobs, setImportJobs] = useState<ImportJob[]>([
        {
            id: '1',
            filename: 'violations_december_2024.csv',
            type: 'violations',
            status: 'completed',
            progress: 100,
            recordsTotal: 15420,
            recordsProcessed: 15420,
            errors: 0,
            startTime: '2024-12-26T09:30:00',
            endTime: '2024-12-26T09:45:00'
        },
        {
            id: '2',
            filename: 'evacuations_2024.csv',
            type: 'evacuations',
            status: 'completed',
            progress: 100,
            recordsTotal: 2847,
            recordsProcessed: 2830,
            errors: 17,
            startTime: '2024-12-25T14:20:00',
            endTime: '2024-12-25T14:28:00'
        },
        {
            id: '3',
            filename: 'traffic_lights_update.csv',
            type: 'traffic_lights',
            status: 'processing',
            progress: 65,
            recordsTotal: 342,
            recordsProcessed: 222,
            errors: 3,
            startTime: '2024-12-26T11:15:00'
        }
    ]);

    const [exportJobs, setExportJobs] = useState<ExportJob[]>([
        {
            id: '1',
            name: 'Отчет по эвакуациям за 2024 год',
            type: 'evacuations',
            format: 'xlsx',
            status: 'completed',
            progress: 100,
            fileSize: '2.4 MB',
            downloadUrl: '#',
            createdAt: '2024-12-26T10:30:00'
        },
        {
            id: '2',
            name: 'Статистика нарушений (ноябрь-декабрь)',
            type: 'violations',
            format: 'csv',
            status: 'completed',
            progress: 100,
            fileSize: '8.7 MB',
            downloadUrl: '#',
            createdAt: '2024-12-25T16:45:00'
        }
    ]);

    const importTypeLabels: Record<AllExportTypes, string> = {
        violations: 'Нарушения ПДД',
        accidents: 'ДТП',
        evacuations: 'Эвакуации',
        traffic_lights: 'Светофоры',
        cameras: 'Камеры',
        full_report: 'Полный отчёт',
    };

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'completed':
                return <Badge className="bg-green-500 text-white text-xs px-2 py-0.5">Завершено</Badge>;
            case 'processing':
                return <Badge className="bg-blue-500 text-white text-xs px-2 py-0.5">Обработка</Badge>;
            case 'failed':
                return <Badge className="bg-red-500 text-white text-xs px-2 py-0.5">Ошибка</Badge>;
            case 'pending':
                return <Badge className="bg-yellow-500 text-white text-xs px-2 py-0.5">Ожидание</Badge>;
            default:
                return <Badge variant="secondary" className="text-xs px-2 py-0.5">{status}</Badge>;
        }
    };

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'violations':
                return BarChart3;
            case 'accidents':
                return Car;
            case 'evacuations':
                return Archive;
            case 'traffic_lights':
                return Database;
            case 'cameras':
                return Camera;
            default:
                return FileText;
        }
    };

    const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
                toast.error('Пожалуйста, выберите CSV файл');
                return;
            }
            setSelectedFile(file);
        }
    };

    const handleImport = async () => {
        if (!selectedFile) {
            toast.error('Выберите файл для импорта');
            return;
        }

        setIsUploading(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const newJob: ImportJob = {
            id: Date.now().toString(),
            filename: selectedFile.name,
            type: importType,
            status: 'processing',
            progress: 0,
            recordsTotal: Math.floor(Math.random() * 10000) + 1000,
            recordsProcessed: 0,
            errors: 0,
            startTime: new Date().toISOString()
        };

        setImportJobs(prev => [newJob, ...prev]);
        setSelectedFile(null);
        setIsUploading(false);
        toast.success('Импорт запущен');

        const interval = setInterval(() => {
            setImportJobs(prev => prev.map(job => {
                if (job.id === newJob.id && job.progress < 100) {
                    const newProgress = Math.min(job.progress + Math.random() * 20, 100);
                    const newProcessed = Math.floor((newProgress / 100) * job.recordsTotal);
                    const newErrors = Math.floor(Math.random() * 10);

                    if (newProgress >= 100) {
                        return {
                            ...job,
                            progress: 100,
                            recordsProcessed: job.recordsTotal - newErrors,
                            errors: newErrors,
                            status: 'completed' as const,
                            endTime: new Date().toISOString()
                        };
                    }

                    return {
                        ...job,
                        progress: newProgress,
                        recordsProcessed: newProcessed,
                        errors: newErrors
                    };
                }
                return job;
            }));
        }, 1000);

        setTimeout(() => clearInterval(interval), 8000);
    };

    const handleExport = (type: ExportJob['type'], format: ExportJob['format']) => {
        const newJob: ExportJob = {
            id: Date.now().toString(),
            name: `Экспорт ${importTypeLabels[type]} ${new Date().toLocaleDateString('ru-RU')}`,
            type,
            format,
            status: 'processing',
            progress: 0,
            createdAt: new Date().toISOString()
        };

        setExportJobs(prev => [newJob, ...prev]);
        toast.success('Экспорт запущен');

        const interval = setInterval(() => {
            setExportJobs(prev => prev.map(job => {
                if (job.id === newJob.id && job.progress < 100) {
                    const newProgress = Math.min(job.progress + Math.random() * 25, 100);

                    if (newProgress >= 100) {
                        return {
                            ...job,
                            progress: 100,
                            status: 'completed' as const,
                            fileSize: `${(Math.random() * 10 + 1).toFixed(1)} MB`,
                            downloadUrl: '#'
                        };
                    }

                    return { ...job, progress: newProgress };
                }
                return job;
            }));
        }, 800);

        setTimeout(() => clearInterval(interval), 5000);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Управление данными</h2>
                <p className="text-sm text-gray-600">Импорт и экспорт данных системы</p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="flex bg-gray-200 rounded-full p-1 gap-1 mb-4">
                    <TabsTrigger
                        value="import"
                        className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                    >
                        Импорт
                    </TabsTrigger>
                    <TabsTrigger
                        value="export"
                        className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                    >
                        Экспорт
                    </TabsTrigger>
                    <TabsTrigger
                        value="history"
                        className="flex-1 py-2 px-1 text-xs font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap"
                    >
                        История
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="import" className="space-y-4">
                    {/* Import Form */}
                    <Card>
                        <CardHeader className="p-3 sm:p-4">
                            <CardTitle className="flex items-center space-x-2 text-sm sm:text-base">
                                <Upload className="h-4 w-4" />
                                <span>Импорт CSV файлов</span>
                            </CardTitle>
                            <CardDescription className="text-xs sm:text-sm">
                                Загрузите CSV файл для импорта данных
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-3 p-3 sm:p-4">
                            <div>
                                <Label htmlFor="importType" className="text-xs sm:text-sm">Тип данных</Label>
                                <select
                                    id="importType"
                                    value={importType}
                                    onChange={(e) => setImportType(e.target.value as ImportJob['type'])}
                                    className="mt-1 w-full px-2 py-1.5 text-xs sm:text-sm border border-gray-300 rounded-md"
                                >
                                    <option value="violations">Нарушения ПДД</option>
                                    <option value="accidents">ДТП</option>
                                    <option value="evacuations">Эвакуации</option>
                                    <option value="traffic_lights">Светофоры</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="file" className="text-xs sm:text-sm">Файл данных</Label>
                                <div className="mt-1 flex flex-col sm:flex-row sm:items-center sm:space-x-2 space-y-2 sm:space-y-0">
                                    <Input
                                        id="file"
                                        type="file"
                                        accept=".csv"
                                        onChange={handleFileSelect}
                                        className="flex-1 !bg-gray-100 text-xs py-1.5"
                                    />
                                    <Button
                                        type="button"
                                        onClick={handleImport}
                                        disabled={!selectedFile || isUploading}
                                        className="w-full sm:w-auto py-1.5 px-2.5 text-xs disabled:!bg-primary/30"
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            {isUploading ? (
                                                <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
                                            ) : (
                                                <Upload className="h-3 w-3 mr-1" />
                                            )}
                                            Импортировать
                                        </div>
                                    </Button>
                                </div>
                            </div>

                            {selectedFile && (
                                <div className="p-2 bg-blue-50 rounded text-xs">
                                    <div className="flex items-center flex-wrap gap-1">
                                        <FileSpreadsheet className="h-3 w-3 text-blue-600" />
                                        <span className="font-medium text-blue-900 truncate">{selectedFile.name}</span>
                                        <span className="text-blue-600">
                                            ({(selectedFile.size / 1024 / 1024).toFixed(2)} MB)
                                        </span>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Active Import Jobs */}
                    {importJobs.filter(job => job.status === 'processing').length > 0 && (
                        <Card>
                            <CardHeader className="p-3 sm:p-4">
                                <CardTitle className="text-sm sm:text-base">Активные импорты</CardTitle>
                            </CardHeader>
                            <CardContent className="p-3 space-y-3">
                                {importJobs.filter(job => job.status === 'processing').map((job) => {
                                    const Icon = getTypeIcon(job.type);
                                    return (
                                        <div key={job.id} className="border border-border rounded p-3">
                                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                <div className="flex items-center space-x-2">
                                                    <Icon className="h-3 w-3 text-gray-600" />
                                                    <span className="font-medium text-sm truncate">{job.filename}</span>
                                                </div>
                                                {getStatusBadge(job.status)}
                                            </div>
                                            <Progress value={job.progress} className="mb-2 h-1.5" />
                                            <div className="flex justify-between text-xs text-gray-500">
                                                <span>{importTypeLabels[job.type]}</span>
                                                <span>{job.recordsProcessed} / {job.recordsTotal}</span>
                                            </div>
                                        </div>
                                    );
                                })}
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                <TabsContent value="export" className="space-y-4">
                    {/* Export Options */}
                    <div className="grid grid-cols-1 gap-3">
                        {Object.entries(importTypeLabels).map(([type, label]) => (
                            <Card key={type} className="overflow-hidden">
                                <CardHeader className="p-3 pb-2">
                                    <CardTitle className="flex items-center space-x-2 text-sm">
                                        {(() => {
                                            const Icon = getTypeIcon(type);
                                            return <Icon className="h-4 w-4" />;
                                        })()}
                                        <span>{label}</span>
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="p-3 pt-0 space-y-2">
                                    <Button
                                        type="button"
                                        onClick={() => handleExport(type as ExportJob['type'], 'csv')}
                                        className="w-full py-1.5 text-xs !text-black !border !border-border !bg-white hover:!bg-gray-200"
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Download className="h-3 w-3 mr-1" />
                                            Экспорт CSV
                                        </div>
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={() => handleExport(type as ExportJob['type'], 'xlsx')}
                                        className="w-full py-1.5 text-xs !text-black !border !border-border !bg-white hover:!bg-gray-200"
                                    >
                                        <div className={"flex items-center justify-center"}>
                                            <Download className="h-3 w-3 mr-1" />
                                            Экспорт Excel
                                        </div>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Active Export Jobs */}
                    {exportJobs.filter(job => job.status === 'processing').length > 0 && (
                        <Card>
                            <CardHeader className="p-3 sm:p-4">
                                <CardTitle className="text-sm sm:text-base">Активные экспорты</CardTitle>
                            </CardHeader>
                            <CardContent className="p-3 space-y-3">
                                {exportJobs.filter(job => job.status === 'processing').map((job) => (
                                    <div key={job.id} className="border border-border rounded p-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                            <span className="font-medium text-sm">{job.name}</span>
                                            {getStatusBadge(job.status)}
                                        </div>
                                        <Progress value={job.progress} className="mb-2 h-1.5" />
                                        <div className="flex justify-between text-xs text-gray-500">
                                            <span>{job.format.toUpperCase()}</span>
                                            <span>{job.progress.toFixed(0)}%</span>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}

                    {/* Completed Exports */}
                    {exportJobs.filter(job => job.status === 'completed').length > 0 && (
                        <Card>
                            <CardHeader className="p-3 sm:p-4">
                                <CardTitle className="text-sm sm:text-base">Готовые файлы</CardTitle>
                            </CardHeader>
                            <CardContent className="p-3 space-y-2">
                                {exportJobs.filter(job => job.status === 'completed').map((job) => (
                                    <div key={job.id}
                                         className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 border border-border rounded">
                                        <div className="min-w-0">
                                            <p className="font-medium text-sm truncate">{job.name}</p>
                                            <p className="text-xs text-gray-500">
                                                {job.fileSize} • {new Date(job.createdAt).toLocaleDateString('ru-RU')}
                                            </p>
                                        </div>
                                        <Button
                                            type="button"
                                            className="w-full sm:w-auto py-1 px-2 text-xs !text-black !border !border-border !bg-white hover:!bg-gray-200"
                                        >
                                            <div className={"flex items-center justify-center"}>
                                                <Download className="h-3 w-3 mr-1" />
                                                Скачать
                                            </div>
                                        </Button>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                    <Card>
                        <CardHeader className="p-3 sm:p-4">
                            <CardTitle className="text-sm sm:text-base">История импорта</CardTitle>
                        </CardHeader>
                        <CardContent className="p-3 space-y-2">
                            {importJobs.map((job) => {
                                const Icon = getTypeIcon(job.type);
                                return (
                                    <div key={job.id}
                                         className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 p-2 border rounded">
                                        <div className="flex items-start space-x-2 min-w-0">
                                            <Icon className="h-4 w-4 text-gray-600 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="font-medium text-sm truncate">{job.filename}</p>
                                                <p className="text-xs text-gray-500">
                                                    {importTypeLabels[job.type]} • {job.recordsProcessed} записей
                                                    {job.errors > 0 && ` • ${job.errors} ошибок`}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="text-right sm:text-left">
                                            {getStatusBadge(job.status)}
                                            <p className="text-xs text-gray-500 mt-1">
                                                {new Date(job.startTime).toLocaleDateString('ru-RU')}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}