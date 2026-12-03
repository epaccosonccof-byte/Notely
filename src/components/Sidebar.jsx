import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import AuthController from '../controllers/AuthController';

function Sidebar() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const cerrarSesion = async () => {
        try {
            await AuthController.cerrarSesion();
            navigate('/login');
        } catch (error) {
            console.error('Error al cerrar sesión:', error.message);
        }
    };

    const enlaces = [
        {
            titulo: 'GENERAL',
            items: [
                { nombre: 'Inicio', ruta: '/dashboard', icono: '⌂' },
                { nombre: 'Todas las notas', ruta: '/notes', icono: '▤' },
                { nombre: 'Favoritas', ruta: '/favorites', icono: '☆' },
                { nombre: 'Archivadas', ruta: '/archived', icono: '▣' },
                { nombre: 'Papelera', ruta: '/trash', icono: '▥' }
            ]
        },
        {
            titulo: 'ORGANIZACIÓN',
            items: [
                { nombre: 'Cuadernos', ruta: '/notebooks', icono: '▧' },
                { nombre: 'Carpetas', ruta: '/folders', icono: '▰' },
                { nombre: 'Etiquetas', ruta: '/tags', icono: '◇' }
            ]
        },
        {
            titulo: 'PREFERENCIAS',
            items: [
                { nombre: 'Configuración', ruta: '/settings', icono: '⚙' }
            ]
        }
    ];

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="brand-icon">N</div>
                <h2>notely</h2>
            </div>

            <nav className="sidebar-nav">

                {enlaces.map((grupo) => (
                    <div className="sidebar-group" key={grupo.titulo}>

                        <p className="sidebar-label">
                            {grupo.titulo}
                        </p>

                        {grupo.items.map((item) => (
                            <NavLink
                                key={item.ruta}
                                to={item.ruta}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <span className="sidebar-icon">
                                    {item.icono}
                                </span>

                                <span className="sidebar-text">{item.nombre}</span>
                            </NavLink>
                        ))}

                    </div>
                ))}

            </nav>

            <div className="sidebar-footer">

                <div className="sidebar-user">
                    <div className="sidebar-avatar">
                        {(user?.email?.[0] || 'U').toUpperCase()}
                    </div>

                    <div className="sidebar-user-info">
                        <strong>Mi cuenta</strong>
                        <span>{user?.email || 'Usuario'}</span>
                    </div>
                </div>

                <button
                    className="sidebar-logout"
                    onClick={cerrarSesion}
                >
                    <span aria-hidden="true">↪</span>
                    Cerrar sesión
                </button>

            </div>

        </aside>
    );
}

export default Sidebar;