"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { MapPin, Clock, GraduationCap, Briefcase } from "lucide-react";
import Image from "next/image";
import {useEffect, useState} from "react";
import {Vacancy} from "@/types/main";
import {getAllVacancies} from "@/api/services/vacancyService/service";

export default function VacanciesPage() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);

  useEffect(() => {
    getAllVacancies().then((res) => {
      setVacancies(res);
    })
  }, []);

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
              <Image
                src="/vacancy/mainPicture.png"
                alt="Вакансии ЦОДД"
                width={800}
                height={600}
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
                      {vacancy.name!}
                    </CardTitle>
                    <CardDescription>{vacancy.description!}</CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-lg text-primary mb-1">{`От ${vacancy.salary} руб.`}</div>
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
                        <span>{vacancy.placeWork!}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{vacancy.employmentType.name}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <Briefcase className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>Опыт: от {vacancy.experience} лет</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <GraduationCap className="w-4 h-4 mr-2 flex-shrink-0" />
                        <span>{vacancy.education.name}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right Column */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="mb-2 text-gray-900">Требования:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span>{vacancy.requirements}</span>

                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="mb-2 text-gray-900">Обязанности:</h4>
                      <ul className="text-sm text-gray-600 space-y-1">
                            <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            <span>{vacancy.responsibilities}</span>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4 mt-6 pt-4 border-t border-border">
                  <Button type="button" className="flex-1 sm:flex-none py-2 px-4 text-sm font-medium text-black duration-200 hover:bg-primary/90"
                  onClick={() => { window.open(`https://hh.ru`, '_blank', 'noopener,noreferrer'); }}>
                    Откликнуться на вакансию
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