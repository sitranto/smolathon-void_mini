'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Label } from '@/ui/Label';
import { Textarea } from '@/ui/TextArea';
import Button from '@/ui/Button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/ui/Tabs';
import { Save, RotateCcw, FileText, History, Users, Target, Award } from 'lucide-react';
import { toast } from 'sonner';
import {
    getTextContent,
    upsertTextContent,
} from '@/api/services/textContentService/service';
import {CreateTextContextApiModel, TextContentApiModel} from "@/types/main";

interface TextBlock {
    id: string;
    title: string;
    content: string;
}

const blockConfig = [
    { id: 'history', title: 'История ЦОДД', icon: History },
    { id: 'mission', title: 'Миссия и цели', icon: Target },
    { id: 'team', title: 'Наша команда', icon: Users },
    { id: 'achievements', title: 'Достижения', icon: Award },
];

export function AboutEditor() {
    const [textBlocks, setTextBlocks] = useState<TextBlock[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingContent, setEditingContent] = useState<Record<string, string>>({});
    const [hasChanges, setHasChanges] = useState<Record<string, boolean>>({});

    useEffect(() => {
        const loadContent = async () => {
            try {
                const blocks = await Promise.all(
                    blockConfig.map(async (block) => {
                        const data: TextContentApiModel = await getTextContent(block.id);
                        return {
                            id: block.id,
                            title: block.title,
                            content: data.value || '',
                        };
                    })
                );
                setTextBlocks(blocks);
            } catch (error) {
                console.error('Ошибка загрузки текстов:', error);
                toast.error('Не удалось загрузить данные');
            } finally {
                setLoading(false);
            }
        };

        loadContent();
    }, []);

    const handleContentChange = (blockId: string, content: string) => {
        setEditingContent((prev) => ({ ...prev, [blockId]: content }));
        const original = textBlocks.find((b) => b.id === blockId)?.content || '';
        setHasChanges((prev) => ({ ...prev, [blockId]: content !== original }));
    };

    const handleSave = async (blockId: string) => {
        const newContent = editingContent[blockId];
        if (!newContent?.trim()) return;

        try {
            const payload: CreateTextContextApiModel = { name: blockId, value: newContent };
            await upsertTextContent(payload);

            setTextBlocks((prev) =>
                prev.map((block) =>
                    block.id === blockId
                        ? { ...block, content: newContent, lastModified: new Date().toISOString().split('T')[0] }
                        : block
                )
            );

            setEditingContent((prev) => ({ ...prev, [blockId]: '' }));
            setHasChanges((prev) => ({ ...prev, [blockId]: false }));
            toast.success('Изменения сохранены');
        } catch (error) {
            console.error('Ошибка сохранения:', error);
            toast.error('Не удалось сохранить изменения');
        }
    };

    const handleReset = (blockId: string) => {
        const original = textBlocks.find((b) => b.id === blockId)?.content || '';
        setEditingContent((prev) => ({ ...prev, [blockId]: original }));
        setHasChanges((prev) => ({ ...prev, [blockId]: false }));
        toast.success('Изменения отменены');
    };

    const getCurrentContent = (blockId: string) => {
        return editingContent[blockId] !== undefined
            ? editingContent[blockId]
            : textBlocks.find((b) => b.id === blockId)?.content || '';
    };

    if (loading) {
        return <div className="p-6">Загрузка...</div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Редактирование страницы «О ЦОДД»</h2>
                <p className="text-gray-600 text-sm sm:text-base">Управляйте содержимым текстовых блоков страницы</p>
            </div>

            <Tabs defaultValue="history">
                <TabsList className="flex w-full bg-gray-200 rounded-full p-1">
                    {blockConfig.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <TabsTrigger
                                key={tab.id}
                                value={tab.id}
                                className="flex items-center justify-center flex-1 py-2 px-2 sm:px-3 md:px-4 text-xs sm:text-sm md:text-base font-medium !text-black rounded-md transition-colors duration-200 data-[state=active]:!bg-white data-[state=active]:!rounded-full whitespace-nowrap min-w-0"
                            >
                                <Icon className="h-4 w-4" />
                                <span className="hidden sm:inline ml-2">{tab.title}</span>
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
                                            <FileText className="h-5 w-5 flex-shrink-0" />
                                            <span>{block.title}</span>
                                        </CardTitle>
                                    </div>
                                    {hasChanges[block.id] && (
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                type="button"
                                                onClick={() => handleReset(block.id)}
                                                className="!bg-white !border !border-border !text-black hover:!bg-gray-200 py-1.5 px-2.5 text-xs sm:text-sm"
                                            >
                                                <div className="flex items-center">
                                                    <RotateCcw className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                                    <span className="hidden xs:inline">Отменить</span>
                                                </div>
                                            </Button>
                                            <Button
                                                type="button"
                                                onClick={() => handleSave(block.id)}
                                                className="hover:!bg-primary/90 py-1.5 px-2.5 text-xs sm:text-sm"
                                            >
                                                <div className="flex items-center">
                                                    <Save className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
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
                                        rows={12}
                                        className="mt-2 font-mono text-xs sm:text-sm !p-3"
                                        placeholder="Введите содержание блока..."
                                    />
                                </div>

                                <div className="bg-gray-50 p-3 sm:p-4 rounded-lg">
                                    <h4 className="font-medium text-gray-900 mb-2 text-sm sm:text-base">Предварительный просмотр:</h4>
                                    <div className="prose prose-xs sm:prose-sm max-w-none text-gray-700 whitespace-pre-wrap break-words">
                                        {getCurrentContent(block.id) || 'Содержимое пустое'}
                                    </div>
                                </div>

                                {!hasChanges[block.id] && (
                                    <div className="flex justify-end">
                                        <Button
                                            type="button"
                                            onClick={() => {
                                                const current = textBlocks.find((b) => b.id === block.id)?.content || '';
                                                setEditingContent((prev) => ({ ...prev, [block.id]: current }));
                                            }}
                                            className="!border !border-border !text-black !bg-white hover:!bg-gray-200 py-1.5 px-3 text-xs sm:text-sm"
                                        >
                                            <div className="flex items-center">
                                                <FileText className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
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