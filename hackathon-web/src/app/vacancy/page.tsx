import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Clock, Users, DollarSign, GraduationCap, Briefcase } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export default function VacanciesPage() {
  const vacancies = [
    {
      id: 1,
      title: "Инженер-программист систем управления движением",
      department: "Отдел автоматизации",
      location: "г. Смоленск, ул. Кашена, 15",
      employment: "Полная занятость",
      experience: "От 3 лет",
      salary: "от 60 000 до 80 000 руб.",
      education: "Высшее техническое",
      description: "Разработка и сопровождение программного обеспечения для управления светофорными объектами, анализ транспортных потоков, работа с базами данных.",
      requirements: [
        "Опыт программирования на C++, Python или Java",
        "Знание баз данных (SQL)",
        "Опыт работы с системами автоматизации",
        "Понимание принципов организации дорожного движения"
      ],
      responsibilities: [
        "Разработка алгоритмов управления светофорами",
        "Анализ данных о транспортных потоках",
        "Техническое сопровождение ПО",
        "Подготовка технической документации"
      ],
      isNew: true,
      deadline: "2024-04-15"
    },
    {
      id: 2,
      title: "Специалист по организации дорожного движения",
      department: "Отдел ОДД",
      location: "г. Смоленск, ул. Кашена, 15",
      employment: "Полная занятость",
      experience: "От 2 лет",
      salary: "от 45 000 до 60 000 руб.",
      education: "Высшее (транспорт, строительство)",
      description: "Разработка схем организации дорожного движения, анализ дорожно-транспортной ситуации, подготовка проектной документации.",
      requirements: [
        "Высшее образование по специальности",
        "Знание нормативных документов в области ОДД",
        "Опыт работы с AutoCAD или аналогами",
        "Водительские права категории B"
      ],
      responsibilities: [
        "Разработка проектов ОДД",
        "Обследование дорожно-транспортной ситуации",
        "Согласование проектной документации",
        "Контроль выполнения работ по ОДД"
      ],
      isNew: false,
      deadline: "2024-03-30"
    },
    {
      id: 3,
      title: "Техник по обслуживанию светофорных объектов",
      department: "Служба эксплуатации",
      location: "г. Смоленск (выездная работа)",
      employment: "Полная занятость",
      experience: "От 1 года",
      salary: "от 35 000 до 45 000 руб.",
      education: "Среднее профессиональное",
      description: "Техническое обслуживание и ремонт светофорного оборудования, диагностика неисправностей, ведение технической документации.",
      requirements: [
        "Среднее профессиональное образование",
        "Опыт работы с электрооборудованием",
        "Водительские права категории B",
        "Готовность к разъездному характеру работы"
      ],
      responsibilities: [
        "Техническое обслуживание светофоров",
        "Устранение неисправностей",
        "Ведение журналов учета работ",
        "Проведение плановых осмотров"
      ],
      isNew: true,
      deadline: "2024-04-20"
    },
    {
      id: 4,
      title: "Аналитик транспортных данных",
      department: "Аналитический отдел",
      location: "г. Смоленск, ул. Кашена, 15",
      employment: "Полная занятость",
      experience: "От 2 лет",
      salary: "от 50 000 до 70 000 руб.",
      education: "Высшее (математика, статистика, IT)",
      description: "Анализ больших данных о транспортных потоках, подготовка аналитических отчетов, разработка прогнозных моделей.",
      requirements: [
        "Знание статистических методов анализа",
        "Опыт работы с Python, R или SQL",
        "Умение работать с большими объемами данных",
        "Навыки визуализации данных"
      ],
      responsibilities: [
        "Анализ данных о транспортных потоках",
        "Подготовка аналитических отчетов",
        "Разработка прогнозных моделей",
        "Визуализация результатов анализа"
      ],
      isNew: false,
      deadline: "2024-04-10"
    }
  ];

  const benefits = [
    "Официальное трудоустройство",
    "Социальный пакет",
    "Оплачиваемый отпуск 28 дней",
    "Медицинское страхование",
    "Корпоративное обучение",
    "Стабильная заработная плата"
  ];

  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Вакансии ЦОДД</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Работа в сфере организации дорожного движения
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Центр организации дорожного движения города Смоленска приглашает к сотрудничеству 
                квалифицированных специалистов. Мы предлагаем интересную работу в динамично развивающейся сфере.
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758518731694-41ea7fa6a2d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb2IlMjBoaXJpbmclMjBjYXJlZXIlMjBvZmZpY2V8ZW58MXx8fHwxNzU4ODExNjA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Вакансии ЦОДД"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">

        {/* Benefits Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Что мы предлагаем</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Vacancies */}
        <div className="space-y-6">
          {vacancies.map((vacancy) => (
            <Card key={vacancy.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">
                      {vacancy.title}
                      {vacancy.isNew && (
                        <Badge className="ml-2 bg-green-100 text-green-800">Новая</Badge>
                      )}
                    </CardTitle>
                    <CardDescription>{vacancy.department}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-lg text-primary mb-1">{vacancy.salary}</div>
                    <div className="text-sm text-gray-600">до {vacancy.deadline}</div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-4">
                    <p className="text-gray-700">{vacancy.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{vacancy.location}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{vacancy.employment}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Briefcase className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>Опыт: {vacancy.experience}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <GraduationCap className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{vacancy.education}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 text-gray-900">Требования:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {vacancy.requirements.map((req, index) => (
                          <li key={index} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="mb-2 text-gray-900">Обязанности:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {vacancy.responsibilities.map((resp, index) => (
                          <li key={index} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-6 pt-4 border-t">
                  <Button className="flex-1 sm:flex-none">
                    Откликнуться на вакансию
                  </Button>
                  <Button variant="outline" className="flex-1 sm:flex-none">
                    Подробнее
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact Info */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Контактная информация</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="mb-2 text-gray-900">Отдел кадров</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Телефон: +7 (4812) 38-XX-XX (доб. 123)</p>
                  <p>Email: hr@codd-smolensk.ru</p>
                  <p>Адрес: г. Смоленск, ул. Кашена, 15, каб. 205</p>
                </div>
              </div>
              <div>
                <h4 className="mb-2 text-gray-900">Время приема документов</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>Понедельник - четверг: 9:00 - 17:00</p>
                  <p>Пятница: 9:00 - 16:00</p>
                  <p>Перерыв: 13:00 - 14:00</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}