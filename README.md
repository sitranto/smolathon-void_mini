# Доступ
## [void-inc.ru](https://void-inc.ru) - клиентская часть
## [swagger](https://api.void-inc.ru/swagger) - документация API
## [Презентация](https://www.figma.com/slides/3Q35dUOh0RN0lCT36OGX9J/%D0%A8%D0%B0%D0%B1%D0%BB%D0%BE%D0%BD-%D0%BF%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D0%B8-%D1%83%D1%87%D0%B0%D1%81%D1%82%D0%BD%D0%B8%D0%BA%D0%B0_%D0%A1%D0%BC%D0%BE%D0%BB%D0%B0%D1%82%D0%BE%D0%BD?node-id=40000013-92&t=WsA1oKlvebHuo2kj-1)
Вход под админом: "admin:admin"
Вход под редактором: "editor:editor"
# Описание
### Модульная цифровая платформа для ЦОДД Смоленской области
## Backend
#### Используемые технологии: ASP.NET Core 8 (Web API), Layered Architecture для модульности, ORM EF Core
Модули Web API являются вертикальными слайсами, которые просто разделить на независимые микросервисы:
- Auth Service - управление пользователями и ролями (гость, редактор, администратор), авторизация через JWT.
- CMS Service - хранение и управление контентом сайта (новости, посты, вакансии, страницы).
- Data Service - работа с операционными данными (штрафы, эвакуации, ДТП, светофоры), поддержка импорта/экспорта (XLSX/CSV), аналитика
- API Gateway - единая точка входа, маршрутизация запросов и проверка доступа.

#### Такое разделение обеспечивает масштабируемость, изоляцию данных, отказоустойчивости системы и возможность независимой доработки сервисов.

## Frontend
#### Используемые технологии: React, TypeScript, Next.js, Tailwind CSS

Простая модульная структура: базовые UI-элементы (кнопки, поля ввода и т.п.) реализованы как чистые компоненты без бизнес-логики.
Из этих компонентов формируются функциональные формы с логикой.
Формы собираются в страницы, обеспечивающие полноценный пользовательский сценарий.

#### Такой подход обеспечивает переиспользование, простоту поддержки и возможность масштабирования интерфейса без избыточной сложности.

# Деплой
## Фронтэнд
Для развертывания фронтэнда достаточно собрать проект и запустить его как http сервер:
```
npm run build
npm run start
```

## Бэкэнд
В `ProcessingTrafficApi/Docker/` находится `docker-compose.yml`, с помощью которого можно развернуть api. Для первого запуска с применением миграций нужно в одной директории с файлом docker-compose выполнить:
```
docker compose --profile migrate up
```
>Это создаст контейнеры, если они не существуют, пересоздаст базы данных и применит миграции.

После этого нужно остановить контейнеры, например, нажатием Ctrl+C и выполнить:
```
docker compose up
```
>Это запустит созданные контейнеры и в том числе api в боевом режиме.

Файл docker-compose позволяет задавать переменные окружения для ASP .NET Core приложения, а значит, можно задать прослушиваемый адрес такой переменной окружения: 
```
ASPNETCORE_URLS=https://*:5000"
```
Можно задать и другие параметры, которые можно найти в документации Microsoft. Из кастомных параметров можно задать массив origins для cors:
```
CorsPolicyOrigins=["http://192.168.1.105:3000/", "http://localhost:3000/"]"
```
Время жизни JWT-токена:
```
JwtGeneratorOptions__ExpirationSeconds=60
```
Секрет:
```
JwtGeneratorOptions__Secret=<secret>
```
>Также можно задать строки подключения к базам при необходимости, пример есть в самом файле в этом репозитории.

# ER-Диаграммы баз данных

### База данных с пользователями

```mermaid
---
title: Auth service DB
---
erDiagram
    User {
        guid Id PK
        string Login
        string PasswordHash
        guid RoleId FK
    }
    Role {
        guid Id PK
        string Name
    }

    User }o--|| Role : "belongs to"
```

### База данных с контентом сайта

```mermaid
---
title: CMS service DB
---
erDiagram
    Material {
        guid Id PK
        string Title
        string Content
        string Preview
        bool isActive
        DateTime CreatedDate
        guid MaterialTypeId FK
        guid PictureId FK
        guid TagId FK
    }
    MaterialType {
        guid Id PK
        string Name
    }
    Picture {
        guid Id PK
        string Name
        string MimeType
    }
    Project {
        guid Id PK
        string Name
        string Description
        string Executor
        DateOnly StartDate
        DateOnly EndDate
        int Progress
        guid ProjectStatusId FK
        guid PictureId FK
    }
    ProjectStatus {
        guid Id PK
        string Name
    }
    Tag {
        guid Id PK
        string Name
    }
    Resource {
        guid Id PK
        string Name
        string Description
        int BytesCount
        DateTime CreatedDate
    }
    TextContent {
        string Id PK
        string Value
    }
    
    Vacancy {
        guid Id PK
        string Description
        int Salary
        string Requirements
        string Responsibilities
        string PlaceWork
        guid EmploymentTypeId FK
        int Experience
        guid EducationId FK
    }

    Education {
        guid Id PK
        string Name
    }

    EmploymentType {
        guid Id PK
        string Name
    }

    Material }|--|| MaterialType : "describes"
    Material }|--|| Tag : ""
    Material }|--|| Picture : ""
    
    Vacancy }|--|| Education : ""
    Vacancy }|--|| EmploymentType : ""
    
    Project }|--|| ProjectStatus : "describes"
    Project }|--|| Picture : ""


```

### База данных для аналитической информации

```mermaid
---
title: Data service DB
---
erDiagram
    FineStatistic {
        guid Id PK
        date Date
        int ViolationsCount
        int ResolutionsCount
        decimal TotalAmount
        decimal CollectedAmount
    }
    EvacuationStatistic {
        guid Id PK
        date Date
        int TowTruckCount
        int TripsCount
        int EvacuationsCount
        decimal Income
    }
    TrafficLight {
        guid Id PK
        string Address
        guid TrafficLightTypeId FK
        date InstallDate
        guid TrafficLightStatusId FK
    }
    TrafficLightStatus {
        guid Id PK
        string name
    }
    TrafficLightType {
        guid Id PK
        string Name
    }
    TowRoute {
        guid Id PK
        int Year
        int Month
        string Route
    }
    AccidentStatistics {
        guid Id PK
        int Year
        int Month
        int InjuredCount
        int FatalitiesCount
        int AccidentCount
        guid DistrictId FK
    }
    District {
        guid Id PK
        string Name
    }
    
    TrafficLight }o--|| TrafficLightType : "describes"
    TrafficLight }o--|| TrafficLightStatus : "describes"
    AccidentStatistics }o--|| District : ""
```
# Data Flow Diagram

```mermaid
---
title: Data Flow Diagram
---
flowchart TB
  WebApp["Веб-приложение"]
  User["Пользователь"]

  APIGateway["API Gateway"]
  AuthService["Сервис Авторизации"]
  CMSService["Сервис Контента"]
  DataService["Сервис Данных"]

  CMSDB[(CMS База данных)]
  DataDB[(Data База данных)]
  AuthDB[(Auth База данных)]

  User --> WebApp
  WebApp -->|HTTP запросы к API| APIGateway

  APIGateway -->|Запросы контента| CMSService
  CMSService --> CMSDB

  APIGateway -->|Запросы статистических данных| DataService
  DataService --> DataDB

  CMSService -->|Авторизация| AuthService
  DataService -->|Авторизация| AuthService
  AuthService --> AuthDB
```
