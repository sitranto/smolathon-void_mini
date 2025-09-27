import { apiFetch } from "@/api/api";
import {Vacancy, AddVacancyRequest, UpdateVacancyRequest, EmploymentType, Education} from "@/types/main";

export async function getAllVacancies(): Promise<Vacancy[]> {
    return await apiFetch<Vacancy[]>('/Vacancy');
}

export async function getVacancyById(id: string): Promise<Vacancy> {
    return await apiFetch<Vacancy>(`/Vacancy/${id}`);
}

export async function addVacancy(data: AddVacancyRequest): Promise<void> {
    return await apiFetch<void>('/Vacancy', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function updateVacancy(id: string, data: UpdateVacancyRequest): Promise<void> {
    return await apiFetch<void>(`/Vacancy/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function deleteVacancy(id: string): Promise<void> {
    return await apiFetch<void>(`/Vacancy/${id}`, {
        method: 'DELETE',
    });
}

export async function getEmploymentTypes(): Promise<EmploymentType[]> {
    return await apiFetch<EmploymentType[]>('/Vacancy/EmploymentTypes');
}

export async function getEducations(): Promise<Education[]> {
    return await apiFetch<Education[]>('/Vacancy/Educations');
}