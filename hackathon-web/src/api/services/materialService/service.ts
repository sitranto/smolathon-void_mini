import {apiFetch} from "@/api/api";
import {AddMaterialRequest, MaterialModel, MaterialType, Tag} from "@/types/main";

export async function getMaterialById(id: string) {
    return await apiFetch<MaterialModel>(`/Material/${id}`);
}

export async function deleteMaterial(id: string) {
    return await apiFetch<void>(`/Material/${id}`, { method: 'DELETE' });
}

export async function updateMaterial(id: string, data: AddMaterialRequest) {
    return await apiFetch<void>(`/Material/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
    });
}

export async function getMaterialTypes() {
    return await apiFetch<MaterialType[]>('/Material/MaterialTypes');
}

export async function getTags() {
    return await apiFetch<Tag[]>('/Material/Tags');
}

export async function getNews() {
    return await apiFetch<MaterialModel[]>('/Material/News');
}

export async function getArticles() {
    return await apiFetch<MaterialModel[]>('/Material/Articles');
}

export async function addMaterial(data: AddMaterialRequest) {
    return await apiFetch<void>('/Material', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}