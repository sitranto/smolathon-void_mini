import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {jwtDecode} from "jwt-decode";

/**
 * Объединяет строки css стилей.
 * @param inputs - массив строк стилей, требующих объединения.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Конвертирует обычную строку с датой в строку LocaleDateString дд.мм.гггг.
 * @param dateString - входная строка требующая преобразования.
 */
export function formatDate(dateString: string) {
  if (dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}

/**
 * Расшифровывает тело JWT токена, возвращает JSON по формату схемы.
 * @param token - строка с JWT токеном.
 */
export function getClaims(token: string): string {
  const decoded = jwtDecode<{"http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string}>(token);
  return decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
}