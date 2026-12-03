import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.jsx';
import NoteController from '../../controllers/NoteController';

function Dashboard() {
    const { user } = useAuth();

    const [notas, setNotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const [fechaReferencia] = useState(() => Date.now());

    useEffect(() => {
        let activo = true;

        async function cargarDatos() {
            if (!user?.id) return;

            try {
                const resultado = await NoteController.obtenerTodas(user.id);
                if (activo) setNotas(resultado || []);
            } catch (error) {
                console.error('Error al cargar notas:', error.message);
                if (activo) {
                    setError('No se pudieron cargar tus notas. Intenta actualizar la página.');
                }
            } finally {
                if (activo) setCargando(false);
            }
        }

        cargarDatos();

        return () => {
            activo = false;
        };
    }, [user?.id]);

    const favoritas = notas.filter(nota => nota.es_favorita);

    const haceSieteDias = fechaReferencia - (7 * 24 * 60 * 60 * 1000);
    const actividadSemanal = notas.filter(nota =>
        new Date(nota.updated_at || nota.created_at || 0).getTime() >= haceSieteDias
    ).length;

    const recientes = [...notas]
        .sort((a, b) =>
            new Date(b.updated_at || 0) - new Date(a.updated_at || 0)
        )
        .slice(0, 4);

    const saludo = new Date().getHours() < 12
        ? 'Buenos días'
        : new Date().getHours() < 19
            ? 'Buenas tardes'
            : 'Buenas noches';

    return (
        <div className="dashboard-page">

            <section className="welcome-section">
                <div>
                    <span className="welcome-label">TU ESPACIO PERSONAL</span>
                    <h2>{saludo}</h2>
                    <p>
                        Aquí tienes un espacio para organizar tus ideas.
                    </p>
                </div>

                <Link to="/notes" className="primary-button">
                    + Crear una nota
                </Link>
            </section>

            {error && <div className="form-error" role="alert">{error}</div>}

            <section className="dashboard-stats">
                <article className="stat-card">
                    <span className="stat-icon">▤</span>
                    <div>
                        <p>Total de notas</p>
                        <h3>{cargando ? '...' : notas.length}</h3>
                    </div>
                </article>

                <article className="stat-card">
                    <span className="stat-icon">☆</span>
                    <div>
                        <p>Favoritas</p>
                        <h3>{cargando ? '...' : favoritas.length}</h3>
                    </div>
                </article>

                <article className="stat-card">
                    <span className="stat-icon">◷</span>
                    <div>
                        <p>Actividad</p>
                        <h3>{cargando ? '...' : actividadSemanal}</h3>
                        <small>Últimos 7 días</small>
                    </div>
                </article>
            </section>

            <section className="dashboard-recent">
                <div className="section-heading">
                    <div>
                        <h2>Notas recientes</h2>
                        <p>Continúa trabajando en tus ideas.</p>
                    </div>

                    <Link to="/notes">Ver todas →</Link>
                </div>

                {cargando ? (
                    <p className="empty-message">Cargando tus notas...</p>
                ) : recientes.length === 0 ? (
                    <div className="dashboard-empty">
                        <div className="empty-icon">✎</div>
                        <h3>Tu espacio está listo</h3>
                        <p>
                            Crea tu primera nota y empieza a organizar tus ideas.
                        </p>
                        <Link to="/notes" className="primary-button">
                            Crear primera nota
                        </Link>
                    </div>
                ) : (
                    <div className="notes-grid">
                        {recientes.map(nota => (
                            <Link
                                to="/notes"
                                className="dashboard-note"
                                key={nota.id}
                                style={{
                                    backgroundColor: nota.color || '#ffffff'
                                }}
                            >
                                <h3>{nota.titulo || 'Sin título'}</h3>
                                <p>
                                    {(nota.contenido || 'Sin contenido')
                                        .slice(0, 110)}
                                </p>
                                <span>
                                    {nota.updated_at
                                        ? new Date(nota.updated_at)
                                            .toLocaleDateString()
                                        : ''}
                                </span>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Dashboard;