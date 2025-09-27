import {ForwardRefExoticComponent, RefAttributes, useState} from 'react';
import Button from '@/ui/Button';
import {Input} from '@/ui/Input';
import {Textarea} from '@/ui/TextArea';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Label} from '@/ui/Label';
import {
    Save,
    RotateCcw,
    Phone,
    Mail,
    MapPin,
    Clock,
    Globe,
    Building, LucideProps
} from 'lucide-react';
import {toast} from 'sonner';

interface ContactInfo {
    id: string;
    label: string;
    value: string;
    type: 'phone' | 'email' | 'address' | 'hours' | 'website' | 'text';
    icon: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
    editable: boolean;
}

export function ContactsEditor() {
    const [contacts, setContacts] = useState<ContactInfo[]>([
        {
            id: 'main-phone',
            label: 'Основной телефон',
            value: '+7 (4812) 38-15-92',
            type: 'phone',
            icon: Phone,
            editable: true
        },
        {
            id: 'main-email',
            label: 'Основная электронная почта',
            value: 'info@codd-smolensk.ru',
            type: 'email',
            icon: Mail,
            editable: true
        },
        /*     {
                 id: 'complaints-email',
                 label: 'Жалобы и предложения',
                 value: 'complaints@codd-smolensk.ru',
                 type: 'email',
                 icon: Mail,
                 editable: true
             },
             {
                 id: 'address',
                 label: 'Адрес',
                 value: '214000, г. Смоленск, ул. Ленина, д. 15',
                 type: 'address',
                 icon: MapPin,
                 editable: true
             },
             {
                 id: 'work-hours',
                 label: 'Часы работы',
                 value: 'Пн-Пт: 8:00-17:00\nСб-Вс: выходной\nОбед: 12:00-13:00',
                 type: 'hours',
                 icon: Clock,
                 editable: true
             },
             {
                 id: 'website',
                 label: 'Официальный сайт',
                 value: 'www.codd-smolensk.ru',
                 type: 'website',
                 icon: Globe,
                 editable: true
             },
             {
                 id: 'emergency-info',
                 label: 'Экстренная информация',
                 value: 'В случае аварийных ситуаций на дорогах звоните по телефону дежурной службы. Мы работаем круглосуточно для обеспечения безопасности дорожного движения.',
                 type: 'text',
                 icon: Building,
                 editable: true
             }*/
    ]);

    const [editingContacts, setEditingContacts] = useState<{ [key: string]: string }>({});
    const [hasChanges, setHasChanges] = useState<{ [key: string]: boolean }>({});

    const handleContactChange = (contactId: string, value: string) => {
        setEditingContacts(prev => ({...prev, [contactId]: value}));
        const originalValue = contacts.find(contact => contact.id === contactId)?.value || '';
        setHasChanges(prev => ({...prev, [contactId]: value !== originalValue}));
    };

    const handleSave = (contactId: string) => {
        const newValue = editingContacts[contactId];
        if (!newValue) return;

        setContacts(prev => prev.map(contact =>
            contact.id === contactId
                ? {...contact, value: newValue}
                : contact
        ));

        setEditingContacts(prev => ({...prev, [contactId]: ''}));
        setHasChanges(prev => ({...prev, [contactId]: false}));

        toast.success('Контактная информация обновлена');
    };

    const handleReset = (contactId: string) => {
        const originalValue = contacts.find(contact => contact.id === contactId)?.value || '';
        setEditingContacts(prev => ({...prev, [contactId]: originalValue}));
        setHasChanges(prev => ({...prev, [contactId]: false}));

        toast.success('Изменения отменены');
    };

    const getCurrentValue = (contactId: string) => {
        return editingContacts[contactId] !== undefined
            ? editingContacts[contactId]
            : contacts.find(contact => contact.id === contactId)?.value || '';
    };

    const startEditing = (contactId: string) => {
        const currentValue = contacts.find(contact => contact.id === contactId)?.value || '';
        setEditingContacts(prev => ({...prev, [contactId]: currentValue}));
    };

    const formatContactValue = (contact: ContactInfo) => {
        switch (contact.type) {
            case 'phone':
                return contact.value;
            case 'email':
                return contact.value;
            case 'address':
                return contact.value;
            case 'website':
                return contact.value;
            case 'hours':
            case 'text':
                return contact.value;
            default:
                return contact.value;
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Управление контактной информацией</h2>
                    <p className="text-gray-600">Редактируйте контактные данные ЦОДД</p>
                </div>
            </div>

            {/* Contacts Grid */}
            <div className="grid gap-6 md:grid-cols-2">
                {contacts.map((contact) => {
                    const Icon = contact.icon;
                    const isEditing = editingContacts[contact.id] !== undefined;
                    const isMultiline = contact.type === 'hours' || contact.type === 'text';

                    return (
                        <Card key={contact.id}>
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Icon className="h-5 w-5 text-primary"/>
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{contact.label}</CardTitle>
                                            <CardDescription>
                                                {contact.type === 'phone' && 'Телефон для связи'}
                                                {contact.type === 'email' && 'Электронная почта'}
                                                {contact.type === 'address' && 'Почтовый адрес'}
                                                {contact.type === 'hours' && 'График работы'}
                                                {contact.type === 'website' && 'Веб-сайт'}
                                                {contact.type === 'text' && 'Дополнительная информация'}
                                            </CardDescription>
                                        </div>
                                    </div>
                                    {hasChanges[contact.id] && (
                                        <div className="flex items-center space-x-2">
                                            <Button type={"button"} onClick={() => handleReset(contact.id)}
                                                    className={"py-1.5 px-2.5 !bg-white !border !border-border !text-black hover:!bg-gray-200"}
                                            >
                                                <div className={"flex items-center"}>
                                                    <RotateCcw className="h-4 w-4 mr-2"/>
                                                    Отменить
                                                </div>
                                            </Button>
                                            <Button type={"button"} onClick={() => handleSave(contact.id)}
                                                    className={"py-1.5 px-2.5 hover:!bg-primary/90"}
                                            >
                                                <div className={"flex items-center"}>
                                                    <Save className="h-4 w-4 mr-2"/>
                                                    Сохранить
                                                </div>
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {isEditing ? (
                                    <div>
                                        <Label htmlFor={`contact-${contact.id}`}>Значение</Label>
                                        {isMultiline ? (
                                            <Textarea
                                                id={`contact-${contact.id}`}
                                                value={getCurrentValue(contact.id)}
                                                onChange={(e) => handleContactChange(contact.id, e.target.value)}
                                                rows={contact.type === 'hours' ? 4 : 6}
                                                className="mt-2"
                                                placeholder={`Введите ${contact.label.toLowerCase()}`}
                                            />
                                        ) : (
                                            <Input
                                                id={`contact-${contact.id}`}
                                                value={getCurrentValue(contact.id)}
                                                onChange={(e) => handleContactChange(contact.id, e.target.value)}
                                                className="mt-2"
                                                placeholder={`Введите ${contact.label.toLowerCase()}`}
                                                type={contact.type === 'email' ? 'email' : 'text'}
                                            />
                                        )}
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <div className="text-sm text-gray-600 mb-1">Текущее значение:</div>
                                            <div className="font-medium text-gray-900 whitespace-pre-line">
                                                {formatContactValue(contact)}
                                            </div>
                                        </div>
                                        <Button
                                            type={"button"}
                                            onClick={() => startEditing(contact.id)}
                                            className="w-full flex align-center justify-center py-1.5 px-2.5
                                            !bg-white !border !border-border !text-black hover:!bg-gray-200"
                                        >
                                            <div className={"flex items-center"}>
                                                <Icon className="h-4 w-4 mr-2"/>
                                                Редактировать
                                            </div>
                                        </Button>
                                    </div>
                                )}

                                {/* Input validation hints */}
                                {isEditing && (
                                    <div className="text-xs text-gray-500 space-y-1">
                                        {contact.type === 'phone' && (
                                            <p>• Формат: +7 (XXX) XXX-XX-XX</p>
                                        )}
                                        {contact.type === 'email' && (
                                            <p>• Формат: example@domain.ru</p>
                                        )}
                                        {contact.type === 'hours' && (
                                            <p>• Каждый день с новой строки<br/>• Формат: День: время</p>
                                        )}
                                        {contact.type === 'website' && (
                                            <p>• Формат: www.example.ru или https://example.ru</p>
                                        )}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Help Section */}
            <Card>
                <CardHeader>
                    <CardTitle>Справка по редактированию контактов</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                            <h4 className="font-medium mb-2">Рекомендации по заполнению:</h4>
                            <ul className="space-y-1 text-gray-600">
                                <li>• Используйте стандартные форматы телефонов и email</li>
                                <li>• Проверяйте актуальность информации</li>
                                <li>• Указывайте график работы четко и понятно</li>
                                <li>• В экстренной информации указывайте важные детали</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-medium mb-2">Безопасность:</h4>
                            <ul className="space-y-1 text-gray-600">
                                <li>• Не указывайте личные номера сотрудников</li>
                                <li>• Проверяйте корректность email адресов</li>
                                <li>• Обновляйте информацию при изменениях</li>
                                <li>• Сохраняйте изменения после редактирования</li>
                            </ul>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}