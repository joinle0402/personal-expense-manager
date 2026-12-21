import { create } from 'zustand';
import type { Category, CategoryFilters } from '@/features/categories/types/category.type.ts';

const DEFAULT_FILTERS: CategoryFilters = {
    search: '',
    type: 'all',
    active: 'all',
    page: 0,
    limit: 10,
};

export type CategoryDialogMode = 'create' | 'edit' | 'view';

export interface CategoryDialog {
    mode: CategoryDialogMode;
    target?: Category | null;
}

export interface CategoryStoreState {
    filters: CategoryFilters;

    dialog: CategoryDialog | null;
    openDialog: (mode: CategoryDialogMode, target?: Category | null) => void;
    hideDialog: () => void;

    isDeleteOpen: boolean;
    deleteTarget: Category | null;
    openDelete: (category: Category) => void;
    closeDelete: () => void;

    setFilters: (patch: Partial<Omit<CategoryFilters, 'page'>>) => void;
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    resetFilters: () => void;
}

export const useCategoryStore = create<CategoryStoreState>((set) => ({
    filters: DEFAULT_FILTERS,
    dialog: null,
    openDialog: (mode: CategoryDialogMode, target?: Category | null) => set({ dialog: { mode, target } }),
    hideDialog: () => set({ dialog: null }),
    isDeleteOpen: false,
    deleteTarget: null,
    openDelete: (category: Category) => set({ deleteTarget: category, isDeleteOpen: true }),
    closeDelete: () => set({ isDeleteOpen: false }),
    setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch, page: 0 } })),
    setPage: (page: number) => set((state) => ({ filters: { ...state.filters, page } })),
    setLimit: (limit: number) => set((state) => ({ filters: { ...state.filters, limit, page: 0 } })),
    resetFilters: () => set({ filters: DEFAULT_FILTERS }),
}));
