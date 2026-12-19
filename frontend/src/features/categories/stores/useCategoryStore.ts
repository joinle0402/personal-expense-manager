import { create } from 'zustand';
import type { Category, CategoryFilters } from '@/features/categories/types/category.type.ts';

type DialogState = { type: 'create' } | { type: 'edit'; category: Category } | { type: 'delete'; category: Category } | null;

const DEFAULT_FILTERS: CategoryFilters = {
    search: '',
    type: 'all',
    active: 'all',
    page: 0,
    limit: 10,
};

export interface CategoryStoreState {
    filters: CategoryFilters;
    dialog: DialogState;
    setFilters: (patch: Partial<Omit<CategoryFilters, 'page'>>) => void;
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    resetFilters: () => void;
    openDialog: (dialogState: DialogState) => void;
    hideDialog: () => void;
}

export const useCategoryStore = create<CategoryStoreState>((set) => ({
    filters: DEFAULT_FILTERS,
    dialog: null,
    setFilters: (patch) => set((state) => ({ filters: { ...state.filters, ...patch, page: 0 } })),
    setPage: (page: number) => set((state) => ({ filters: { ...state.filters, page } })),
    setLimit: (limit: number) => set((state) => ({ filters: { ...state.filters, limit, page: 0 } })),
    resetFilters: () => set({ filters: DEFAULT_FILTERS }),
    openDialog: (dialog: DialogState) => set({ dialog }),
    hideDialog: () => set({ dialog: null }),
}));
