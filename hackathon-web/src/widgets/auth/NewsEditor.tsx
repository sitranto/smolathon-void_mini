'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/ui/Card';
import { Input } from '@/ui/Input';
import { Textarea } from '@/ui/TextArea';
import { Label } from '@/ui/Label';
import { Badge } from '@/ui/Badge';
import Button from '@/ui/Button';
import {
    Plus,
    Edit3,
    Trash2,
    Save,
    X,
    Calendar,
    Eye,
    ImageIcon,
    FileText,
} from 'lucide-react';
import { toast } from 'sonner';
import {
    getNews,
    addMaterial,
    updateMaterial,
    deleteMaterial,
} from '@/api/services/materialService/service';
import {AddMaterialRequest, MaterialModel} from "@/types/main";
import {addPicture} from "@/api/services/pictureService/service";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/ui/Alert-dialog";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/Dialog";

export function NewsEditor() {
    const [news, setNews] = useState<MaterialModel[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingNews, setEditingNews] = useState<MaterialModel | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        status: 'draft' as 'published' | 'draft',
        category: 'Технологии',
        image: '',
    });
    const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const loadNews = async () => {
            try {
                const data = await getNews();
                setNews(data);
            } catch (error) {
                console.error('Ошибка загрузки новостей:', error);
                toast.error('Не удалось загрузить новости');
            } finally {
                setLoading(false);
            }
        };
        loadNews();
    }, []);

    const handleImageDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
        else if (e.type === 'dragleave') setDragActive(false);
    };

    const handleImageDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                try {
                    const response = await addPicture(file);
                    const imageUrl = URL.createObjectURL(file); // или response.url
                    setImagePreview(imageUrl);
                    setFormData((prev) => ({ ...prev, image: imageUrl }));
                    setSelectedImageFile(file);
                } catch (err) {
                    toast.error('Ошибка загрузки изображения');
                }
            } else {
                toast.error('Пожалуйста, выберите изображение (JPEG, PNG, GIF)');
            }
        }
    };

    const handleImageSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                try {
                    const response = await addPicture(file);
                    const imageUrl = URL.createObjectURL(file);
                    setImagePreview(imageUrl);
                    setFormData((prev) => ({ ...prev, image: imageUrl }));
                    setSelectedImageFile(file);
                } catch (err) {
                    toast.error('Ошибка загрузки изображения');
                }
            } else {
                toast.error('Пожалуйста, выберите изображение (JPEG, PNG, GIF)');
            }
        }
    };

    const clearImage = () => {
        setImagePreview(null);
        setFormData((prev) => ({ ...prev, image: '' }));
        setSelectedImageFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleCreateNews = () => {
        setFormData({
            title: '',
            excerpt: '',
            content: '',
            status: 'draft',
            category: 'Технологии',
            image: '',
        });
        setEditingNews(null);
        clearImage();
        setIsDialogOpen(true);
    };

    const handleEditNews = (newsItem: MaterialModel) => {
        setFormData({
            title: newsItem.title!,
            excerpt: newsItem.preview!,
            content: newsItem.content!,
            status: newsItem.isActive!,
            category: newsItem.materialType.name!,
            image: newsItem.pictureId || '',
        });
        setImagePreview(newsItem.pictureId || null);
        setSelectedImageFile(null);
        setEditingNews(newsItem);
        setIsDialogOpen(true);
    };

    const handleSaveNews = async () => {
        if (!formData.title.trim() || !formData.excerpt.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        const payload: AddMaterialRequest = {
            title: formData.title,
            preview: formData.excerpt,
            content: formData.content,
            isActive: formData.status === 'draft' ? false : true,
            category: formData.category,
            image: formData.image,
        };

        try {
            if (editingNews) {
                await updateMaterial(editingNews.id, payload);
                setNews((prev) =>
                    prev.map((item) => (item.id === editingNews.id ? { ...item, ...payload } : item))
                );
                toast.success('Новость обновлена');
            } else {
                await addMaterial(payload);
                const updatedNews = await getNews();
                setNews(updatedNews);
                toast.success('Новость создана');
            }
            setIsDialogOpen(false);
            clearImage();
        } catch (error) {
            console.error('Ошибка сохранения:', error);
            toast.error('Не удалось сохранить новость');
        }
    };

    const handleDeleteNews = async (id: string) => {
        try {
            await deleteMaterial(id);
            setNews((prev) => prev.filter((item) => item.id !== id));
            toast.success('Новость удалена');
        } catch (error) {
            console.error('Ошибка удаления:', error);
            toast.error('Не удалось удалить новость');
        }
    };

    const handleToggleStatus = async (id: string) => {
        const item = news.find((n) => n.id === id);
        if (!item) return;
        const newStatus = item.isActive ? 'draft' : 'published';
        try {
            await updateMaterial(id, {materialTypeId: "", tagId: "", ...item, status: newStatus });
            setNews((prev) =>
                prev.map((n) => (n.id === id ? { ...n, status: newStatus } : n))
            );
            toast.success('Статус изменён');
        } catch (error) {
            console.error('Ошибка обновления статуса:', error);
            toast.error('Не удалось изменить статус');
        }
    };

    if (loading) return <div className="p-6">Загрузка новостей...</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Управление новостями</h2>
                    <p className="text-gray-600 text-sm sm:text-base">Создавайте, редактируйте и публикуйте новости</p>
                </div>
                <Button type="button" onClick={handleCreateNews} className="py-1.5 px-2.5 hover:!bg-primary/90 w-full sm:w-auto">
                    <div className="flex items-center justify-center">
                        <Plus className="h-4 w-4 mr-2" />
                        Добавить новость
                    </div>
                </Button>
            </div>

            {/* News List */}
            <div className="grid gap-4 w-full">
                {news.map((newsItem) => (
                    <Card key={newsItem.id} className="w-full mx-0 my-1">
                        <CardContent className="p-3 sm:p-6 w-full">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <h3 className="text-base sm:text-lg font-semibold text-gray-900 break-words">
                                            {newsItem.title}
                                        </h3>
                                        <Badge
                                            variant={newsItem.isActive ? 'default' : 'secondary'}
                                            className="text-xs sm:text-sm whitespace-nowrap"
                                        >
                                            {newsItem.isActive ? 'Опубликована' : 'Черновик'}
                                        </Badge>
                                    </div>
                                    <p className="text-gray-600 mb-3 text-sm leading-tight break-words">{newsItem.preview}</p>
                                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <Calendar className="h-3 w-3 mr-1 flex-shrink-0" />
                                            {new Date(newsItem.createdDate).toLocaleDateString('ru-RU')}
                                        </div>
                                        <div className="flex items-center">
                                            <FileText className="h-3 w-3 mr-1 flex-shrink-0" />
                                            {newsItem.content!.length} симв.
                                        </div>
                                        {newsItem.pictureId && (
                                            <div className="flex items-center">
                                                <ImageIcon className="h-3 w-3 mr-1 flex-shrink-0" />
                                                Есть изображение
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2 sm:mt-0">
                                    <Button
                                        type="button"
                                        onClick={() => handleToggleStatus(newsItem.id)}
                                        className="!bg-white !border !border-border !text-black hover:!bg-gray-200 py-1 px-2 text-xs"
                                    >
                                        <Eye className="h-3 w-3" />
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={() => handleEditNews(newsItem)}
                                        className="!bg-white !border !border-border !text-black hover:!bg-gray-200 py-1 px-2 py-1 text-xs"
                                    >
                                        <Edit3 className="h-3 w-3" />
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                type="button"
                                                className="py-1 px-2 !bg-white hover:!bg-gray-200 !border !text-red-600 hover:!text-red-700 !border-red-200 hover:!border-red-300"
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent className="!bg-white !text-black !border-none">
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Удалить новость?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Вы уверены, что хотите удалить новость «{newsItem.title}»? Это действие нельзя отменить.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel className="!border !border-border text-black hover:!bg-gray-200">
                                                    Отмена
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={() => handleDeleteNews(newsItem.id)}
                                                    className="bg-red-600 hover:bg-red-700"
                                                >
                                                    Удалить
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black p-4 sm:p-6">
                    <DialogHeader>
                        <DialogTitle>
                            {editingNews ? 'Редактировать новость' : 'Создать новость'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingNews
                                ? 'Внесите изменения в новость'
                                : 'Заполните форму для создания новости'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <Label htmlFor="title" className="text-sm">Заголовок *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                                    placeholder="Введите заголовок новости"
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <Label htmlFor="excerpt" className="text-sm">Краткое описание *</Label>
                                <Textarea
                                    id="excerpt"
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, excerpt: e.target.value }))}
                                    placeholder="Краткое описание новости для превью"
                                    rows={3}
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <Label htmlFor="content" className="text-sm">Содержание</Label>
                                <Textarea
                                    id="content"
                                    value={formData.content}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
                                    placeholder="Полное содержание новости"
                                    rows={8}
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div>
                                <Label htmlFor="status" className="text-sm">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, status: e.target.value as never }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-sm"
                                >
                                    <option value="draft">Черновик</option>
                                    <option value="published">Опубликовать</option>
                                </select>

                                <Label htmlFor="category" className="text-sm mt-3">Категория</Label>
                                <select
                                    id="category"
                                    value={formData.category}
                                    onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-sm"
                                >
                                    <option value="Технологии">Технологии</option>
                                    <option value="Инфраструктура">Инфраструктура</option>
                                    <option value="Изменение">Изменение</option>
                                    <option value="Статистика">Статистика</option>
                                    <option value="Модернизация">Модернизация</option>
                                    <option value="Экология">Экология</option>
                                    <option value="Статьи">Статьи</option>
                                </select>
                            </div>

                            {/* Image Upload */}
                            <div className="sm:col-span-2">
                                <Label className="text-sm">Изображение для новости</Label>
                                <div
                                    className={`relative border-2 border-dashed rounded-lg p-4 text-center transition-colors ${
                                        dragActive ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-gray-400'
                                    }`}
                                    onDragEnter={handleImageDrag}
                                    onDragLeave={handleImageDrag}
                                    onDragOver={handleImageDrag}
                                    onDrop={handleImageDrop}
                                >
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={handleImageSelect}
                                        ref={fileInputRef}
                                    />
                                    <div className="space-y-2">
                                        {imagePreview ? (
                                            <div className="flex flex-col items-center space-y-2">
                                                <img src={imagePreview} alt="Preview" className="max-h-24 object-contain rounded" />
                                                <Button type="button" onClick={clearImage} className="py-1 px-2 text-xs">
                                                    <X className="h-3 w-3 mr-1" />
                                                    Удалить
                                                </Button>
                                            </div>
                                        ) : (
                                            <>
                                                <ImageIcon className="h-6 w-6 text-gray-400 mx-auto" />
                                                <div>
                                                    <p className="text-xs font-medium">Перетащите изображение или нажмите</p>
                                                    <p className="text-xs text-gray-500 mt-1">Поддерживаемые форматы: JPG, PNG, GIF</p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4 border-t !border-border">
                            <Button
                                type="button"
                                onClick={() => setIsDialogOpen(false)}
                                className="w-full sm:w-auto !bg-white !border !border-border !text-black hover:!bg-gray-200 py-2 px-3"
                            >
                                <div className="flex items-center align-center justify-center">
                                    <X className="h-4 w-4 mr-2" />
                                    Отмена
                                </div>
                            </Button>
                            <Button
                                type="button"
                                onClick={handleSaveNews}
                                className="w-full sm:w-auto hover:!bg-primary/90 py-2 px-3"
                            >
                                <div className="flex items-center align-center justify-center">
                                    <Save className="h-4 w-4 mr-2" />
                                    {editingNews ? 'Сохранить' : 'Создать'}
                                </div>
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}