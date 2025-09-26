import {apiFetch} from "@/api/api";

export async function login(login: string, password: string) {
    return await apiFetch<{ value: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ login, password }),
    })
}