import { Card } from "@/ui/Card";
import { Activity, Clock, MapPin, Users } from "lucide-react";

export default function Section() {
    return (
        <div className="relative -mt-20 pb-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Card className="p-6 text-center bg-white shadow-lg !border-gray-300">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Activity className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">450+</h3>
                        <p className="text-gray-600">Светофорных объектов</p>
                    </Card>

                    <Card className="p-6 text-center bg-white shadow-lg !border-gray-300">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <MapPin className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">120</h3>
                        <p className="text-gray-600">Парковочных зон</p>
                    </Card>

                    <Card className="p-6 text-center bg-white shadow-lg !border-gray-300">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Clock className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">24/7</h3>
                        <p className="text-gray-600">Мониторинг трафика</p>
                    </Card>

                    <Card className="p-6 text-center bg-white shadow-lg !border-gray-300">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Users className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">50+</h3>
                        <p className="text-gray-600">Специалистов</p>
                    </Card>
                </div>
            </div>
        </div>
    );
}