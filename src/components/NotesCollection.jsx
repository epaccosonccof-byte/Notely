import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import NoteController from '../controllers/NoteController';

const metodosCarga = {
    favoritas: NoteController.obtenerFavoritas,
    archivadas: NoteController.obtenerArchivadas,
    papelera: NoteController.obtenerPapelera
};

function NotesCollection({ tipo, titulo, descripcion }) {
    const { user } = useAuth();

    const [notas, setNotas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    const cargarNotas = async () => {
        if (!user?.id) return;

        try {
            setCargando(true);
            setError('');

            const resultado = await metodosCarga[tipo](user.id);
            setNotas(resultado || []);
        } catch (err) {
            setError(err.message || 'No se pudieron cargar las notas');
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        let activo = true;

        async function cargarIniciales() {
            if (!user?.id) return;

            try {
                const resultado = await metodosCarga[tipo](user.id);
                if (activo) setNotas(resultado || []);
            } catch (err) {
                if (activo) setError(err.message || 'No se pudieron cargar las notas');
            } finally {
                if (activo) setCargando(false);
            }
        }

        cargarIniciales();

        return () => {
            activo = false;
        };
    }, [user?.id, tipo]);

    const quitarFavorita = async (id) => {
        try {
            await NoteController.cambiarFavorita(id, user.id, false);
            await cargarNotas();
        } catch (err) {
            setError(err.message);
        }
    };

    const desarchivar = async (id) => {
        try {
            await NoteController.desarchivar(id, user.id);
            await cargarNotas();
        } catch (err) {
            setError(err.message);
        }
    };

    const restaurar = async (id) => {
        try {
            await NoteController.restaurar(id, user.id);
            await cargarNotas();
        } catch (err) {
            setError(err.message);
        }
    };

    const eliminarDefinitivamente = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de eliminar esta nota definitivamente? Esta acción no se puede deshacer.'
        );

        if (!confirmar) return;

        try {
            await NoteController.eliminarDefinitivamente(id, user.id);
            await cargarNotas();
        } catch (err) {
            setError(err.message);
        }
    };

    const renderizarAcciones = (nota) => {
        if (tipo === 'favoritas') {
            return (
                <button
                    className="note-action-button"
                    onClick={() => quitarFavorita(nota.id)}
                >
                    Quitar de favoritas
                </button>
            );
        }

        if (tipo === 'archivadas') {
            return (
                <button
                    className="note-action-button"
                    onClick={() => desarchivar(nota.id)}
                >
                    Desarchivar
                </button>
            );
        }

        return (
            <>
                <button
                    className="note-action-button"
                    onClick={() => restaurar(nota.id)}
                >
                    Restaurar
                </button>

                <button
                    className="note-action-button danger"
                    onClick={() => eliminarDefinitivamente(nota.id)}
                >
                    Eliminar definitivamente
                </button>
            </>
        );
    };

    return (
        <section className="notes-collection-page">

            <div className="collection-heading">
                <div>
                    <h2>{titulo}</h2>
                    <p>{descripcion}</p>
                </div>

                <span className="notes-total">
                    {notas.length} notas
                </span>
            </div>

            {error && (
                <div className="notes-error">
                    {error}
                </div>
            )}

            {cargando ? (
                <p className="notes-message">Cargando notas...</p>
            ) : notas.length === 0 ? (
                <div className="notes-empty">
                    <span>◇</span>
                    <h3>No hay notas aquí</h3>
                    <p>Cuando tengas notas en esta sección aparecerán aquí.</p>
                </div>
            ) : (
                <div className="notes-collection-grid">
                    {notas.map((nota) => (
                        <article
                            className="notes-collection-card"
                            key={nota.id}
                            style={{ backgroundColor: nota.color || '#ffffff' }}
                        >
                            <div className="notes-collection-content">
                                <h3>{nota.titulo || 'Sin título'}</h3>

                                <p>
                                    {nota.contenido || 'Sin contenido'}
                                </p>
                            </div>

                            <div className="notes-collection-actions">
                                {renderizarAcciones(nota)}
                            </div>
                        </article>
                    ))}
                </div>
            )}

        </section>
    );
}

export default NotesCollection;