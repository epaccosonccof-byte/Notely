import { Navigate, Outlet } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth.jsx';

function GuestRoute() {

    const { user, loading } = useAuth();

    if (loading) {
        return <p>Cargando...</p>;
    }

    if (user) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
}

export default GuestRoute;