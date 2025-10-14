import {useState} from 'react';
import Button from '@/ui/Button';
import {Input} from '@/ui/Input';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Badge} from '@/ui/Badge';
import {Label} from '@/ui/Label';
import {Textarea} from '@/ui/TextArea';
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from '@/components/Dialog';
import {
    Navigation,
    Plus,
    Edit3,
    Trash2,
    Save,
    X,
    Calendar,
    Wrench,
    AlertTriangle,
    CheckCircle,
    Search,
    Filter,
    Download
} from 'lucide-react';
import {toast} from 'sonner';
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

interface TrafficLight {
    id: number;
    location: string;
    intersection: string;
    type: 'pedestrian' | 'vehicle' | 'combined';
    status: 'active' | 'maintenance' | 'broken' | 'planned';
    installDate: string;
    lastMaintenance: string;
    nextMaintenance: string;
    manufacturer: string;
    model: string;
    controllerSerial: string;
    coordinates: { lat: number; lng: number };
    notes: string;
}

export default function TrafficRegistry() {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<TrafficLight | null>(null);
    const [itemType, setItemType] = useState<'traffic-light' | 'camera'>('traffic-light');

    const [trafficLights, setTrafficLights] = useState<TrafficLight[]>([
        {
            id: 1,
            location: 'ул. Ленина - ул. Пржевальского',
            intersection: 'Перекресток основной',
            type: 'combined',
            status: 'active',
            installDate: '2022-05-15',
            lastMaintenance: '2024-11-20',
            nextMaintenance: '2025-02-20',
            manufacturer: 'Элтех',
            model: 'СС-300М',
            controllerSerial: 'EL2024-001',
            coordinates: {lat: 54.7818, lng: 32.0401},
            notes: 'Основной перекресток в центре города'
        },
        {
            id: 2,
            location: 'ул. Гагарина - пр. Гагарина',
            intersection: 'Транспортная развязка',
            type: 'vehicle',
            status: 'maintenance',
            installDate: '2021-08-10',
            lastMaintenance: '2024-12-15',
            nextMaintenance: '2025-03-15',
            manufacturer: 'Дорсигнал',
            model: 'ДС-500',
            controllerSerial: 'DS2021-045',
            coordinates: {lat: 54.7956, lng: 32.0505},
            notes: 'Плановое техническое обслуживание'
        },
        {
            id: 3,
            location: 'ул. Октябрьской Революции - ул. Маршала Жукова',
            intersection: 'Пешеходный переход',
            type: 'pedestrian',
            status: 'broken',
            installDate: '2020-03-20',
            lastMaintenance: '2024-09-10',
            nextMaintenance: '2024-12-10',
            manufacturer: 'Элтех',
            model: 'ПС-100',
            controllerSerial: 'EL2020-078',
            coordinates: {lat: 54.7654, lng: 32.0298},
            notes: 'Требуется замена контроллера'
        }
    ]);

    const [formData, setFormData] = useState({
        location: '',
        intersection: '',
        type: 'combined',
        status: 'active',
        installDate: '',
        lastMaintenance: '',
        nextMaintenance: '',
        manufacturer: '',
        model: '',
        controllerSerial: '',
        resolution: '',
        streamUrl: '',
        lat: '',
        lng: '',
        notes: ''
    });

    const statusConfig = {
        active: {label: 'Активно', color: 'bg-green-500', icon: CheckCircle},
        maintenance: {label: 'Обслуживание', color: 'bg-yellow-500', icon: Wrench},
        broken: {label: 'Неисправно', color: 'bg-red-500', icon: AlertTriangle},
        offline: {label: 'Не в сети', color: 'bg-gray-500', icon: X},
        planned: {label: 'Планируется', color: 'bg-blue-500', icon: Calendar}
    };

    /*const typeLabels = {
            t1: 'Транспортный Т.1',
            t2: 'Транспортный T.2',
            t3: 'Транспортный Т.3',
            t4: 'Транспортный Т.7',
            p1: 'Пешеходный П.1',
            p2: 'Пешеходный П.2',
    };*/

    const typeLabels: Record<TrafficLight['type'], string> = {
        vehicle: 'Транспортный',
        pedestrian: 'Пешеходный',
        combined: 'Комбинированный',
    };

    const handleCreate = (type: 'traffic-light' | 'camera') => {
        setFormData({
            location: '',
            intersection: '',
            type: type === 'traffic-light' ? 'combined' : 'surveillance',
            status: 'active',
            installDate: '',
            lastMaintenance: '',
            nextMaintenance: '',
            manufacturer: '',
            model: '',
            controllerSerial: '',
            resolution: '',
            streamUrl: '',
            lat: '',
            lng: '',
            notes: ''
        });
        setItemType(type);
        setEditingItem(null);
        setIsDialogOpen(true);
    };

    const handleEdit = (item: TrafficLight, type: 'traffic-light' | 'camera') => {
        if (type === 'traffic-light') {
            const light = item as TrafficLight;
            setFormData({
                location: light.location,
                intersection: light.intersection || '',
                type: light.type,
                status: light.status,
                installDate: light.installDate,
                lastMaintenance: light.lastMaintenance,
                nextMaintenance: light.nextMaintenance,
                manufacturer: light.manufacturer,
                model: light.model,
                controllerSerial: light.controllerSerial || '',
                resolution: '',
                streamUrl: '',
                lat: light.coordinates.lat.toString(),
                lng: light.coordinates.lng.toString(),
                notes: light.notes
            });
        }
        setItemType(type);
        setEditingItem(item);
        setIsDialogOpen(true);
    };

    const handleSave = () => {
        if (!formData.location.trim() || !formData.manufacturer.trim()) {
            toast.error('Заполните все обязательные поля');
            return;
        }

        if (itemType === 'traffic-light') {
            const lightData: Omit<TrafficLight, 'id'> = {
                location: formData.location,
                intersection: formData.intersection,
                type: formData.type as TrafficLight['type'],
                status: formData.status as TrafficLight['status'],
                installDate: formData.installDate,
                lastMaintenance: formData.lastMaintenance,
                nextMaintenance: formData.nextMaintenance,
                manufacturer: formData.manufacturer,
                model: formData.model,
                controllerSerial: formData.controllerSerial,
                coordinates: {
                    lat: parseFloat(formData.lat) || 54.7818,
                    lng: parseFloat(formData.lng) || 32.0401
                },
                notes: formData.notes
            };

            if (editingItem) {
                setTrafficLights(prev => prev.map(item =>
                    item.id === editingItem.id ? {...lightData, id: editingItem.id} : item
                ));
                toast.success('Светофор обновлен');
            } else {
                const newLight: TrafficLight = {
                    ...lightData,
                    id: Math.max(...trafficLights.map(t => t.id)) + 1
                };
                setTrafficLights(prev => [newLight, ...prev]);
                toast.success('Светофор добавлен');
            }
        }

        setIsDialogOpen(false);
        setEditingItem(null);
    };

    const handleDelete = (id: number, type: 'traffic-light' | 'camera') => {
        if (type === 'traffic-light') {
            setTrafficLights(prev => prev.filter(item => item.id !== id));
            toast.success('Светофор удален');
        }
    };

    const getStatusBadge = (status: string) => {
        const config = statusConfig[status as keyof typeof statusConfig];
        if (!config) return null;

        const Icon = config.icon;
        return (
            <Badge className={`${config.color} text-white border-none text-xs px-2 py-0.5`}>
                <Icon className="h-3 w-3 mr-1"/>
                {config.label}
            </Badge>
        );
    };

    const filterItems = (items: TrafficLight[], searchTerm: string, statusFilter: string) => {
        return items.filter(item => {
            const matchesSearch = item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.model.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Реестры оборудования</h2>
                <p className="text-sm text-gray-600">Управление светофорными объектами</p>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="p-3 sm:p-4">
                    <div className="flex flex-col gap-3">
                        <div className="relative">
                            <Search
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400"/>
                            <Input
                                placeholder="Поиск по местоположению..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 text-sm py-2"
                            />
                        </div>
                        <div className="flex items-center space-x-2">
                            <Filter className="h-4 w-4 text-gray-400 flex-shrink-0"/>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md"
                            >
                                <option value="all">Все статусы</option>
                                <option value="active">Активно</option>
                                <option value="maintenance">Обслуживание</option>
                            </select>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="text-base sm:text-lg font-semibold !text-black">
                    Светофоры ({filterItems(trafficLights, searchTerm, statusFilter).length})
                </h3>
                <div className="flex flex-wrap gap-2">
                    <Button
                        type="button"
                        onClick={() => handleCreate('traffic-light')}
                        className="py-1.5 px-2.5 text-xs sm:text-sm"
                    >
                        <div className={"flex items-center justify-center space-x-2"}>
                            <Plus className="h-3 w-3 mr-1 sm:h-4 sm:w-4"/>
                            Светофор
                        </div>
                    </Button>
                    <Button
                        type="button"
                        className="py-1.5 px-2.5 text-xs sm:text-sm"
                    >
                        <div className={"flex items-center justify-center space-x-2"}>
                            <Download className="h-3 w-3 mr-1 sm:h-4 sm:w-4"/>
                            Экспорт
                        </div>
                    </Button>
                </div>
            </div>

            <div className="space-y-3">
                {filterItems(trafficLights, searchTerm, statusFilter).map((light) => (
                    <Card key={light.id}>
                        <CardContent className="p-3 sm:p-4">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <Navigation className="h-4 w-4 text-gray-600 flex-shrink-0"/>
                                        <h4 className="font-medium text-sm sm:text-base text-gray-900 break-words">
                                            {light.location}
                                        </h4>
                                    </div>

                                    <div className="flex flex-wrap gap-1 mb-2">
                                        {getStatusBadge(light.status)}
                                        <Badge variant="outline" className="text-xs">
                                            {typeLabels[light.type]}
                                        </Badge>
                                    </div>

                                    {light.intersection && (
                                        <p className="text-gray-600 mb-2 text-xs sm:text-sm">{light.intersection}</p>
                                    )}

                                    <div className="space-y-1 text-xs">
                                        <div>
                                            <span className="text-gray-500">Производитель:</span>{' '}
                                            <span className="font-medium">{light.manufacturer} {light.model}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Установлен:</span>{' '}
                                            <span className="font-medium">
                                                {new Date(light.installDate).toLocaleDateString('ru-RU')}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Последнее ТО:</span>{' '}
                                            <span className="font-medium">
                                                {new Date(light.lastMaintenance).toLocaleDateString('ru-RU')}
                                            </span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500">Следующее ТО:</span>{' '}
                                            <span className="font-medium">
                                                {new Date(light.nextMaintenance).toLocaleDateString('ru-RU')}
                                            </span>
                                        </div>
                                    </div>

                                    {light.notes && (
                                        <p className="text-gray-600 mt-2 text-xs">{light.notes}</p>
                                    )}
                                </div>

                                <div className="flex flex-wrap gap-1">
                                    <Button
                                        type="button"
                                        onClick={() => handleEdit(light, 'traffic-light')}
                                        className="!bg-white !border !border-border !text-black hover:!bg-gray-200 py-2.5 px-3 text-xs"
                                    >
                                        <Edit3 className="h-3 w-3"/>
                                    </Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button
                                                type="button"
                                                className="py-2 px-3 !bg-white hover:!bg-gray-200 !border !text-red-600 hover:!text-red-700 !border-red-200 hover:!border-red-300"
                                            >
                                                <Trash2 className="h-3 w-3"/>
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent className="!bg-white !text-black !border-none">
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Удалить светофор?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    Вы уверены, что хотите удалить светофор «{light.location}»? Это
                                                    действие нельзя отменить.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel
                                                    className="!border !border-border text-black hover:!bg-gray-200">
                                                    Отмена
                                                </AlertDialogCancel>
                                                <AlertDialogAction
                                                    onClick={() => handleDelete(light.id, 'traffic-light')}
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

            {/* Create/Edit Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 !bg-white !text-black">
                    <DialogHeader>
                        <DialogTitle className="text-base sm:text-lg">
                            {editingItem ? 'Редактировать' : 'Добавить'}{' '}
                            {itemType === 'traffic-light' ? 'светофор' : 'камеру'}
                        </DialogTitle>
                        <DialogDescription className="text-xs sm:text-sm">
                            {editingItem ? 'Внесите изменения' : 'Заполните форму для добавления нового объекта'}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
                            <div className="sm:col-span-2">
                                <Label htmlFor="location" className="text-xs sm:text-sm">Местоположение *</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => setFormData(prev => ({...prev, location: e.target.value}))}
                                    placeholder="Адрес или описание"
                                    className="mt-1 text-sm py-2"
                                />
                            </div>

                            {itemType === 'traffic-light' && (
                                <div className="sm:col-span-2">
                                    <Label htmlFor="intersection" className="text-xs sm:text-sm">Перекресток</Label>
                                    <Input
                                        id="intersection"
                                        value={formData.intersection}
                                        onChange={(e) => setFormData(prev => ({...prev, intersection: e.target.value}))}
                                        placeholder="Описание"
                                        className="mt-1 text-sm py-2"
                                    />
                                </div>
                            )}

                            <div>
                                <Label htmlFor="type" className="text-xs sm:text-sm">Тип</Label>
                                <select
                                    id="type"
                                    value={formData.type}
                                    onChange={(e) => setFormData(prev => ({...prev, type: e.target.value}))}
                                    className="mt-1 w-full px-2 py-2 text-sm border border-gray-300 rounded-md"
                                >
                                    {Object.entries(typeLabels).map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="status" className="text-xs sm:text-sm">Статус</Label>
                                <select
                                    id="status"
                                    value={formData.status}
                                    onChange={(e) => setFormData(prev => ({...prev, status: e.target.value}))}
                                    className="mt-1 w-full px-2 py-2 text-sm border border-gray-300 rounded-md"
                                >
                                    <option value="active">Активно</option>
                                    <option value="maintenance">Обслуживание</option>
                                </select>
                            </div>

                            <div>
                                <Label htmlFor="installDate" className="text-xs sm:text-sm">Дата установки</Label>
                                <Input
                                    id="installDate"
                                    type="date"
                                    value={formData.installDate}
                                    onChange={(e) => setFormData(prev => ({...prev, installDate: e.target.value}))}
                                    className="mt-1 text-sm py-2"
                                />
                            </div>


                        </div>

                        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-2 pt-4 border-t !border-border">
                            <Button
                                type="button"
                                onClick={() => setIsDialogOpen(false)}
                                className="w-full sm:w-auto py-2 px-2.5 text-sm !text-black !border !border-border !bg-white hover:!bg-gray-200"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <X className="h-4 w-4 mr-2"/>
                                    Отмена
                                </div>
                            </Button>
                            <Button
                                type="button"
                                onClick={handleSave}
                                className="w-full sm:w-auto py-2 px-2.5 text-sm hover:bg-primary/90"
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <Save className="h-4 w-4 mr-2"/>
                                    {editingItem ? 'Сохранить' : 'Добавить'}
                                </div>
                            </Button>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
}