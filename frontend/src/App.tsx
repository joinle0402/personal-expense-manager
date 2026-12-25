import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { GuestRoute, LoginPage, ProtectedRoute, RegisterPage } from '@/features/auth';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage.tsx';
import { DashboardLayout } from '@/features/dashboard/components/DashboardLayout.tsx';
import { UsersPage } from '@/features/dashboard/pages/UsersPage.tsx';
import { CategoryPage } from '@/features/categories/pages/CategoryPage.tsx';
import ComingSoonPage from '@/shared/pages/ComingSoonPage.tsx';
import NotFoundPage from '@/shared/pages/NotFoundPage.tsx';
import { AccountTypePage } from '@/features/account-types/pages/AccountTypePage.tsx';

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
                        <Route path="categories" element={<CategoryPage />} />
                        <Route path="account-types" element={<AccountTypePage />} />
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
