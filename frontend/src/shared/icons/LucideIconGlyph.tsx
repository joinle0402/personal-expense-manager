import type { LucideIconName } from '@/shared/icons/lucide-icons.ts';
import { type ComponentType, lazy, type LazyExoticComponent, Suspense } from 'react';
import { dynamicIconImports } from 'lucide-react/dynamic';
import Skeleton from '@mui/material/Skeleton';

type IconComponent = LazyExoticComponent<ComponentType<{ size?: number; strokeWidth?: number }>>;

const iconCache = new Map<LucideIconName, IconComponent>();

function getLazyIcon(name: LucideIconName): IconComponent {
    const cached = iconCache.get(name);
    if (cached) return cached;
    const LucideIconComponent = lazy(dynamicIconImports[name]);
    iconCache.set(name, LucideIconComponent);
    return LucideIconComponent;
}

export interface LucideIconGlyphProps {
    name: LucideIconName;
    size?: number;
}

export function LucideIconGlyph({ name, size = 20 }: LucideIconGlyphProps) {
    const Icon = getLazyIcon(name);
    return (
        <Suspense fallback={<Skeleton variant="rounded" width={size} height={size} />}>
            <Icon size={size} strokeWidth={1.75} />
        </Suspense>
    );
}
