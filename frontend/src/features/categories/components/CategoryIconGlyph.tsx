import type { CategoryIconName } from '@/features/categories/constants/category-icons.ts';
import { type ComponentType, lazy, type LazyExoticComponent, Suspense, useMemo } from 'react';
import { dynamicIconImports } from 'lucide-react/dynamic';
import Skeleton from '@mui/material/Skeleton';

type IconComponent = LazyExoticComponent<ComponentType<{ size?: number; strokeWidth?: number }>>;

const iconCache = new Map<string, IconComponent>();
const FALLBACK_ICON: CategoryIconName = 'circle';

function getLazyIcon(name: string): IconComponent | null {
    const cached = iconCache.get(name);
    if (cached) return cached;

    const loader = dynamicIconImports[name as CategoryIconName];
    if (!loader) return null;

    const Icon = lazy(loader);
    iconCache.set(name, Icon);
    return Icon;
}

export interface CategoryIconGlyphProps {
    name: CategoryIconName;
    size?: number;
}

export function CategoryIconGlyph({ name, size = 20 }: CategoryIconGlyphProps) {
    const LazyIcon = useMemo(() => {
        const icon = getLazyIcon(name);
        if (!icon && import.meta.env.DEV) {
            console.warn(`[CategoryIconGlyph] "${name}" không có trong lucide-react`);
        }
        return icon ?? getLazyIcon(FALLBACK_ICON)!;
    }, [name]);
    return (
        <Suspense fallback={<Skeleton variant="rounded" width={size} height={size} />}>
            <LazyIcon size={size} strokeWidth={1.75} />
        </Suspense>
    );
}
