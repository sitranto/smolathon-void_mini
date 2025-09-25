import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Модернизация системы светофорного регулирования",
      description: "Замена устаревших светофорных объектов на современные LED-светофоры с возможностью дистанционного управления",
      status: "В работе",
      startDate: "2024-03-01",
      endDate: "2024-12-31",
      budget: "15 млн руб.",
      participants: "Администрация города, подрядчик ООО 'ТехСвет'",
      progress: 65,
      image: "https://images.unsplash.com/photo-1614058427323-4959d1ddfe0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg0Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwY29uc3RydWN0aW9uJTIwcHJvamVjdHxlbnwxfHx8fDE3NTg3MjA2Mjd8MA&ixlib=rb-4.1.0&q=80&w=400"
    },
    {
      id: 2,
      title: "Внедрение интеллектуальной транспортной системы",
      description: "Установка датчиков и камер для мониторинга транспортных потоков в режиме реального времени",
      status: "Планируется",
      startDate: "2025-01-15",
      endDate: "2025-08-30",
      budget: "25 млн руб.",
      participants: "ЦОДД Смоленска, НИИ Транспорта",
      progress: 10,
      image: "https://images.unsplash.com/photo-1546440554-353aee3985b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg0Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMHRyYWZmaWMlMjBzeXN0ZW18ZW58MXx8fHwxNzU4NzIwNjM3fDA&ixlib=rb-4.1.0&q=80&w=400"
    },
    {
      id: 3,
      title: "Оптимизация маршрутов общественного транспорта",
      description: "Анализ пассажиропотоков и корректировка маршрутной сети для повышения эффективности",
      status: "Завершен",
      startDate: "2023-09-01",
      endDate: "2024-02-28",
      budget: "8 млн руб.",
      participants: "ЦОДД, МУП 'Смоленскпассажиртранс'",
      progress: 100,
      image: "https://images.unsplash.com/photo-1670039765868-a9d357257559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg0Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjB0cmFuc3BvcnQlMjBidXN8ZW58MXx8fHwxNzU4NzA0NzA5fDA&ixlib=rb-4.1.0&q=80&w=400"
    },
    {
      id: 4,
      title: "Развитие велосипедной инфраструктуры",
      description: "Строительство велодорожек и создание велопарковок в центральной части города",
      status: "В работе",
      startDate: "2024-04-15",
      endDate: "2024-10-31",
      budget: "12 млн руб.",
      participants: "Администрация, экологические организации",
      progress: 40,
      image: "https://images.unsplash.com/photo-1680281700795-d5905cfa4dbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg0Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwbGFuZSUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc1ODcyMDY1MXww&ixlib=rb-4.1.0&q=80&w=400"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "В работе":
        return "bg-blue-100 text-blue-800";
      case "Завершен":
        return "bg-green-100 text-green-800";
      case "Планируется":
        return "bg-orange-100 text-orange-800";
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
              <Badge className="mb-4">Проекты ЦОДД</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Проекты развития транспортной инфраструктуры
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Информация о текущих и планируемых проектах по развитию транспортной инфраструктуры 
                и оптимизации дорожного движения в городе Смоленске.
              </p>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1553760844-46bed5c3143f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwbWFuYWdlbWVudCUyMHByb2plY3RzJTIwY29uc3RydWN0aW9ufGVufDF8fHx8MTc1ODgxMTU5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Проекты ЦОДД"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-primary">12</div>
              <p className="text-sm text-gray-600">Всего проектов</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-blue-600">6</div>
              <p className="text-sm text-gray-600">В работе</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-green-600">4</div>
              <p className="text-sm text-gray-600">Завершены</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-orange-600">2</div>
              <p className="text-sm text-gray-600">Планируются</p>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div className="relative h-48">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getStatusColor(project.status)}>
                    {project.status}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-sm">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>{project.startDate} - {project.endDate}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span>Бюджет: {project.budget}</span>
                  </div>
                  
                  <div className="flex items-start text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{project.participants}</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Прогресс</span>
                      <span className="text-primary">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}