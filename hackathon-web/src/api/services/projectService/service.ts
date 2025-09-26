import {apiFetch} from "@/api/api";
import {ProjectApiModel, ProjectCreateApiModel, ProjectStatusApiModel, ProjectStatusCreateApiModel} from "@/types/main";

export async function getProjects() {
    return await apiFetch<ProjectApiModel[]>('/Project');
}

export async function createProject(data: ProjectCreateApiModel) {
    return await apiFetch<void>('/Project', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function updateProject(id: string, data: ProjectCreateApiModel) {
    return await apiFetch<void>(`/Project/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function deleteProject(id: string) {
    return await apiFetch<void>(`/Project/${id}`, { method: 'DELETE' });
}

export async function getProjectStatuses() {
    return await apiFetch<ProjectStatusApiModel[]>('/Project/Status');
}

export async function createProjectStatus(data: ProjectStatusCreateApiModel) {
    return await apiFetch<void>('/Project/Status', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}

export async function updateProjectStatus(id: string, data: ProjectStatusCreateApiModel) {
    return await apiFetch<void>(`/Project/Status/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function deleteProjectStatus(id: string) {
    return await apiFetch<void>(`/Project/Status/${id}`, { method: 'DELETE' });
}