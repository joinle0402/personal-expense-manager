import { BrowserRouter, Route, Routes, Navigate } from 'react-router';
import { GuestRoute, LoginPage, ProtectedRoute, RegisterPage } from '@/features/auth';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage.tsx';
import { DashboardLayout } from '@/features/dashboard/components/DashboardLayout.tsx';
import { UsersPage } from '@/features/dashboard/pages/UsersPage.tsx';
import { CategoriesPage } from '@/features/categories/pages/CategoriesPage.tsx';
import ComingSoonPage from '@/shared/pages/ComingSoonPage.tsx';
import NotFoundPage from '@/shared/pages/NotFoundPage.tsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<GuestRoute />}>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Route>
                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>
                        <Route path="users" element={<UsersPage />} />
                        <Route path="categories" element={<CategoriesPage />} />
                        <Route path="dashboard" element={<DashboardPage />} />
                        <Route path="reports" element={<ComingSoonPage />} />
                        <Route path="settings" element={<ComingSoonPage />} />
                        <Route path="transactions" element={<ComingSoonPage />} />
                        <Route path="goals" element={<ComingSoonPage />} />
                        <Route path="budget" element={<ComingSoonPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Route>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
