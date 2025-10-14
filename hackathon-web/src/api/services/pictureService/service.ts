import {API_URL, apiFetch} from "@/api/api";
import {Picture} from "@/types/main";

export async function addPicture(file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return await apiFetch<void>('/Picture', {
        method: 'POST',
        body: formData,
        headers: {}, // Content-Type устанавливается автоматически при использовании FormData
    }, 'multipart/form-data');
}

export async function getPictures() {
    return await apiFetch<Picture[]>('/Picture');
}

export async function deletePicture(id: string) {
    return await apiFetch<void>(`/Picture/${id}`, { method: 'DELETE' });
}

export async function getPictureById(id: string) {
    const res = await fetch(`${API_URL}/Picture/${id}`);
    if (!res.ok) {
        let errorMessage = `Ошибка API: ${res.status}`;
        try {
            const errorData = await res.json();
            if (errorData?.message) errorMessage = errorData.message;
        } catch {}
        throw new Error(errorMessage);
    }
    // Возвращаем blob, т.к. эндпоинт отдаёт сам файл (не JSON)
    return await res.blob();
}