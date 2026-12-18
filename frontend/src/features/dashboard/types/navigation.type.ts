import type { ReactNode } from 'react';

export interface NavItem {
    id: string;
    label: string;
    breadcrumbParent: string;
    icon: ReactNode;
    path?: string;
}
