export interface LoginApiRequest {
    login: string | null;
    password: string | null;
}

export interface Token {
    value: string | null;
}

export interface AddMaterialRequest {
    title: string | null;
    content: string | null;
    preview: string | null;
    isActive?: boolean;
    pictureId?: string; // UUID
    materialTypeId: string; // UUID
    tagId: string; // UUID
}

export interface MaterialModel {
    id: string; // UUID
    title: string | null;
    content: string | null;
    preview: string | null;
    isActive: boolean;
    pictureId: string; // UUID
    createdDate: string; // ISO 8601 (date-time)
    materialType: MaterialType;
    tag: Tag;
}

export interface MaterialType {
    id: string; // UUID
    name: string | null;
}

export interface Tag {
    id: string; // UUID
    name: string | null;
}

export interface Picture {
    id: string; // UUID
    name: string | null;
    mimeType: string | null;
}

export interface ProjectApiModel {
    id: string; // UUID
    name: string | null;
    description: string | null;
    executor: string | null;
    startDate: string; // date (YYYY-MM-DD)
    endDate: string; // date
    progress: number; // int32
    pictureId: string; // UUID
    projectStatus: ProjectStatusApiModel;
}

export interface ProjectCreateApiModel {
    name: string | null;
    description: string | null;
    executor: string | null;
    startDate?: string; // date
    endDate?: string; // date
    progress?: number; // int32
    pictureId?: string; // UUID
    projectStatusId: string; // UUID
}

export interface ProjectStatusApiModel {
    id: string; // UUID
    name: string | null;
}

export interface ProjectStatusCreateApiModel {
    name: string | null;
}

export interface ResourceModel {
    id: string; // UUID
    name: string | null;
    description: string | null;
    bytesCount: number; // int32
    createdDate: string; // ISO 8601
}

export interface TextContentApiModel {
    name: string | null;
    value: string | null;
}

export interface CreateTextContextApiModel {
    name: string | null;
    value: string | null;
}

export interface AddVacancyRequest {
    name: string | null;
    description: string | null;
    salary?: number; // int32
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId?: string; // UUID
    experience?: number; // int32
    educationId?: string; // UUID
    placeWork: string | null;
}

export interface UpdateVacancyRequest extends AddVacancyRequest {
    id: string; // UUID
}

export interface Vacancy {
    id: string; // UUID
    name: string | null;
    description: string | null;
    salary?: number; // int32
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId: string; // UUID
    experience: number; // int32
    educationId: string; // UUID
    placeWork: string | null;
    employmentType: EmploymentType;
    education: Education;
}

export interface VacancyModel {
    id: string; // UUID
    name: string | null;
    description: string | null;
    salary?: number; // int32
    requirements: string | null;
    responsibilities: string | null;
    employmentType: EmploymentType;
    experience: number; // int32
    education: Education;
    placeWork: string | null;
}

export interface EmploymentType {
    id: string; // UUID
    name: string | null;
}

export interface Education {
    id: string; // UUID
    name: string | null;
}

export interface ApiExceptionDetail {
    message: string | null;
}

export interface ProblemDetails {
    type?: string | null;
    title?: string | null;
    status?: number | null;
    detail?: string | null;
    instance?: string | null;
    // OpenAPI указывает additionalProperties: {}, но в .NET ProblemDetails может содержать доп. поля
    [key: string]: any;
}