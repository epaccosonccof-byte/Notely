import { useAuth } from '../../hooks/useAuth.jsx';

function Settings() {
    const { user } = useAuth();

    const nombre = user?.user_metadata?.nombre ||
        user?.user_metadata?.full_name ||
        'Usuario';

    return (
        <div className="settings-page">
            <div>
                <h2>Configuración</h2>
                <p className="header-subtitle">
                    Consulta la información de tu cuenta.
                </p>
            </div>

            <section className="settings-card">
                <h2>Información de la cuenta</h2>

                <div className="settings-row">
                    <span>Nombre</span>
                    <strong>{nombre}</strong>
                </div>

                <div className="settings-row">
                    <span>Correo electrónico</span>
                    <strong>{user?.email || 'No disponible'}</strong>
                </div>

                <div className="settings-row">
                    <span>Identificador de usuario</span>
                    <strong>{user?.id || 'No disponible'}</strong>
                </div>

                <div className="settings-row">
                    <span>Cuenta creada</span>
                    <strong>
                        {user?.created_at
                            ? new Date(user.created_at).toLocaleDateString()
                            : 'No disponible'}
                    </strong>
                </div>
            </section>
        </div>
    );
}

export default Settings;
