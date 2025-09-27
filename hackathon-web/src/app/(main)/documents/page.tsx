"use client";

import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/ui/Card";
import {Badge} from "@/ui/Badge";
import {Input} from "@/ui/Input";
import Button from "@/ui/Button";
import {Calendar, Download, FileText, Search} from "lucide-react";
import {useEffect, useState} from "react";
import Image from "next/image";
import {getAllResources, getResourceFile} from "@/api/services/resourceService/service";
import {ResourceModel} from "@/types/main";
import {formatDate} from "@/utils";

export default function Page() {
    const [searchTerm, setSearchTerm] = useState("");
    const [documents, setDocuments] = useState<ResourceModel[]>([]);

    const formatSize = (sizeInBytes?: number) => {
        if (sizeInBytes) {
            return Math.round(sizeInBytes * 0.000001 * 100) / 100;
        }
    }

    const createDownloadUrl = async (fileName: string) => {
        const res = await getResourceFile(fileName);
        return URL.createObjectURL(res);
    }

    useEffect(() => {
        getAllResources().then((res) => {
            setDocuments(res);
        })
    }, []);

    const filteredDocuments = documents.filter(doc => {
        return doc.name!.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doc.description!.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const getFormatColor = (format: string) => {
        switch (format) {
            case "PDF":
                return "bg-red-100 text-red-800";
            case "DOCX":
                return "bg-blue-100 text-blue-800";
            case "XLSX":
                return "bg-green-100 text-green-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <main className="pt-0">
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <Badge className="mb-4">Документы ЦОДД</Badge>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                                Официальные документы и материалы
                            </h1>
                            <p className="text-lg text-gray-600 mb-8">
                                Официальные документы, регламенты, отчеты и другие материалы
                                Центра организации дорожного движения города Смоленска.
                            </p>
                        </div>
                        <div className="relative">
                            <Image
                                src="/documents/mainPicture.png"
                                alt="Документы ЦОДД"
                                width={800}
                                height={600}
                                className="w-full h-96 object-cover rounded-lg shadow-xl"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-8">

                {/* Search and Filters */}
                <Card className="mb-8">
                    <CardContent className="p-6">
                        <div className="flex flex-col lg:flex-row gap-4">
                            <div className="flex-1">
                                <div className="relative">
                                    <Search
                                        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                                    <Input
                                        placeholder="Поиск документов..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="pl-10"
                                    />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Documents Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                    {filteredDocuments.map((doc) => (
                        <Card key={doc.id} className="hover:shadow-lg transition-shadow !flex !flex-col">
                            <div className="flex-1 flex flex-col justify-between p-6">
                                <div>
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1 min-w-0">
                                                <CardTitle className="text-lg line-clamp-2 mb-2">
                                                    {doc.name}
                                                </CardTitle>
                                                <CardDescription className="text-sm line-clamp-3">
                                                    {doc.description}
                                                </CardDescription>
                                            </div>
                                            <FileText className="w-8 h-8 text-gray-400 flex-shrink-0 ml-2"/>
                                        </div>
                                    </CardHeader>

                                    <CardContent className="space-y-3 pt-4">
                                        <div className="flex items-center justify-between text-sm">
                                            {/*<Badge className={getFormatColor(doc.format)}>
                                                {doc.format}
                                            </Badge>*/}
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600">
                                            <Calendar className="w-4 h-4 mr-2"/>
                                            <span>{formatDate(doc.createdDate)}</span>
                                        </div>

                                        <div className="flex items-center text-sm text-gray-600">
                                            <span>Размер: {formatSize(doc.bytesCount)} MB</span>
                                        </div>
                                    </CardContent>
                                </div>

                                <div className="flex gap-2 pt-2">
                                    <Button type="button"
                                            className="flex-1 py-1.5 px-2 !text-black !bg-white !border !borde-border hover:!bg-gray-200"
                                            onClick={() => { createDownloadUrl(doc.name!).then((url) => { window.open(url, "_blank"); }); }}
                                    >
                                        <div className="flex items-center justify-center">
                                            <Download className="w-4 h-4 mr-2"/>
                                            Скачать
                                        </div>
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {filteredDocuments.length === 0 && (
                    <div className="text-center py-12">
                        <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4"/>
                        <h3 className="text-lg mb-2 text-gray-900">Документы не найдены</h3>
                        <p className="text-gray-600">
                            Попробуйте изменить параметры поиска или выбрать другую категорию
                        </p>
                    </div>
                )}
            </div>
        </main>
    );
}