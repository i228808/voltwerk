import { writable, derived } from 'svelte/store';
import en from './en.json';
import de from './de.json';

export type Locale = 'en' | 'de';

const translations: Record<Locale, Record<string, unknown>> = { en, de };

export const locale = writable<Locale>('en');

function resolve(obj: unknown, path: string): string {
	return path.split('.').reduce<unknown>((acc, key) => {
		if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key];
		return undefined;
	}, obj) as string ?? path;
}

export const t = derived(locale, ($locale) => {
	return (key: string): string => resolve(translations[$locale], key);
});

export function getArray<T = unknown>(obj: unknown, path: string): T[] {
	const val = path.split('.').reduce<unknown>((acc, key) => {
		if (acc && typeof acc === 'object') return (acc as Record<string, unknown>)[key];
		return undefined;
	}, obj);
	return Array.isArray(val) ? val as T[] : [];
}

export const ta = derived(locale, ($locale) => {
	return <T = unknown>(key: string): T[] => getArray<T>(translations[$locale], key);
});

export function toggleLocale(): void {
	locale.update((l) => (l === 'en' ? 'de' : 'en'));
}
