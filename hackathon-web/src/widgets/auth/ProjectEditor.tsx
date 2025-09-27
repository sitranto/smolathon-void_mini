import {useState, useRef} from 'react';
import Button from '@/ui/Button';
import {Input} from '@/ui/Input';
import {Textarea} from '@/ui/TextArea';
import {Card, CardContent} from '@/ui/Card';
import {Label} from '@/ui/Label';
import {Badge} from '@/ui/Badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from '@/components/Dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from '@/ui/Alert-dialog';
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
    Upload,
    Paperclip
} from 'lucide-react';
import {toast} from 'sonner';
import Image from 'next/image';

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
            title: 'Реконструкция ул. Ленина',
            description: 'Модернизация светофорной системы и установка новых камер видеонаблюдения',
            location: 'ул. Ленина, от ул. Коммунистической до ул. Дзержинского',
            budget: '4.2 млн руб.',
            startDate: '2024-03-01',
            endDate: '2024-08-15',
            status: 'completed',
            progress: 100
        },
        {
            id: 2,
            title: 'Умные светофоры на Краснинском шоссе',
            description: 'Внедрение адаптивной системы управления светофорами с датчиками интенсивности движения',
            location: 'Краснинское шоссе, участок 2.5 км',
            budget: '6.8 млн руб.',
            startDate: '2024-09-01',
            endDate: '2025-02-28',
            status: 'in-progress',
            progress: 65
        },
        {
            id: 3,
            title: 'Система мониторинга центральных улиц',
            description: 'Установка дополнительных камер и датчиков для комплексного мониторинга',
            location: 'ул. Большая Советская, пл. Ленина, ул. Октябрьской Революции',
            budget: '3.1 млн руб.',
            startDate: '2025-01-15',
            endDate: '2025-05-30',
            status: 'planning',
            progress: 0
        },
        {
            id: 4,
            title: 'Оптимизация транспортных развязок',
            description: 'Реорганизация схемы движения на крупных пересечениях',
            location: 'Развязка Краснинское шоссе - ул. Кирова',
            budget: '2.9 млн руб.',
            startDate: '2024-11-01',
            endDate: '2025-01-20',
            status: 'paused',
            progress: 25
        }
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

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
        planning: {label: 'Планирование', icon: Clock, color: 'bg-blue-500'},
        'in-progress': {label: 'В работе', icon: AlertCircle, color: 'bg-yellow-500'},
        completed: {label: 'Завершён', icon: CheckCircle, color: 'bg-green-500'},
        paused: {label: 'Приостановлен', icon: Pause, color: 'bg-gray-500'}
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
        setSelectedImageFile(null);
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
        setSelectedImageFile(null);
        setEditingProject(project);
        setIsDialogOpen(true);
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        const files = Array.from(e.dataTransfer.files);
        if (files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                setSelectedImageFile(file);
                setFormData(prev => ({...prev, image: URL.createObjectURL(file)}));
            } else {
                toast.error('Пожалуйста, выберите изображение (JPEG, PNG и т.д.)');
            }
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                setSelectedImageFile(file);
                setFormData(prev => ({...prev, image: URL.createObjectURL(file)}));
            } else {
                toast.error('Пожалуйста, выберите изображение (JPEG, PNG и т.д.)');
            }
        }
    };

    const handleImageRemove = () => {
        setSelectedImageFile(null);
        setFormData(prev => ({...prev, image: ''}));
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const handleSaveProject = () => {
        if (!formData.title.trim() || !formData.description.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        if (editingProject) {
            setProjects(prev =>
                prev.map(item =>
                    item.id === editingProject.id ? {...item, ...formData} : item
                )
            );
            toast.success('Проект обновлён');
        } else {
            const newProject: Project = {
                id: projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1,
                ...formData
            };
            setProjects(prev => [newProject, ...prev]);
            toast.success('Проект создан');
        }

        setIsDialogOpen(false);
        setEditingProject(null);
        setSelectedImageFile(null);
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
                <Icon className="h-3 w-3 flex-shrink-0"/>
                <span className="text-xs sm:text-sm">{config.label}</span>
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
                <Button
                    type="button"
                    onClick={handleCreateProject}
                    className="hover:!bg-primary/90 py-1.5 px-2.5"
                >
                    <div className="flex items-center">
                        <Plus className="h-4 w-4 mr-2"/>
                        Добавить проект
                    </div>
                </Button>
            </div>

            {/* Projects List */}
            <div className="grid gap-6">
                {projects.map(project => {
                    const statusConfig_ = statusConfig[project.status];
                    return (
                        <Card key={project.id}>
                            <CardContent className="p-4 sm:p-6">
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                                                {project.title}
                                            </h3>
                                            {getStatusBadge(project.status)}
                                        </div>
                                        <p className="text-gray-600 mb-3 text-sm">{project.description}</p>

                                        <div className="space-y-2 text-sm text-gray-600">
                                            <div className="flex items-center space-x-2">
                                                <MapPin className="h-4 w-4 flex-shrink-0"/>
                                                <span>{project.location}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <DollarSign className="h-4 w-4 flex-shrink-0"/>
                                                <span>{project.budget}</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <Calendar className="h-4 w-4 flex-shrink-0"/>
                                                <span>
                          {new Date(project.startDate).toLocaleDateString('ru-RU')} –{' '}
                                                    {new Date(project.endDate).toLocaleDateString('ru-RU')}
                        </span>
                                            </div>
                                        </div>

                                        {project.image && (
                                            <div className="mt-3">
                                                <Image
                                                    src={project.image}
                                                    alt={project.title}
                                                    width={600}
                                                    height={400}
                                                    className="w-full max-w-md h-24 sm:h-32 object-cover rounded-lg border"
                                                />
                                            </div>
                                        )}

                                        {/* Progress Bar */}
                                        <div className="mt-3 space-y-1">
                                            <div className="flex justify-between text-xs sm:text-sm">
                                                <span className="text-gray-600">Прогресс</span>
                                                <span className="font-medium">{project.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className={`h-2 rounded-full ${statusConfig_.color}`}
                                                    style={{width: `${project.progress}%`}}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        <Button
                                            type="button"
                                            onClick={() => handleEditProject(project)}
                                            className="!text-black !bg-white hover:!bg-gray-200 !border !border-border py-1 px-2 sm:py-1.5 sm:px-2.5"
                                        >
                                            <Edit3 className="h-3 w-3 sm:h-4 sm:w-4"/>
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button
                                                    type="button"
                                                    className="py-1 px-2 sm:py-1.5 sm:px-2.5 !bg-white hover:!bg-gray-200 !border !text-red-600 hover:!text-red-700 !border-red-200 hover:!border-red-300"
                                                >
                                                    <Trash2 className="h-3 w-3 sm:h-4 sm:w-4"/>
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent className="!bg-white !text-black !border-none">
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Удалить проект?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        Вы уверены, что хотите удалить проект «{project.title}»? Это
                                                        действие нельзя отменить.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel
                                                        className="!border !border-border text-black hover:!bg-gray-200">
                                                        Отмена
                                                    </AlertDialogCancel>
                                                    <AlertDialogAction
                                                        onClick={() => handleDeleteProject(project.id)}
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
                    );
                })}
            </div>

            {/* Create/Edit Dialog */}
            <Dialog
                open={isDialogOpen}
                onOpenChange={open => {
                    if (!open) {
                        setSelectedImageFile(null);
                        setFormData(prev => ({...prev, image: ''}));
                    }
                    setIsDialogOpen(open);
                }}
            >
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-black p-4 sm:p-6">
                    <DialogHeader>
                        <DialogTitle>
                            {editingProject ? 'Редактировать проект' : 'Создать проект'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingProject
                                ? 'Внесите изменения в проект'
                                : 'Заполните форму для создания нового проекта'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <Label htmlFor="title">Название проекта *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={e => setFormData(prev => ({...prev, title: e.target.value}))}
                                    placeholder="Введите название проекта"
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <Label htmlFor="description">Описание *</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={e => setFormData(prev => ({...prev, description: e.target.value}))}
                                    placeholder="Описание проекта"
                                    rows={4}
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <Label htmlFor="location">Местоположение</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={e => setFormData(prev => ({...prev, location: e.target.value}))}
                                    placeholder="Адрес или участок работ"
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div>
                                <Label htmlFor="status">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={e =>
                                        setFormData(prev => ({
                                            ...prev,
                                            status: e.target.value as Project['status']
                                        }))
                                    }
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-primary focus:border-primary"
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
                                    onChange={e => setFormData(prev => ({...prev, startDate: e.target.value}))}
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div>
                                <Label htmlFor="endDate">Дата окончания</Label>
                                <Input
                                    id="endDate"
                                    type="date"
                                    value={formData.endDate}
                                    onChange={e => setFormData(prev => ({...prev, endDate: e.target.value}))}
                                    className="mt-1 !bg-gray-100 text-sm py-2"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <Label htmlFor="progress">Прогресс: {formData.progress}%</Label>
                                <input
                                    id="progress"
                                    type="range"
                                    min="0"
                                    max="100"
                                    step="5"
                                    value={formData.progress}
                                    onChange={e => setFormData(prev => ({...prev, progress: parseInt(e.target.value)}))}
                                    className="mt-2 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                />
                            </div>

                            {/* Image Upload */}
                            <div className="sm:col-span-2">
                                <Label>Изображение проекта</Label>
                                <div className="mt-2">
                                    <div
                                        className={`relative border-2 border-dashed rounded-lg p-4 sm:p-6 text-center transition-colors ${
                                            dragActive
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                        onDragEnter={handleDrag}
                                        onDragLeave={handleDrag}
                                        onDragOver={handleDrag}
                                        onDrop={handleDrop}
                                    >
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                            onChange={handleFileSelect}
                                            accept="image/*"
                                        />
                                        <div className="space-y-2">
                                            {formData.image ? (
                                                <div className="flex flex-col items-center space-y-3">
                                                    <Image
                                                        src={formData.image}
                                                        alt="Preview"
                                                        width={400}
                                                        height={300}
                                                        className="w-full max-w-md h-32 object-cover rounded border"
                                                    />
                                                    <div className="flex space-x-2">
                                                        <Button
                                                            type="button"
                                                            onClick={() => fileInputRef.current?.click()}
                                                            variant="outline"
                                                            size="sm"
                                                            className="text-xs py-1 px-2"
                                                        >
                                                            <Upload className="h-3 w-3 mr-1"/>
                                                            Заменить
                                                        </Button>
                                                        <Button
                                                            type="button"
                                                            onClick={handleImageRemove}
                                                            variant="outline"
                                                            size="sm"
                                                            className="text-xs py-1 px-2 text-red-600 border-red-200 hover:bg-red-50"
                                                        >
                                                            <X className="h-3 w-3 mr-1"/>
                                                            Удалить
                                                        </Button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <Paperclip className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400 mx-auto"/>
                                                    <div>
                                                        <p className="text-sm font-medium">
                                                            Перетащите изображение или нажмите
                                                        </p>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            Поддерживаются: JPG, PNG, GIF
                                                        </p>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div
                            className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4 border-t border-border">
                            <Button
                                type="button"
                                onClick={() => setIsDialogOpen(false)}
                                className="w-full sm:w-auto !text-black !bg-white !border !border-border hover:!bg-gray-200 py-2"
                            >
                                <div className={"flex items-center justify-center"}>
                                    <X className="h-4 w-4 mr-2"/>
                                    Отмена
                                </div>
                            </Button>
                            <Button
                                type="button"
                                onClick={handleSaveProject}
                                className="w-full sm:w-auto hover:!bg-primary/90 py-2"
                            >
                                <div className={"flex items-center justify-center"}>
                                    <Save className="h-4 w-4 mr-2"/>
                                    {editingProject ? 'Сохранить' : 'Создать'}
                                </div>
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}