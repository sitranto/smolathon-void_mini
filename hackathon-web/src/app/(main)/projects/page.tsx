"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/Card";
import { Badge } from "@/ui/Badge";
import { Calendar, MapPin, Users } from "lucide-react";
import Image from "next/image";
import {useEffect, useState} from "react";
import {ProjectApiModel} from "@/types/main";
import {getProjects} from "@/api/services/projectService/service";
import {API_URL} from "@/api/api";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<ProjectApiModel[]>([]);

  useEffect(() => {
    getProjects().then((res) => {
      setProjects(res);
    })
  }, [])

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
              <Image
                src="/projects/mainPicture.png"
                alt="Проекты ЦОДД"
                width={800}
                height={600}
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
              <div className="text-2xl mb-2 text-primary">{projects.length}</div>
              <p className="text-sm text-gray-600">Всего проектов</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-blue-600">{projects.filter((project) => {
                return project.projectStatus.name === "В работе" || project.projectStatus.name === "Приостановлен";
              }).length}</div>
              <p className="text-sm text-gray-600">В работе</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-green-600">{projects.filter((project) => {
                return project.projectStatus.name === "Завершен"
              }).length}</div>
              <p className="text-sm text-gray-600">Завершены</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <div className="text-2xl mb-2 text-orange-600">{projects.filter((project) => {
                return project.projectStatus.name === "Планирование"
              }).length}</div>
              <p className="text-sm text-gray-600">Планируются</p>
            </CardContent>
          </Card>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={`${API_URL}/picture/${project.pictureId}`}
                  alt={project.name!}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getStatusColor(project.projectStatus.name!)}>
                    {project.projectStatus.name!}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{project.name}</CardTitle>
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
                    <span>Бюджет:</span>
                  </div>

                  <div className="flex items-start text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{project.executor!}</span>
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