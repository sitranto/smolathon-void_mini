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
        bool isActive
        guid MaterialTypeId FK
    }
    MaterialType {
        guid Id PK
        string Name
    }
    MaterialPicture {
        guid Id PK
        guid MaterialId FK
        guid PictureId FK
    }
    Picture {
        guid Id PK
        string Name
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
        guid ProjectCategoryId FK
    }
    ProjectStatus {
        guid Id PK
        string Name
    }
    ProjectCategory {
        guid Id PK
        string Name
    }
    ProjectPicture {
        guid Id PK
        guid ProjectId FK
        guid PictureId FK
    }
    MaterialTag{
        guid Id PK
        guid MaterialId FK
        guid TagId FK
    }
    Tag{
        guid Id PK
        string Name
    }
    Resource {
        guid Id PK
        string Name
        string Description
        int BytesCount
        DateTimeOffset CreatedDate
    }
    TextContent {
        string Id PK
        string Value
    }
    
    Material }|--|| MaterialType : "describes"
    
    MaterialPicture }|--|| Material : "has"
    MaterialPicture }|--|| Picture : ""
    
    Project }|--|| ProjectStatus : "describes"

    ProjectPicture }|--|| Project : "has"
    ProjectPicture }|--|| Picture : ""

    Project }|--|| ProjectCategory : "describes"
    
    MaterialTag }|--|| Material : "has"
    MaterialTag }|--|| Tag : ""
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
        bool IsActive
    }
    TrafficLightType {
        guid Id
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
