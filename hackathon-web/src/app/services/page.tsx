import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./ui/tabs";
import {
  Car,
  MapPin,
  Camera,
  FileText,
  Wrench,
  Shield,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Phone,
  Mail,
  Calculator,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

const services = [
  {
    items: [
      {
        icon: Car,
        title: "Вызов эвакуатора",
        description:
          "Вы можете вызвать эвакуатор к нужному месту через наш сервис",
        price: "от 1 500 ₽",
        duration: "1-2 часа",
        requirements: [
          "Документы на ТС",
          "Схема маршрута",
          "Заявление",
        ],
        image:
          "https://images.unsplash.com/photo-1598735961233-dbb3b204ba78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWdod2F5JTIwdHJhZmZpYyUyMG1vbml0b3Jpbmd8ZW58MXx8fHwxNzU4NTE5NjYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        icon: MapPin,
        title: "Аренда автовышки",
        description:
          "Вы можете арендовать автовышку в нашем сервисе, в течении нескольких дней",
        price: "от 2 500 ₽",
        duration: "1-3 рабочих дня",
        requirements: ["Документы на ТС", "Адрес", "Заявление"],
        image:
          "https://images.unsplash.com/photo-1758448721161-7b3df5ec04b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJraW5nJTIwbWFuYWdlbWVudCUyMHVyYmFufGVufDF8fHx8MTc1ODYzMjc0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        icon: FileText,
        title:
          "Разработка проектно-сметной документации для  строительства светофорных объектов",
        description:
          "Мы поможем вам разработать документацию на строительство дорожных объектов",
        price: "от 2 000 ₽",
        duration: "5-10 рабочих дней",
        requirements: [
          "Схема участка",
          "Обоснование необходимости",
          "Проект",
        ],
        image:
          "https://images.unsplash.com/photo-1694706196058-c93065eac37a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwY29uc3RydWN0aW9uJTIwY2l0eSUyMHBsYW5uaW5nfGVufDF8fHx8MTc1ODYzMjczOXww&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
  {
    items: [
      {
        icon: Camera,
        title: "Видеомониторинг",
        description:
          "Установка и обслуживание системы видеонаблюдения за дорожным движением",
        price: "по договору",
        duration: "индивидуально",
        requirements: [
          "Техническое задание",
          "Согласование места установки",
        ],
        image:
          "https://images.unsplash.com/photo-1692639458888-0a4314131bec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHRyYWZmaWMlMjBsaWdodHMlMjBpbnRlcnNlY3Rpb258ZW58MXx8fHwxNzU4NjMyNzM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        icon: Wrench,
        title: "Обслуживание светофоров",
        description:
          "Техническое обслуживание и ремонт светофорного оборудования",
        price: "по договору",
        duration: "оперативно",
        requirements: ["Заявка", "Описание неисправности"],
        image:
          "https://images.unsplash.com/photo-1656345154469-e22f29144f4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjaXR5JTIwc2t5bGluZSUyMHRyYW5zcG9ydHxlbnwxfHx8fDE3NTg2MzI3NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
      {
        icon: Shield,
        title: "Безопасность движения",
        description:
          "Анализ безопасности и предотвращение дорожно-транспортных происшествий",
        price: "бесплатно",
        duration: "постоянно",
        requirements: ["Обращение граждан", "Данные о ДТП"],
        image:
          "https://images.unsplash.com/photo-1640269863711-55790c60c7b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwbWFuYWdlbWVudCUyMGNpdHklMjByb2Fkc3xlbnwxfHx8fDE3NTg2MzI3Mzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      },
    ],
  },
];

const steps = [
  {
    number: "01",
    title: "Подача заявления",
    description:
      "Заполните онлайн-форму или обратитесь лично в офис",
  },
  {
    number: "02",
    title: "Рассмотрение документов",
    description:
      "Наши специалисты проверят предоставленные документы",
  },
  {
    number: "03",
    title: "Принятие решения",
    description:
      "Получите уведомление о результате рассмотрения",
  },
  {
    number: "04",
    title: "Получение результата",
    description:
      "Заберите готовые документы или получите услугу",
  },
];

export default function ServicesPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("");
  const [formData, setFormData] = useState({
    address: "",
    vehicleType: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    description: ""
  });
  const [calculatedCost, setCalculatedCost] = useState<number | null>(null);

  const vehicleTypes = [
    { value: "car", label: "Легковой автомобиль", cost: 1500 },
    { value: "suv", label: "Внедорожник", cost: 2000 },
    { value: "truck", label: "Грузовик до 3.5т", cost: 2500 },
    { value: "bus", label: "Автобус", cost: 3000 },
    { value: "motorcycle", label: "Мотоцикл", cost: 1000 }
  ];

  const calculateCost = () => {
    const vehicle = vehicleTypes.find(v => v.value === formData.vehicleType);
    if (vehicle) {
      const baseCost = vehicle.cost;
      // Добавляем 20% за выездной характер работы
      const totalCost = Math.round(baseCost * 1.2);
      setCalculatedCost(totalCost);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Имитация отправки заявки
    setTimeout(() => {
      toast.success("Заявка успешно отправлена! Мы свяжемся с вами в течение часа.");
      setIsFormOpen(false);
      setFormData({
        address: "",
        vehicleType: "",
        contactName: "",
        contactPhone: "",
        contactEmail: "",
        description: ""
      });
      setCalculatedCost(null);
    }, 1000);
  };

  const openForm = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setIsFormOpen(true);
  };
  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Услуги ЦОДД</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Полный спектр услуг по организации дорожного
                движения
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Предоставляем качественные услуги по
                согласованию маршрутов, выдаче разрешений,
                техническому обслуживанию дорожной
                инфраструктуры и обеспечению безопасности
                дорожного движения в Смоленске.
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1642242817106-85002a1de97c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwbWFuYWdlbWVudCUyMHNlcnZpY2VzfGVufDF8fHx8MTc1ODcxOTY0OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Услуги ЦОДД"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <br />
      <br />
      <br />
      {/* Services Tabs */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="permits" className="w-full">
            <TabsContent value="permits">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services[0].items.map((service, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300" />
                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                          <service.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white text-primary">
                          {service.price}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {service.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration}</span>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Необходимые документы:
                        </h4>
                        <ul className="space-y-1">
                          {service.requirements.map(
                            (req, reqIndex) => (
                              <li
                                key={reqIndex}
                                className="flex items-center space-x-2 text-sm text-gray-600"
                              >
                                <CheckCircle className="w-3 h-3 text-primary" />
                                <span>{req}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      <Button 
                        className="w-full bg-primary hover:bg-primary/90"
                        onClick={() => openForm(service.title)}
                      >
                        Подать заявление
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="technical">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services[1].items.map((service, index) => (
                  <Card
                    key={index}
                    className="group hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <ImageWithFallback
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300" />
                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg">
                          <service.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-white text-primary">
                          {service.price}
                        </Badge>
                      </div>
                    </div>

                    <CardHeader>
                      <CardTitle className="group-hover:text-primary transition-colors">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {service.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span>{service.duration}</span>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">
                          Необходимые документы:
                        </h4>
                        <ul className="space-y-1">
                          {service.requirements.map(
                            (req, reqIndex) => (
                              <li
                                key={reqIndex}
                                className="flex items-center space-x-2 text-sm text-gray-600"
                              >
                                <CheckCircle className="w-3 h-3 text-primary" />
                                <span>{req}</span>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>

                      <Button className="w-full bg-primary hover:bg-primary/90">
                        Заказать услугу
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Как получить услугу
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Простой процесс получения услуг в 4 шага
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <span className="text-white font-bold text-lg">
                      {step.number}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-primary/20 transform translate-x-2"></div>
                  )}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Card className="bg-primary text-white">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">
                Нужна консультация?
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Наши специалисты помогут выбрать нужную услугу и
                подготовить документы
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="secondary" size="lg">
                  <Phone className="w-4 h-4 mr-2" />
                  Контакты
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Application Form Modal */}
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Подача заявления на услугу</DialogTitle>
            <DialogDescription>
              {selectedService && `Заполните форму для получения услуги: ${selectedService}`}
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="contactName">ФИО заявителя *</Label>
                <Input
                  id="contactName"
                  value={formData.contactName}
                  onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                  placeholder="Введите ваше ФИО"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="contactPhone">Телефон *</Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  placeholder="+7 (___) ___-__-__"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactEmail">Email</Label>
              <Input
                id="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                placeholder="your@email.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="address">Адрес *</Label>
              <Input
                id="address"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                placeholder="Укажите адрес для предоставления услуги"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="vehicleType">Тип транспортного средства *</Label>
              <Select 
                value={formData.vehicleType} 
                onValueChange={(value) => {
                  setFormData({...formData, vehicleType: value});
                  setCalculatedCost(null);
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите тип автомобиля" />
                </SelectTrigger>
                <SelectContent>
                  {vehicleTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Дополнительная информация</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Опишите особенности ситуации, дополнительные требования..."
                rows={3}
              />
            </div>

            {/* Cost Calculator */}
            <div className="border rounded-lg p-4 bg-gray-50">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-gray-900">Расчет стоимости услуги</h4>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={calculateCost}
                  disabled={!formData.vehicleType}
                >
                  <Calculator className="w-4 h-4 mr-2" />
                  Рассчитать
                </Button>
              </div>
              
              {calculatedCost && (
                <div className="bg-white p-3 rounded border">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Предварительная стоимость:</span>
                    <span className="font-bold text-lg text-primary">{calculatedCost.toLocaleString()} ₽</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    * Окончательная стоимость может изменяться в зависимости от конкретных условий
                  </p>
                </div>
              )}
              
              {!formData.vehicleType && (
                <p className="text-sm text-gray-500">
                  Выберите тип транспортного средства для расчета стоимости
                </p>
              )}
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsFormOpen(false)}
                className="flex-1"
              >
                Отмена
              </Button>
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={!formData.contactName || !formData.contactPhone || !formData.address || !formData.vehicleType}
              >
                Отправить заявку
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}