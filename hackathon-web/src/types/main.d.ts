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
    pictureId?: string;
    materialTypeId: string;
    tagId: string;
}

export interface MaterialModel {
    id: string;
    title: string | null;
    content: string | null;
    preview: string | null;
    isActive: boolean;
    pictureId: string;
    createdDate: string;
    materialType: MaterialType;
    tag: Tag;
}

export interface MaterialType {
    id: string;
    name: string | null;
}

export interface Tag {
    id: string;
    name: string | null;
}

export interface Picture {
    id: string;
    name: string | null;
    mimeType: string | null;
}

export interface ProjectApiModel {
    id: string;
    name: string | null;
    description: string | null;
    executor: string | null;
    startDate: string;
    endDate: string;
    progress: number;
    pictureId: string;
    projectStatus: ProjectStatusApiModel;
}

export interface ProjectCreateApiModel {
    name: string | null;
    description: string | null;
    executor: string | null;
    startDate?: string;
    endDate?: string;
    progress?: number;
    pictureId?: string;
    projectStatusId: string;
}

export interface ProjectStatusApiModel {
    id: string;
    name: string | null;
}

export interface ProjectStatusCreateApiModel {
    name: string | null;
}

export interface ResourceModel {
    id: string;
    name: string | null;
    description: string | null;
    bytesCount: number;
    createdDate: string;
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
    salary?: number;
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId?: string;
    experience?: number;
    educationId?: string;
    placeWork: string | null;
}

export interface UpdateVacancyRequest extends AddVacancyRequest {
    id: string;
}

export interface Vacancy {
    id: string;
    name: string | null;
    description: string | null;
    salary?: number;
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId: string;
    experience: number;
    educationId: string;
    placeWork: string | null;
    employmentType: EmploymentType;
    education: Education;
}

export interface VacancyModel {
    id: string;
    name: string | null;
    description: string | null;
    salary?: number;
    requirements: string | null;
    responsibilities: string | null;
    employmentType: EmploymentType;
    experience: number;
    education: Education;
    placeWork: string | null;
}

export interface EmploymentType {
    id: string;
    name: string | null;
}

export interface Education {
    id: string;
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
}

export interface EmploymentType {
    id: string;
    name: string | null;
}

export interface Education {
    id: string;
    name: string | null;
}

export interface Vacancy {
    id: string;
    name: string | null;
    description: string | null;
    salary: number;
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId: string;
    experience: number;
    educationId: string;
    placeWork: string | null;
    employmentType: EmploymentType;
    education: Education;
}

export interface AddVacancyRequest {
    name: string | null;
    description: string | null;
    salary: number;
    requirements: string | null;
    responsibilities: string | null;
    employmentTypeId: string;
    experience: number;
    educationId: string;
    placeWork: string | null;
}

interface NavItem {
    href: string;
    label: string;
}

export interface NavbarProps {
    pathname: string;
    navItems: NavItem[];
}