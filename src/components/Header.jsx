import { useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

const titulos = {
    '/dashboard': ['Inicio', 'Tu espacio personal de ideas'],
    '/notes': ['Todas las notas', 'Organiza tus pensamientos'],
    '/favorites': ['Favoritas', 'Tus notas más importantes'],
    '/archived': ['Archivadas', 'Notas guardadas'],
    '/notebooks': ['Cuadernos', 'Organiza tus temas'],
    '/folders': ['Carpetas', 'Organiza tus notas'],
    '/tags': ['Etiquetas', 'Clasifica tus ideas'],
    '/reminders': ['Recordatorios', 'No olvides lo importante'],
    '/trash': ['Papelera', 'Notas eliminadas'],
    '/settings': ['Configuración', 'Administra tu cuenta']
};

function Header() {
    const location = useLocation();
    const { user } = useAuth();

    const [titulo, subtitulo] =
        titulos[location.pathname] ||
        (location.pathname.startsWith('/notebooks/')
            ? ['Cuaderno', 'Notas de este cuaderno']
            : location.pathname.startsWith('/folders/')
                ? ['Carpeta', 'Notas de esta carpeta']
                : location.pathname.startsWith('/tags/')
                    ? ['Etiqueta', 'Notas de esta etiqueta']
                    : ['Notely', 'Tu espacio de trabajo']);

    const inicial = (
        user?.email?.charAt(0) || 'U'
    ).toUpperCase();

    return (
        <header className="app-header">
            <div>
                <h1 className="header-title">{titulo}</h1>
                <p className="header-subtitle">{subtitulo}</p>
            </div>

            <div className="header-profile">
                <div className="profile-avatar">{inicial}</div>
                <span>{user?.email || 'Mi cuenta'}</span>
            </div>
        </header>
    );
}

export default Header;