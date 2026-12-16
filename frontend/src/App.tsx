import { BrowserRouter, Route, Routes, Navigate } from 'react-router';
import { GuestRoute, LoginPage, ProtectedRoute, RegisterPage } from '@/features/auth';
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage.tsx';

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<GuestRoute />}>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                </Route>
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardPage />} />
                </Route>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
