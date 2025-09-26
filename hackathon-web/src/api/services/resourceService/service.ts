import {API_URL, apiFetch} from "@/api/api";
import {ResourceModel} from "@/types/main";

export async function loadResource(description: string, file: File) {
    const formData = new FormData();
    formData.append('Description', description);
    formData.append('File', file);

    return await apiFetch<void>('/Resource/Load', {
        method: 'POST',
        body: formData,
        headers: {},
    }, 'multipart/form-data');
}

export async function deleteResource(id: string) {
    return await apiFetch<void>(`/Resource/${id}`, { method: 'DELETE' });
}

export async function getResourceByName(name: string) {
    const params = new URLSearchParams({ name });
    return await apiFetch<ResourceModel>(`/Resource?${params}`);
}

export async function getAllResources(fileName?: string) {
    const params = new URLSearchParams();
    if (fileName) params.append('FileName', fileName);
    return await apiFetch<ResourceModel[]>(`/Resource/All?${params}`);
}

export async function getResourceFile(name: string) {
    const params = new URLSearchParams({ name });
    const res = await fetch(`${API_URL}/Resource/File?${params}`);
    if (!res.ok) {
        let errorMessage = `Ошибка API: ${res.status}`;
        try {
            const errorData = await res.json();
            if (errorData?.message) errorMessage = errorData.message;
        } catch {}
        throw new Error(errorMessage);
    }
    return await res.blob(); // возвращает сам файл
}