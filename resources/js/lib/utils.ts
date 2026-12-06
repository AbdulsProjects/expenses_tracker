import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getCsrfToken() {
    const xsrfToken = document.cookie.split('; ').find(cookie => cookie.startsWith('XSRF-TOKEN='));
    return xsrfToken ? decodeURIComponent(xsrfToken.split('=')[1]) : '';
}