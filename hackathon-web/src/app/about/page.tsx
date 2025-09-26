import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import {
  Users,
  Target,
  Award,
  MapPinCheckInside,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import Image from "next/image";

interface TeamMember {
  name: string;
  position: string;
}

const stats = [
  { number: "50+", label: "Сотрудников" },
  { number: "100+", label: "Проектов" },
  { number: "24/7", label: "Мониторинг" },
];

const achievements = [
  {
    title: "Экономим ваше время",
    description:
      "Мы в режиме реального времени следим за ситуацией на дорогах и регулируем работу светофоров так, чтобы потоки машин двигались плавно, а пробок становилось меньше",
  },
  {
    title: "Следим за вашей безопасностью",
    description:
      "Наши системы помогают выявлять опасные ситуации и нарушителей, что делает дороги спокойнее для всех. Мы хотим, чтобы вы и ваши близкие чувствовали себя защищено",
  },
  {
    title: "Создаем комфортную городскую среду",
    description:
      "Мы заботимся не только о водителях, но и о пешеходах, велосипедистах, общественном транспорте. Наша цель — город, в котором приятно жить",
  },
  {
    title: "Сообщаем важное",
    description:
      "Через сайт и приложения мы оперативно делимся информацией: где сейчас пробка, какой участок дороги закрыт на ремонт, как лучше объехать. Вы всегда в курсе событий!",
  },
];

const teamMembers: TeamMember[] = [
  {
    name: "Иванов Иван",
    position: "Заместитель руководителя учреждения — руководитель контрактной службы"
  },
  {
    name: "Петров Сергей",
    position: "Первый заместитель руководителя по стратегическому развитию дорожно-транспортной инфраструктуры"
  },
  {
    name: "Гусев Павел",
    position: "Заместитель руководителя по внутреннему контролю"
  },
  {
    name: "Колобов Виктор",
    position: "Заместитель руководителя по строительству и эксплуатации объектов инфраструктуры"
  }
];

export default function AboutPage() {
  return (
    <main className="pt-0">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">О ЦОДД Смоленска</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Управляем движением города с 2023 года
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                Центр организации дорожного движения Смоленска —
                современное технологическое подразделение,
                обеспечивающее безопасность и эффективность
                транспортной системы города через инновационные
                решения и профессиональный подход.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/smolensk_city.png"
                alt="Смоленск"
                className="w-full h-96 object-cover rounded-lg shadow-xl"
                width={500}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-primary/20">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Наша миссия</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Обеспечение безопасного, эффективного и
                  комфортного дорожного движения в Смоленске
                  через применение современных технологий,
                  профессиональное управление транспортными
                  потоками и постоянное совершенствование
                  дорожной инфраструктуры.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-primary/20">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Наше видение</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Смоленск — город с интеллектуальной
                  транспортной системой, где каждый участник
                  дорожного движения чувствует себя безопасно и
                  комфортно, а городская мобильность
                  способствует экономическому развитию и
                  повышению качества жизни граждан.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наша команда
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Профессионалы с многолетним опытом в области
              организации дорожного движения
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/team.png"
                alt="Команда ЦОДД"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
                width={500}
                height={400}
              />
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Опытные специалисты
                  </h3>
                  <p className="text-gray-600">
                    Наша команда состоит из квалифицированных
                    инженеров, аналитиков и операторов с
                    глубокими знаниями в области транспортных
                    технологий.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Круглосуточная работа
                  </h3>
                  <p className="text-gray-600">
                    Мониторинг дорожной ситуации ведется 24 часа
                    в сутки, 7 дней в неделю, обеспечивая
                    непрерывное управление транспортными
                    потоками.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Постоянное развитие
                  </h3>
                  <p className="text-gray-600">
                    Регулярное обучение сотрудников и внедрение
                    передовых технологий для повышения качества
                    управления дорожным движением.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <br/>

        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Руководство
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Профессиональная команда, обеспечивающая эффективное управление дорожным движением и развитие инфраструктуры Смоленска
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
                <Card
                    key={index}
                    className="p-6 text-center bg-white shadow-lg !border-gray-300"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-600">{member.position}</p>
                </Card>
            ))}
          </div>
        </div>

      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Наши цели
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Мы работаем, чтобы дороги Смоленска становились
              лучше для каждого из вас
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
              <div className="space-y-12">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className="relative flex items-start space-x-8"
                  >
                    <div className="relative">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                        <MapPinCheckInside className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div className="flex-1 pb-8">
                      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center space-x-4 mb-3">
                          <h3 className="font-semibold text-gray-900">
                            {achievement.title}
                          </h3>
                        </div>
                        <p className="text-gray-600">
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Свяжитесь с нами
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className={"!border-gray-300"}>
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Адрес</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Большая Краснофлотская улица, 70
                  <br/>
                  Ленинский район, Смоленск
                  <br />
                  214015
                </p>
              </CardContent>
            </Card>

            <Card  className={"!border-gray-300"}>
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Телефон</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  +7 (4812) 33‒99‒69
                </p>
              </CardContent>
            </Card>

            <Card  className={"!border-gray-300"}>
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Режим работы</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600">
                  Пн-Чт: 8:00-17:00
                  <br />
                  Пятница: 8:00-15:00
                  <br />
                  Сб-Вс: выходной
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}