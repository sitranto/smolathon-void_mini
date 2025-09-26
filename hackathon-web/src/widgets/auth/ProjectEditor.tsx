import { useState } from 'react';
import Button from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Textarea } from '@/ui/TextArea';
import { Card, CardContent} from '@/ui/Card';
import { Label } from '@/ui/Label';
import { Badge } from '@/ui/Badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/Dialog';
import {
    Plus,
    Edit3,
    Trash2,
    Save,
    X,
    Calendar,
    MapPin,
    DollarSign,
    Clock,
    CheckCircle,
    AlertCircle,
    Pause,
    Upload
} from 'lucide-react';
import { toast } from 'sonner';
import Image from "next/image";

interface Project {
    id: number;
    title: string;
    description: string;
    location: string;
    budget: string;
    startDate: string;
    endDate: string;
    status: 'planning' | 'in-progress' | 'completed' | 'paused';
    progress: number;
    image?: string;
}

export function ProjectsEditor() {
    const [projects, setProjects] = useState<Project[]>([
        {
            id: 1,
            title: "Реконструкция ул. Ленина",
            description: "Модернизация светофорной системы и установка новых камер видеонаблюдения",
            location: "ул. Ленина, от ул. Коммунистической до ул. Дзержинского",
            budget: "4.2 млн руб.",
            startDate: "2024-03-01",
            endDate: "2024-08-15",
            status: "completed",
            progress: 100
        },
        {
            id: 2,
            title: "Умные светофоры на Краснинском шоссе",
            description: "Внедрение адаптивной системы управления светофорами с датчиками интенсивности движения",
            location: "Краснинское шоссе, участок 2.5 км",
            budget: "6.8 млн руб.",
            startDate: "2024-09-01",
            endDate: "2025-02-28",
            status: "in-progress",
            progress: 65
        },
        {
            id: 3,
            title: "Система мониторинга центральных улиц",
            description: "Установка дополнительных камер и датчиков для комплексного мониторинга",
            location: "ул. Большая Советская, пл. Ленина, ул. Октябрьской Революции",
            budget: "3.1 млн руб.",
            startDate: "2025-01-15",
            endDate: "2025-05-30",
            status: "planning",
            progress: 0
        },
        {
            id: 4,
            title: "Оптимизация транспортных развязок",
            description: "Реорганизация схемы движения на крупных пересечениях",
            location: "Развязка Краснинское шоссе - ул. Кирова",
            budget: "2.9 млн руб.",
            startDate: "2024-11-01",
            endDate: "2025-01-20",
            status: "paused",
            progress: 25
        }
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isImageUploaderOpen, setIsImageUploaderOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        budget: '',
        startDate: '',
        endDate: '',
        status: 'planning' as Project['status'],
        progress: 0,
        image: ''
    });

    const statusConfig = {
        planning: { label: 'Планирование', icon: Clock, color: 'bg-blue-500' },
        'in-progress': { label: 'В работе', icon: AlertCircle, color: 'bg-yellow-500' },
        completed: { label: 'Завершён', icon: CheckCircle, color: 'bg-green-500' },
        paused: { label: 'Приостановлен', icon: Pause, color: 'bg-gray-500' }
    };

    const handleCreateProject = () => {
        setFormData({
            title: '',
            description: '',
            location: '',
            budget: '',
            startDate: '',
            endDate: '',
            status: 'planning',
            progress: 0,
            image: ''
        });
        setEditingProject(null);
        setIsDialogOpen(true);
    };

    const handleEditProject = (project: Project) => {
        setFormData({
            title: project.title,
            description: project.description,
            location: project.location,
            budget: project.budget,
            startDate: project.startDate,
            endDate: project.endDate,
            status: project.status,
            progress: project.progress,
            image: project.image || ''
        });
        setEditingProject(project);
        setIsDialogOpen(true);
    };

    const handleImageSelect = (imageUrl: string) => {
        setFormData(prev => ({ ...prev, image: imageUrl }));
    };

    const handleSaveProject = () => {
        if (!formData.title.trim() || !formData.description.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        if (editingProject) {
            // Update existing project
            setProjects(prev => prev.map(item =>
                item.id === editingProject.id
                    ? { ...item, ...formData }
                    : item
            ));
            toast.success('Проект обновлён');
        } else {
            // Create new project
            const newProject: Project = {
                id: Math.max(...projects.map(p => p.id)) + 1,
                ...formData
            };
            setProjects(prev => [newProject, ...prev]);
            toast.success('Проект создан');
        }

        setIsDialogOpen(false);
        setEditingProject(null);
    };

    const handleDeleteProject = (id: number) => {
        setProjects(prev => prev.filter(item => item.id !== id));
        toast.success('Проект удалён');
    };

    const getStatusBadge = (status: Project['status']) => {
        const config = statusConfig[status];
        const Icon = config.icon;
        return (
            <Badge variant="secondary" className="flex items-center space-x-1">
                <Icon className="h-3 w-3" />
                <span>{config.label}</span>
            </Badge>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Управление проектами</h2>
                    <p className="text-gray-600">Создавайте и редактируйте информацию о проектах ЦОДД</p>
                </div>
                <Button type={"button"} onClick={handleCreateProject}>
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить проект
                </Button>
            </div>

            {/* Projects Grid */}
            <div className="grid gap-6">
                {projects.map((project) => {
                    const statusConfig_ = statusConfig[project.status];
                    const StatusIcon = statusConfig_.icon;

                    return (
                        <Card key={project.id}>
                            <CardContent className="p-6">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-3 mb-2">
                                            <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                                            {getStatusBadge(project.status)}
                                        </div>
                                        <p className="text-gray-600 mb-3">{project.description}</p>
                                    </div>
                                    <div className="flex items-center space-x-2 ml-4">
                                        <Button
                                            type={"button"}
                                            onClick={() => handleEditProject(project)}
                                        >
                                            <Edit3 className="h-4 w-4 mr-1" />
                                            Редактировать
                                        </Button>
                                        <Button
                                            type={"button"}
                                            onClick={() => handleDeleteProject(project.id)}
                                            className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <MapPin className="h-4 w-4" />
                                        <span>{project.location}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <DollarSign className="h-4 w-4" />
                                        <span>{project.budget}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <Calendar className="h-4 w-4" />
                                        <span>
                      {new Date(project.startDate).toLocaleDateString('ru-RU')} - {new Date(project.endDate).toLocaleDateString('ru-RU')}
                    </span>
                                    </div>
                                </div>

                                {project.image && (
                                    <div className="mb-4">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            width={800}
                                            height={600}
                                            className="w-full max-w-md h-32 object-cover rounded-lg border"
                                        />
                                    </div>
                                )}

                                {/* Progress Bar */}
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Прогресс выполнения</span>
                                        <span className="font-medium">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className={`h-2 rounded-full ${statusConfig_.color}`}
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editingProject ? 'Редактировать проект' : 'Создать проект'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingProject ? 'Внесите изменения в проект' : 'Заполните форму для создания нового проекта'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Label htmlFor="title">Название проекта *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    placeholder="Введите название проекта"
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="description">Описание *</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    placeholder="Описание проекта"
                                    rows={4}
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="location">Местоположение</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                                    placeholder="Адрес или участок работ"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="budget">Бюджет</Label>
                                <Input
                                    id="budget"
                                    value={formData.budget}
                                    onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                                    placeholder="например, 5.2 млн руб."
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="status">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as Project['status'] }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                >
                                    <option value="planning">Планирование</option>
                                    <option value="in-progress">В работе</option>
                                    <option value="completed">Завершён</option>
                                    <option value="paused">Приостановлен</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="startDate">Дата начала</Label>
                                <Input
                                    id="startDate"
                                    type="date"
                                    value={formData.startDate}
                                    onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="endDate">Дата окончания</Label>
                                <Input
                                    id="endDate"
                                    type="date"
                                    value={formData.endDate}
                                    onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="progress">Прогресс выполнения: {formData.progress}%</Label>
                                <input
                                    id="progress"
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={formData.progress}
                                    onChange={(e) => setFormData(prev => ({ ...prev, progress: parseInt(e.target.value) }))}
                                    className="mt-2 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label>Изображение проекта</Label>
                                <div className="mt-2 space-y-3">
                                    {formData.image ? (
                                        <div className="space-y-2">
                                            <Image
                                                src={formData.image}
                                                alt="Выбранное изображение"
                                                width={800}
                                                height={600}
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
                            <Button type={"button"} onClick={() => setIsDialogOpen(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Отмена
                            </Button>
                            <Button type={"button"} onClick={handleSaveProject}>
                                <Save className="h-4 w-4 mr-2" />
                                {editingProject ? 'Сохранить изменения' : 'Создать проект'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}