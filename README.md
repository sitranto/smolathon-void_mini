# ER-Диаграммы баз данных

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
        guid id PK
        guid MaterialId FK
        guid ResourceId FK
    }
    Resource {
        guid Id PK
        string Name
        string FilePath
    }
    
    Material }|--|| MaterialType : "describes"
    MaterialResource }|--|| Material : "has"
    MaterialResource }|--|| Resource : ""
```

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
