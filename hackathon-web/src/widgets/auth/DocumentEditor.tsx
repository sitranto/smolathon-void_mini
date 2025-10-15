import React, {useState} from 'react';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/ui/Card';
import {Button} from '@/ui/Button';
import {Textarea} from '@/ui/TextArea';
import {Label} from '@/ui/Label';
import {Badge} from '@/ui/Badge';
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/ui/Table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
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
    Upload,
    FileText,
    Paperclip,
    Trash2,
    Download,
    Plus,
    Calendar,
    File,
    X
} from 'lucide-react';
import {toast} from 'sonner';

interface Document {
    id: number;
    name: string;
    description: string;
    size: string;
    uploadDate: string;
    type: string;
    category: string;
}

function DocumentsEditor() {
    const [documents, setDocuments] = useState<Document[]>([
        {
            id: 1,
            name: 'Положение о ЦОДД.pdf',
            description: 'Основное положение о деятельности Центра организации дорожного движения',
            size: '2.4 МБ',
            uploadDate: '15.12.2024',
            type: 'pdf',
            category: 'Нормативные'
        },
        {
            id: 2,
            name: 'Регламент работы.docx',
            description: 'Внутренний регламент работы сотрудников ЦОДД',
            size: '1.8 МБ',
            uploadDate: '10.12.2024',
            type: 'docx',
            category: 'Внутренние'
        },
        {
            id: 3,
            name: 'Статистика 2024.xlsx',
            description: 'Годовая статистика работы ЦОДД за 2024 год',
            size: '5.2 МБ',
            uploadDate: '05.12.2024',
            type: 'xlsx',
            category: 'Отчеты'
        }
    ]);

    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
    const [newDocument, setNewDocument] = useState({
        name: '',
        description: '',
        category: 'Нормативные'
    });
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    const categories = ['Нормативные', 'Внутренние', 'Отчеты', 'Инструкции', 'Справочные'];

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
            setSelectedFile(file);
            setNewDocument(prev => ({
                ...prev,
                name: file.name
            }));
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            const file = files[0];
            setSelectedFile(file);
            setNewDocument(prev => ({
                ...prev,
                name: file.name
            }));
        }
    };

    const formatFileSize = (size: number): string => {
        if (size < 1024) return `${size} Б`;
        if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} КБ`;
        return `${(size / (1024 * 1024)).toFixed(1)} МБ`;
    };

    const getFileType = (filename: string): string => {
        const extension = filename.split('.').pop()?.toLowerCase();
        return extension || 'unknown';
    };

    const handleAddDocument = () => {
        if (!selectedFile || !newDocument.description.trim()) {
            toast.error('Пожалуйста, выберите файл и добавьте описание');
            return;
        }

        const newDoc: Document = {
            id: Date.now(),
            name: selectedFile.name,
            description: newDocument.description,
            size: formatFileSize(selectedFile.size),
            uploadDate: new Date().toLocaleDateString('ru-RU'),
            type: getFileType(selectedFile.name),
            category: newDocument.category
        };

        setDocuments(prev => [newDoc, ...prev]);
        setIsAddDialogOpen(false);
        setNewDocument({name: '', description: '', category: 'Нормативные'});
        setSelectedFile(null);
        toast.success('Документ успешно добавлен');
    };

    const handleDeleteDocument = (id: number) => {
        setDocuments(prev => prev.filter(doc => doc.id !== id));
        toast.success('Документ удален');
    };

    const getFileIcon = (type: string) => {
        switch (type.toLowerCase()) {
            case 'pdf':
                return <File className="h-4 w-4 text-red-500"/>;
            case 'doc':
            case 'docx':
                return <File className="h-4 w-4 text-blue-500"/>;
            case 'xls':
            case 'xlsx':
                return <File className="h-4 w-4 text-green-500"/>;
            default:
                return <FileText className="h-4 w-4 text-gray-500"/>;
        }
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'Нормативные':
                return 'bg-blue-100 text-blue-800';
            case 'Внутренние':
                return 'bg-green-100 text-green-800';
            case 'Отчеты':
                return 'bg-purple-100 text-purple-800';
            case 'Инструкции':
                return 'bg-orange-100 text-orange-800';
            case 'Справочные':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Управление документами</h2>
                    <p className="text-gray-600">Загрузка и управление документами для публичного доступа</p>
                </div>
                <Dialog
                    open={isAddDialogOpen}
                    onOpenChange={(open) => {
                        if (!open) {
                            setNewDocument({ name: '', description: '', category: 'Нормативные' });
                            setSelectedFile(null);
                        }
                        setIsAddDialogOpen(open);
                    }}
                >
                    <DialogTrigger asChild>
                        <Button type={"button"}>
                            <div className={"flex items-center py-1.5 px-2.5"}>
                                <Plus className="h-4 w-4 mr-2"/>
                                Добавить документ
                            </div>
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md !bg-white !text-black !border-border">
                        <DialogHeader>
                            <DialogTitle>Добавить новый документ</DialogTitle>
                            <DialogDescription>
                                Загрузите файл и добавьте описание для публикации на сайте.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4">
                            {/* File Upload Area */}
                            <div className="space-y-2">
                                <Label>Файл документа</Label>
                                <div
                                    className={`relative border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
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
                                        type="file"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={handleFileSelect}
                                        accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
                                    />
                                    <div className="space-y-2">
                                        {selectedFile ? (
                                            <div className="flex items-center justify-center space-x-2">
                                                {getFileIcon(getFileType(selectedFile.name))}
                                                <span className="text-sm font-medium">{selectedFile.name}</span>
                                                <span className="text-xs text-gray-500">
                          ({formatFileSize(selectedFile.size)})
                        </span>
                                                <Button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedFile(null);
                                                        setNewDocument(prev => ({...prev, name: ''}));
                                                    }}
                                                >
                                                    <X className="h-3 w-3"/>
                                                </Button>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="flex justify-center">
                                                    <Paperclip className="h-8 w-8 text-gray-400"/>
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium">Перетащите файл сюда или нажмите
                                                        для выбора</p>
                                                    <p className="text-xs text-gray-500">
                                                        Поддерживаются форматы: PDF, DOC, DOCX, XLS, XLSX, TXT
                                                    </p>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Category Selection */}
                            <div className="space-y-2">
                                <Label>Категория</Label>
                                <select
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                                    value={newDocument.category}
                                    onChange={(e) => setNewDocument(prev => ({...prev, category: e.target.value}))}
                                >
                                    {categories.map((category) => (
                                        <option key={category} value={category}>
                                            {category}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <Label htmlFor="description">Описание документа</Label>
                                <Textarea
                                    id="description"
                                    placeholder="Краткое описание содержания документа..."
                                    value={newDocument.description}
                                    onChange={(e) => setNewDocument(prev => ({...prev, description: e.target.value}))}
                                    rows={3}
                                    className={"!bg-gray-100"}
                                />
                            </div>
                        </div>

                        <DialogFooter>
                            <Button type={"button"} onClick={() => setIsAddDialogOpen(false)}
                                    className="!text-black !bg-white !border !border-border hover:!bg-gray-200 py-1.5 px-2.5"
                            >
                                Отмена
                            </Button>
                            <Button type={"button"} onClick={handleAddDocument}
                            className="hover:!bg-primary/90 py-1.5 px-2.5"
                            >
                                <div className={"flex items-center"}>
                                <Upload className="h-4 w-4 mr-2"/>
                                Добавить документ
                                </div>
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center">
                            <FileText className="h-8 w-8 text-blue-500"/>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-600">Всего документов</p>
                                <p className="text-2xl font-bold text-gray-900">{documents.length}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {categories.slice(0, 3).map((category) => {
                    const count = documents.filter(doc => doc.category === category).length;
                    return (
                        <Card key={category}>
                            <CardContent className="p-6">
                                <div className="flex items-center">
                                    <div
                                        className={`h-8 w-8 rounded-lg flex items-center justify-center ${getCategoryColor(category)}`}>
                                        <File className="h-4 w-4"/>
                                    </div>
                                    <div className="ml-4">
                                        <p className="text-sm font-medium text-gray-600">{category}</p>
                                        <p className="text-2xl font-bold text-gray-900">{count}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Documents Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Список документов</CardTitle>
                    <CardDescription>
                        Управление загруженными документами
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border border-border">
                        <Table>
                            <TableHeader>
                                <TableRow className={"border border-border"}>
                                    <TableHead className={"!text-black !font-bold"}>Документ</TableHead>
                                    <TableHead className={"!text-black !font-bold"}>Описание</TableHead>
                                    <TableHead className={"!text-black !font-bold"}>Категория</TableHead>
                                    <TableHead className={"!text-black !font-bold"}>Размер</TableHead>
                                    <TableHead className={"!text-black !font-bold"}>Дата загрузки</TableHead>
                                    <TableHead className="w-[100px] !text-black !font-bold">Действия</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {documents.map((document) => (
                                    <TableRow key={document.id}
                                              className={"border border-border py-2"}
                                    >
                                        <TableCell>
                                            <div className="flex items-center space-x-2">
                                                {getFileIcon(document.type)}
                                                <span className="font-medium">{document.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="max-w-xs">
                                            <p className="text-sm text-gray-600 truncate" title={document.description}>
                                                {document.description}
                                            </p>
                                        </TableCell>
                                        <TableCell>
                                            <Badge className={getCategoryColor(document.category)}>
                                                {document.category}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm text-gray-500">
                                            {document.size}
                                        </TableCell>
                                        <TableCell className="text-sm text-gray-500">
                                            <div className="flex items-center space-x-1">
                                                <Calendar className="h-3 w-3"/>
                                                <span>{document.uploadDate}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="flex justify-center">
                                            <div className="flex items-center space-x-1">
                                                <Button type={"button"}
                                                        className={"!text-black !bg-white hover:!bg-gray-200 py-1.5 px-2"}
                                                >
                                                    <Download className="h-4 w-4"/>
                                                </Button>
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <Button type={"button"}
                                                                className="!bg-white hover:!bg-gray-200 py-1.5 px-2"
                                                        >
                                                            <Trash2 className="h-4 w-4 text-red-500"/>
                                                        </Button>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent className="!bg-white !text-black !border-none">
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>Удалить документ?</AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Вы уверены, что хотите удалить документ `{document.name}`?
                                                                Это действие нельзя отменить.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel
                                                                className={"!border !border-border text-black hover:!bg-gray-200"}
                                                            >Отмена</AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleDeleteDocument(document.id)}
                                                                className="bg-red-600 hover:bg-red-700"
                                                            >
                                                                Удалить
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export { DocumentsEditor };