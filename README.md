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
        guid MaterialTypeId FK
    }
    MaterialType {
        guid Id PK
        string Name
    }
    MaterialResource {
        guid Id PK
        guid MaterialId FK
        guid ResourceId FK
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
        string FilePath
    }
    
    Material }|--|| MaterialType : "describes"
    
    MaterialResource }|--|| Material : "has"
    MaterialResource }|--|| Resource : ""
    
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
    }
    
    TrafficLight }o--|| TrafficLightType : "describes"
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