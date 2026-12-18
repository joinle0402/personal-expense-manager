import { create } from 'zustand';

export interface LayoutState {
    activeMenu: string | null;
    sidebarOpen: boolean;
    setActiveMenu: (activeMenu: string) => void;
    toggleSidebar: () => void;
}

export const useLayoutStore = create<LayoutState>((set) => ({
    activeMenu: 'overview',
    sidebarOpen: true,
    setActiveMenu: (activeMenu: string) => set({ activeMenu }),
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));
