import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from 'react-router-dom';

import { AuthProvider } from '../hooks/useAuth.jsx';

// Páginas de autenticación
import Login from '../views/pages/Login';
import Register from '../views/pages/Register';

// Páginas principales
import Dashboard from '../views/pages/Dashboard';
import Notes from '../views/pages/Notes';
import Settings from '../views/pages/Settings';

// Organización
import Notebooks from '../views/pages/Notebooks';
import Folders from '../views/pages/Folders';
import Tags from '../views/pages/Tags';
import CollectionDetail from '../components/CollectionDetail';

// Gestión de notas
import Favorites from '../views/pages/Favorites';
import Archived from '../views/pages/Archived';
import Trash from '../views/pages/Trash';

// Protección de rutas
import ProtectedRoute from '../components/ProtectedRoute';
import GuestRoute from '../components/GuestRoute';

// Layout
import MainLayout from '../views/layouts/MainLayout';

function AppRouter() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    {/* RUTAS PARA VISITANTES */}
                    <Route element={<GuestRoute />}>
                        <Route
                            path="/login"
                            element={<Login />}
                        />

                        <Route
                            path="/register"
                            element={<Register />}
                        />
                    </Route>

                    {/* RUTAS PARA USUARIOS AUTENTICADOS */}
                    <Route element={<ProtectedRoute />}>
                        <Route element={<MainLayout />}>

                            {/* INICIO */}
                            <Route
                                path="/dashboard"
                                element={<Dashboard />}
                            />

                            {/* NOTAS */}
                            <Route
                                path="/notes"
                                element={<Notes />}
                            />

                            {/* FAVORITAS */}
                            <Route
                                path="/favorites"
                                element={<Favorites />}
                            />

                            {/* ARCHIVADAS */}
                            <Route
                                path="/archived"
                                element={<Archived />}
                            />

                            {/* PAPELERA */}
                            <Route
                                path="/trash"
                                element={<Trash />}
                            />

                            {/* ORGANIZACIÓN */}
                            <Route
                                path="/notebooks"
                                element={<Notebooks />}
                            />

                            <Route
                                path="/folders"
                                element={<Folders />}
                            />

                            <Route
                                path="/tags"
                                element={<Tags />}
                            />

                            <Route
                                path="/notebooks/:id"
                                element={<CollectionDetail tipo="cuaderno" titulo="Cuaderno" icono="▥" />}
                            />

                            <Route
                                path="/folders/:id"
                                element={<CollectionDetail tipo="carpeta" titulo="Carpeta" icono="▰" />}
                            />

                            <Route
                                path="/tags/:id"
                                element={<CollectionDetail tipo="etiqueta" titulo="Etiqueta" icono="◇" />}
                            />

                            {/* CONFIGURACIÓN */}
                            <Route
                                path="/settings"
                                element={<Settings />}
                            />

                        </Route>
                    </Route>

                    {/* REDIRECCIONES */}
                    <Route
                        path="/"
                        element={<Navigate to="/dashboard" replace />}
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/dashboard" replace />}
                    />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default AppRouter;