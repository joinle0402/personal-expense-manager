import type { StateCreator } from 'zustand';

export interface FormSlice<M extends string, T> {
    form: { mode: M; target: T | null } | null;
    openForm: (mode: M, target?: T | null) => void;
    hideForm: () => void;
}

export function createFormSlice<M extends string, T>(): StateCreator<FormSlice<M, T>> {
    return (set) => ({
        form: null,
        openForm: (mode, target = null) => set({ form: { mode, target } }),
        hideForm: () => set({ form: null }),
    });
}
