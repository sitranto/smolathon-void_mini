export const API_URL = 'http://188.134.69.242:8000/';

export async function apiFetch<T>(path: string, options: RequestInit = {}, contentType: 'application/json' | 'multipart/form-data' = 'application/json'): Promise<T> {
    const url = `${API_URL}/${path}`;
    const token = localStorage.getItem('token');

    const res = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': contentType,
            ...(token && { Authorization: `Bearer ${token}`}),
            ...(options.headers || {}),
        },
    });

    if (!res.ok) {
        let errorMessage = `Ошибка API: ${res.status}`;
        try {
            const errorData = await res.json();
            if (errorData?.message) errorMessage = errorData.message;
        } catch {
            throw new Error("Не удалось получить ответ от сервера");
        }
        throw new Error(errorMessage);
    }

    return await res.json();
}