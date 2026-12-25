import { dynamicIconImports } from 'lucide-react/dynamic';

export type LucideIconName = keyof typeof dynamicIconImports;

export const LUCIDE_ICON_NAMES = Object.keys(dynamicIconImports) as LucideIconName[];

export function isLucideIconName(value: string): value is LucideIconName {
    return Object.hasOwn(dynamicIconImports, value);
}

export function resolveLucideIcon(value: string | null | undefined, fallback: LucideIconName): LucideIconName {
    return value && isLucideIconName(value) ? value : fallback;
}
