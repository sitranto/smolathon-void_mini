import Separator from "@/ui/Separator";
import {
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

export default function Footer() {
    const footerLinks = {
        services: [
            "Согласование маршрутов",
            "Парковочные разрешения",
            "Видеомониторинг",
            "Дорожные знаки",
            "Техобслуживание"
        ],
        information: [
            "О центре",
            "Нормативные документы",
            "Тарифы и цены",
            "Вакансии",
            "Закупки"
        ],
    };

    return (
        <footer className={"bg-[#101828] text-white"}>
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold">ЦОДД</span>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">
                                    ЦОДД Смоленска
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Управление движением
                                </p>
                            </div>
                        </div>

                        <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                            Центр организации дорожного движения города Смоленска обеспечивает
                            безопасность и эффективность транспортных потоков.
                        </p>

                        <div className="space-y-3 text-sm">
                            <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                                <span className="text-gray-300">г. Смоленск, ул. Ленина, д. 15</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                                <a href="tel:+7(4812)38XXXX" className="text-gray-300 hover:text-white">
                                    +7 (4812) 38-XX-XX
                                </a>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                                <a href="mailto:info@codd-smolensk.ru" className="text-gray-300 hover:text-white">
                                    info@codd-smolensk.ru
                                </a>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Услуги</h4>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Информация</h4>
                        <ul className="space-y-3">
                            {footerLinks.information.map((link, index) => (
                                <li key={index}>
                                    <a href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <Separator />

                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="text-sm text-gray-400 text-center md:text-left">
                        <p>© 2025 Центр организации дорожного движения города Смоленска. Все права защищены.</p>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-end items-center space-x-6 text-xs text-gray-400">
                        <a href="#" className="hover:text-white transition-colors">
                            Политика конфиденциальности
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Условия использования
                        </a>
                        <a href="#" className="hover:text-white transition-colors">
                            Карта сайта
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}