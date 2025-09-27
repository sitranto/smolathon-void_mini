import { useState } from 'react';
import Button from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Textarea } from '@/ui/TextArea';
import { Card, CardContent} from '@/ui/Card';
import { Label } from '@/ui/Label';
import { Badge } from '@/ui/Badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/Dialog';
import {
    Plus,
    Edit3,
    Trash2,
    Save,
    X,
    Calendar,
    Eye,
    Image,
    FileText,
    Upload
} from 'lucide-react';
import { toast } from 'sonner';

interface NewsItem {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    status: 'published' | 'draft';
    image?: string;
}

export function NewsEditor() {
    const [news, setNews] = useState<NewsItem[]>([
        {
            id: 1,
            title: "Введение новой системы умных светофоров",
            excerpt: "На основных магистралях города установлены интеллектуальные светофоры",
            content: "Полное содержание новости о новой системе умных светофоров...",
            date: "2024-12-20",
            status: "published"
        },
        {
            id: 2,
            title: "Статистика дорожного движения за ноябрь",
            excerpt: "Анализ показателей загруженности дорог и эффективности регулирования",
            content: "Подробная статистика дорожного движения...",
            date: "2024-12-15",
            status: "published"
        },
        {
            id: 3,
            title: "Планы развития дорожной инфраструктуры",
            excerpt: "Обзор проектов на 2025 год",
            content: "Черновик статьи о планах развития...",
            date: "2024-12-25",
            status: "draft"
        }
    ]);

    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [isImageUploaderOpen, setIsImageUploaderOpen] = useState(false);
    const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        content: '',
        status: 'draft' as 'published' | 'draft',
        image: ''
    });

    const handleCreateNews = () => {
        setFormData({ title: '', excerpt: '', content: '', status: 'draft', image: '' });
        setEditingNews(null);
        setIsCreateDialogOpen(true);
    };

    const handleEditNews = (newsItem: NewsItem) => {
        setFormData({
            title: newsItem.title,
            excerpt: newsItem.excerpt,
            content: newsItem.content,
            status: newsItem.status,
            image: newsItem.image || ''
        });
        setEditingNews(newsItem);
        setIsCreateDialogOpen(true);
    };

    const handleImageSelect = (imageUrl: string) => {
        setFormData(prev => ({ ...prev, image: imageUrl }));
    };

    const handleSaveNews = () => {
        if (!formData.title.trim() || !formData.excerpt.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        if (editingNews) {
            // Update existing news
            setNews(prev => prev.map(item =>
                item.id === editingNews.id
                    ? { ...item, ...formData }
                    : item
            ));
            toast.success('Новость обновлена');
        } else {
            // Create new news
            const newNews: NewsItem = {
                id: Math.max(...news.map(n => n.id)) + 1,
                ...formData,
                date: new Date().toISOString().split('T')[0]
            };
            setNews(prev => [newNews, ...prev]);
            toast.success('Новость создана');
        }

        setIsCreateDialogOpen(false);
        setEditingNews(null);
    };

    const handleDeleteNews = (id: number) => {
        setNews(prev => prev.filter(item => item.id !== id));
        toast.success('Новость удалена');
    };

    const handleToggleStatus = (id: number) => {
        setNews(prev => prev.map(item =>
            item.id === id
                ? { ...item, status: item.status === 'published' ? 'draft' : 'published' }
                : item
        ));
        toast.success('Статус новости изменен');
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Управление новостями</h2>
                    <p className="text-gray-600">Создавайте, редактируйте и публикуйте новости</p>
                </div>
                <Button type={"button"} onClick={handleCreateNews}>
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить новость
                </Button>
            </div>

            {/* News List */}
            <div className="grid gap-6">
                {news.map((newsItem) => (
                    <Card key={newsItem.id}>
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{newsItem.title}</h3>
                                        <Badge variant={newsItem.status === 'published' ? 'default' : 'secondary'}>
                                            {newsItem.status === 'published' ? 'Опубликована' : 'Черновик'}
                                        </Badge>
                                    </div>
                                    <p className="text-gray-600 mb-3">{newsItem.excerpt}</p>
                                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                                        <div className="flex items-center">
                                            <Calendar className="h-4 w-4 mr-1" />
                                            {new Date(newsItem.date).toLocaleDateString('ru-RU')}
                                        </div>
                                        <div className="flex items-center">
                                            <FileText className="h-4 w-4 mr-1" />
                                            {newsItem.content.length} символов
                                        </div>
                                        {newsItem.image && (
                                            <div className="flex items-center">
                                                <Image className="h-4 w-4 mr-1" />
                                                Есть изображение
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 ml-4">
                                    <Button
                                        type="button"
                                        onClick={() => handleToggleStatus(newsItem.id)}
                                    >
                                        <Eye className="h-4 w-4 mr-1" />
                                        {newsItem.status === 'published' ? 'Скрыть' : 'Опубликовать'}
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={() => handleEditNews(newsItem)}
                                    >
                                        <Edit3 className="h-4 w-4 mr-1" />
                                        Редактировать
                                    </Button>
                                    <Button
                                        type="button"
                                        onClick={() => handleDeleteNews(newsItem.id)}
                                        className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editingNews ? 'Редактировать новость' : 'Создать новость'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingNews ? 'Внесите изменения в новость' : 'Заполните форму для создания новости'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Label htmlFor="title">Заголовок *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    placeholder="Введите заголовок новости"
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="excerpt">Краткое описание *</Label>
                                <Textarea
                                    id="excerpt"
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                                    placeholder="Краткое описание новости для превью"
                                    rows={3}
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="content">Содержание</Label>
                                <Textarea
                                    id="content"
                                    value={formData.content}
                                    onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                                    placeholder="Полное содержание новости"
                                    rows={10}
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="status">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as 'published' | 'draft' }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                >
                                    <option value="draft">Черновик</option>
                                    <option value="published">Опубликовать</option>
                                </select>
                            </div>

                            <div className="md:col-span-2">
                                <Label>Изображение</Label>
                                <div className="mt-2 space-y-3">
                                    {formData.image ? (
                                        <div className="space-y-2">
                                            <img
                                                src={formData.image}
                                                alt="Выбранное изображение"
                                                className="w-full max-w-md h-48 object-cover rounded-lg border"
                                            />
                                            <div className="flex space-x-2">
                                                <Button
                                                    type="button"
                                                    onClick={() => setIsImageUploaderOpen(true)}
                                                    className="flex-1"
                                                >
                                                    <Upload className="h-4 w-4 mr-2" />
                                                    Изменить изображение
                                                </Button>
                                                <Button
                                                    type="button"
                                                    onClick={() => setFormData(prev => ({ ...prev, image: '' }))}
                                                >
                                                    <X className="h-4 w-4 mr-2" />
                                                    Удалить
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <Button
                                            type="button"
                                            onClick={() => setIsImageUploaderOpen(true)}
                                            className="w-full h-32 border-dashed"
                                        >
                                            <div className="text-center">
                                                <Upload className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                                                <div className="text-sm text-gray-600">Нажмите для выбора изображения</div>
                                            </div>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                            <Button type="button" onClick={() => setIsCreateDialogOpen(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Отмена
                            </Button>
                            <Button type="button" onClick={handleSaveNews}>
                                <Save className="h-4 w-4 mr-2" />
                                {editingNews ? 'Сохранить изменения' : 'Создать новость'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Image Uploader */}
            {/*<ImageUploader
                isOpen={isImageUploaderOpen}
                onClose={() => setIsImageUploaderOpen(false)}
                onImageSelect={handleImageSelect}
                title="Выбор изображения для новости"
                description="Найдите подходящее изображение для иллюстрации новости"
            />*/}
        </div>
    );
}