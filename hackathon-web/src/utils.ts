import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import {jwtDecode} from "jwt-decode";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString?: string) {
  if (dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
};

export function getClaims(token: string): string {
  const decoded = jwtDecode<{"http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string}>(token);
  return decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
}