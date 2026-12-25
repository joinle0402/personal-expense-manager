import type { StateCreator } from 'zustand';

export interface PaginationState {
    page: number;
    limit: number;
}

export interface ListFilterSlice<F extends object> {
    filters: F & PaginationState;
    setFilters: (patch: Partial<F>) => void;
    setPage: (page: number) => void;
    setLimit: (limit: number) => void;
    resetFilters: () => void;
}

export function createListFilterSlice<F extends object>(defaultFilters: F, defaultLimit = 10): StateCreator<ListFilterSlice<F>> {
    const initialFilters = { ...defaultFilters, page: 0, limit: defaultLimit };
    return (set) => ({
        filters: initialFilters,
        setFilters: (patch: Partial<F>) => set((state: ListFilterSlice<F>) => ({ filters: { ...state.filters, ...patch, page: 0 } })),
        setPage: (page: number) => set((state: ListFilterSlice<F>) => ({ filters: { ...state.filters, page } })),
        setLimit: (limit: number) => set((state: ListFilterSlice<F>) => ({ filters: { ...state.filters, limit, page: 0 } })),
        resetFilters: () => set({ filters: initialFilters }),
    });
}
