import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth.jsx';

function ProtectedRoute() {

    const { user, loading } = useAuth();

    if (loading) {
        return <p>Cargando sesión...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;