import {apiFetch} from "@/api/api";
import {CreateTextContextApiModel, TextContentApiModel} from "@/types/main";

export async function getTextContent(name: string) {
    return await apiFetch<TextContentApiModel>(`/TextContent/${name}`);
}

export async function upsertTextContent(data: CreateTextContextApiModel) {
    return await apiFetch<void>('/TextContent', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}