import { useState } from 'react';
import Button from '@/ui/Button';
import { Input } from '@/ui/Input';
import { Textarea } from '@/ui/TextArea';
import { Card, CardContent } from '@/ui/Card';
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
    DollarSign,
    Clock,
    Briefcase,
} from 'lucide-react';
import { toast } from 'sonner';

interface Vacancy {
    id: number;
    title: string;
    department: string;
    description: string;
    requirements: string;
    responsibilities: string;
    salary: string;
    workType: 'full-time' | 'part-time' | 'contract';
    experience: string;
    education: string;
    location: string;
    deadline: string;
    status: 'active' | 'paused' | 'closed';
    postedDate: string;
}

export function VacanciesEditor() {
    const [vacancies, setVacancies] = useState<Vacancy[]>([
        {
            id: 1,
            title: "Инженер по организации дорожного движения",
            department: "Отдел проектирования",
            description: "Разработка схем организации дорожного движения, анализ транспортных потоков",
            requirements: "• Высшее техническое образование\n• Опыт работы от 3 лет\n• Знание ПДД и ГОСТ\n• Умение работать с AutoCAD",
            responsibilities: "• Проектирование схем ОДД\n• Анализ дорожной ситуации\n• Подготовка технической документации\n• Взаимодействие с подрядчиками",
            salary: "от 45 000 руб.",
            workType: "full-time",
            experience: "от 3 лет",
            education: "Высшее",
            location: "г. Смоленск, ул. Ленина, 15",
            deadline: "2025-01-31",
            status: "active",
            postedDate: "2024-12-15"
        },
        {
            id: 2,
            title: "Оператор центра управления дорожным движением",
            department: "Центр управления",
            description: "Мониторинг дорожной ситуации, управление светофорными объектами",
            requirements: "• Среднее специальное образование\n• Внимательность и стрессоустойчивость\n• Опыт работы желателен\n• Готовность к сменному графику",
            responsibilities: "• Мониторинг дорожной обстановки\n• Управление светофорами\n• Ведение документации\n• Взаимодействие со службами",
            salary: "от 35 000 руб.",
            workType: "full-time",
            experience: "не требуется",
            education: "Среднее специальное",
            location: "г. Смоленск, ул. Ленина, 15",
            deadline: "2025-02-15",
            status: "active",
            postedDate: "2024-12-10"
        },
        {
            id: 3,
            title: "Специалист по техническому обслуживанию",
            department: "Служба эксплуатации",
            description: "Обслуживание и ремонт технических средств организации дорожного движения",
            requirements: "• Техническое образование\n• Опыт работы с электротехникой\n• Наличие водительских прав\n• Готовность к работе на улице",
            responsibilities: "• Обслуживание светофоров\n• Ремонт оборудования\n• Плановые осмотры\n• Устранение неисправностей",
            salary: "от 40 000 руб.",
            workType: "full-time",
            experience: "от 1 года",
            education: "Среднее специальное",
            location: "г. Смоленск",
            deadline: "2025-01-20",
            status: "paused",
            postedDate: "2024-11-25"
        }
    ]);

    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        department: '',
        description: '',
        requirements: '',
        responsibilities: '',
        salary: '',
        workType: 'full-time' as Vacancy['workType'],
        experience: '',
        education: '',
        location: '',
        deadline: '',
        status: 'active' as Vacancy['status']
    });

    const statusConfig = {
        active: { label: 'Активная', color: 'bg-green-500' },
        paused: { label: 'Приостановлена', color: 'bg-yellow-500' },
        closed: { label: 'Закрыта', color: 'bg-gray-500' }
    };

    const workTypeConfig = {
        'full-time': 'Полная занятость',
        'part-time': 'Частичная занятость',
        'contract': 'Контракт'
    };

    const handleCreateVacancy = () => {
        setFormData({
            title: '',
            department: '',
            description: '',
            requirements: '',
            responsibilities: '',
            salary: '',
            workType: 'full-time',
            experience: '',
            education: '',
            location: 'г. Смоленск',
            deadline: '',
            status: 'active'
        });
        setEditingVacancy(null);
        setIsDialogOpen(true);
    };

    const handleEditVacancy = (vacancy: Vacancy) => {
        setFormData({
            title: vacancy.title,
            department: vacancy.department,
            description: vacancy.description,
            requirements: vacancy.requirements,
            responsibilities: vacancy.responsibilities,
            salary: vacancy.salary,
            workType: vacancy.workType,
            experience: vacancy.experience,
            education: vacancy.education,
            location: vacancy.location,
            deadline: vacancy.deadline,
            status: vacancy.status
        });
        setEditingVacancy(vacancy);
        setIsDialogOpen(true);
    };

    const handleSaveVacancy = () => {
        if (!formData.title.trim() || !formData.description.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        if (editingVacancy) {
            // Update existing vacancy
            setVacancies(prev => prev.map(item =>
                item.id === editingVacancy.id
                    ? { ...item, ...formData }
                    : item
            ));
            toast.success('Вакансия обновлена');
        } else {
            // Create new vacancy
            const newVacancy: Vacancy = {
                id: Math.max(...vacancies.map(v => v.id)) + 1,
                ...formData,
                postedDate: new Date().toISOString().split('T')[0]
            };
            setVacancies(prev => [newVacancy, ...prev]);
            toast.success('Вакансия создана');
        }

        setIsDialogOpen(false);
        setEditingVacancy(null);
    };

    const handleDeleteVacancy = (id: number) => {
        setVacancies(prev => prev.filter(item => item.id !== id));
        toast.success('Вакансия удалена');
    };

    const handleToggleStatus = (id: number, newStatus: Vacancy['status']) => {
        setVacancies(prev => prev.map(item =>
            item.id === id
                ? { ...item, status: newStatus }
                : item
        ));
        toast.success('Статус вакансии изменен');
    };

    const getStatusBadge = (status: Vacancy['status']) => {
        const config = statusConfig[status];
        return (
            <Badge
                variant="secondary"
                className={`${config.color} text-white border-none`}
            >
                {config.label}
            </Badge>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Управление вакансиями</h2>
                    <p className="text-gray-600">Создавайте и редактируйте вакансии ЦОДД</p>
                </div>
                <Button type={"button"} onClick={handleCreateVacancy}>
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить вакансию
                </Button>
            </div>

            {/* Vacancies List */}
            <div className="grid gap-6">
                {vacancies.map((vacancy) => (
                    <Card key={vacancy.id}>
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-2">
                                        <h3 className="text-lg font-semibold text-gray-900">{vacancy.title}</h3>
                                        {getStatusBadge(vacancy.status)}
                                        <Badge variant="outline">
                                            {workTypeConfig[vacancy.workType]}
                                        </Badge>
                                    </div>
                                    <p className="text-gray-600 mb-3">{vacancy.description}</p>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600">
                                        <div className="flex items-center space-x-2">
                                            <Briefcase className="h-4 w-4" />
                                            <span>{vacancy.department}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <DollarSign className="h-4 w-4" />
                                            <span>{vacancy.salary}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Clock className="h-4 w-4" />
                                            <span>{vacancy.experience}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4" />
                                            <span>до {new Date(vacancy.deadline).toLocaleDateString('ru-RU')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 ml-4">
                                    <select
                                        value={vacancy.status}
                                        onChange={(e) => handleToggleStatus(vacancy.id, e.target.value as Vacancy['status'])}
                                        className="px-2 py-1 text-sm border border-gray-300 rounded-md"
                                    >
                                        <option value="active">Активная</option>
                                        <option value="paused">Приостановлена</option>
                                        <option value="closed">Закрыта</option>
                                    </select>
                                    <Button
                                        type={"button"}
                                        onClick={() => handleEditVacancy(vacancy)}
                                    >
                                        <Edit3 className="h-4 w-4 mr-1" />
                                        Редактировать
                                    </Button>
                                    <Button
                                        type={"button"}
                                        onClick={() => handleDeleteVacancy(vacancy.id)}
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
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>
                            {editingVacancy ? 'Редактировать вакансию' : 'Создать вакансию'}
                        </DialogTitle>
                        <DialogDescription>
                            {editingVacancy ? 'Внесите изменения в вакансию' : 'Заполните форму для создания новой вакансии'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <Label htmlFor="title">Название должности *</Label>
                                <Input
                                    id="title"
                                    value={formData.title}
                                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                                    placeholder="Введите название вакансии"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="department">Отдел</Label>
                                <Input
                                    id="department"
                                    value={formData.department}
                                    onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
                                    placeholder="Название отдела"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="salary">Зарплата</Label>
                                <Input
                                    id="salary"
                                    value={formData.salary}
                                    onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
                                    placeholder="например, от 45 000 руб."
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="description">Описание *</Label>
                                <Textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    placeholder="Краткое описание вакансии"
                                    rows={3}
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="requirements">Требования</Label>
                                <Textarea
                                    id="requirements"
                                    value={formData.requirements}
                                    onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                                    placeholder="Требования к кандидату (каждое с новой строки, начиная с •)"
                                    rows={5}
                                    className="mt-1"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <Label htmlFor="responsibilities">Обязанности</Label>
                                <Textarea
                                    id="responsibilities"
                                    value={formData.responsibilities}
                                    onChange={(e) => setFormData(prev => ({ ...prev, responsibilities: e.target.value }))}
                                    placeholder="Основные обязанности (каждое с новой строки, начиная с •)"
                                    rows={5}
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="workType">Тип занятости</Label>
                                <select
                                    id="workType"
                                    value={formData.workType}
                                    onChange={(e) => setFormData(prev => ({ ...prev, workType: e.target.value as Vacancy['workType'] }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                >
                                    <option value="full-time">Полная занятость</option>
                                    <option value="part-time">Частичная занятость</option>
                                    <option value="contract">Контракт</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="experience">Опыт работы</Label>
                                <Input
                                    id="experience"
                                    value={formData.experience}
                                    onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                                    placeholder="например, от 3 лет"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="education">Образование</Label>
                                <Input
                                    id="education"
                                    value={formData.education}
                                    onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
                                    placeholder="например, Высшее техническое"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="location">Место работы</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                                    placeholder="Адрес места работы"
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="deadline">Дедлайн подачи заявок</Label>
                                <Input
                                    id="deadline"
                                    type="date"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                                    className="mt-1"
                                />
                            </div>

                            <div>
                                <Label htmlFor="status">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value as Vacancy['status'] }))}
                                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                                >
                                    <option value="active">Активная</option>
                                    <option value="paused">Приостановлена</option>
                                    <option value="closed">Закрыта</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                            <Button type={"button"} onClick={() => setIsDialogOpen(false)}>
                                <X className="h-4 w-4 mr-2" />
                                Отмена
                            </Button>
                            <Button type={"button"} onClick={handleSaveVacancy}>
                                <Save className="h-4 w-4 mr-2" />
                                {editingVacancy ? 'Сохранить изменения' : 'Создать вакансию'}
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}