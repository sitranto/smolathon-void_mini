import { Card, CardContent } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import Link from "next/link";
import Image from "next/image";
import {
    Shield,
    Clock,
    TreePine,
    Users,
    BarChart3,
    ArrowRight,
    CheckCircle2,
    Zap,
    Eye,
    Car
} from "lucide-react";

const benefits = [
    {
        icon: Shield,
        title: "Безопасность дорожного движения",
        description: "Снижение количества ДТП на 35% благодаря современной системе мониторинга и управления"
    },
    {
        icon: Clock,
        title: "Экономия времени",
        description: "Оптимизация светофорных циклов сокращает время в пути на 20-25%"
    },
    {
        icon: TreePine,
        title: "Экологическая эффективность",
        description: "Снижение выбросов CO₂ на 18% за счет уменьшения простоев в пробках"
    },
    {
        icon: BarChart3,
        title: "Аналитика и прогнозирование",
        description: "Анализ больших данных для принятия обоснованных решений по развитию инфраструктуры"
    }
];

const achievements = [
    { number: "81", unit: "светофор", description: "под управлением системы" },
    { number: "24/7", unit: "мониторинг", description: "дорожной обстановки" },
    { number: "200+", unit: "камер", description: "видеонаблюдения" },
    { number: "12", unit: "эвакуаторов", description: "оперативного реагирования" }
];

export function CoddBenefitsSection() {
    return (
        <section className="py-16 bg-gradient-to-br from-primary/5 to-white">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div>
                        <Badge className="mb-4">
                            <Zap className="w-3 h-3 mr-1" />
                            Умное управление движением
                        </Badge>

                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Как ЦОДД делает наш город лучше и безопаснее
                        </h2>

                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Центр организации дорожного движения Смоленска — это современная система
                            управления транспортными потоками, которая обеспечивает комфорт и безопасность
                            для всех участников дорожного движения.
                        </p>

                        {/* Benefits Grid */}
                        <div className="grid gap-4 mb-8">
                            {benefits.map((benefit, index) => (
                                <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-sm border border-gray-100">
                                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                                        <benefit.icon className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">{benefit.title}</h4>
                                        <p className="text-sm text-gray-600">{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="text-center mt-12">
                            <Link href="/projects" className="w-full flex justify-center p-2 bg-primary hover:bg-primary rounded-md">
                                Узнать больше о наших проектах
                            </Link>
                        </div>

                    </div>

                    {/* Right Content */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <Card className="overflow-hidden shadow-xl">
                            <div className="relative h-80">
                                <Image
                                    src="/main/monitoring.jpg"
                                    alt="Умная система управления дорожным движением"
                                    width={400}
                                    height={500}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <div className="flex items-center space-x-2 text-white text-sm mb-2">
                                        <Eye className="w-4 h-4" />
                                        <span>Центр мониторинга ЦОДД</span>
                                    </div>
                                    <h3 className="text-white font-semibold">
                                        Современные технологии для умного города
                                    </h3>
                                </div>
                            </div>
                        </Card>



                        {/* Key Features */}
                        <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
                            <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                                <CheckCircle2 className="w-5 h-5 text-primary mr-2" />
                                Ключевые достижения 2025 года
                            </h4>
                            <div className="space-y-3">
                                {[
                                    "Запуск адаптивной системы управления светофорами",
                                    "Внедрение системы видеоаналитики нарушений ПДД",
                                    "Модернизация диспетчерского центра управления",
                                ].map((achievement, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                                        <span className="text-sm text-gray-700">{achievement}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}