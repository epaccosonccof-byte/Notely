
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';

function CollectionManager({
    controller,
    titulo,
    descripcion,
    nombreElemento,
    icono,
    mostrarColor = false,
    rutaDetalle = ''
}) {
    const { user } = useAuth();
    const usuarioId = user?.id;
    const navigate = useNavigate();

    const [elementos, setElementos] = useState([]);
    const [nombre, setNombre] = useState('');
    const [color, setColor] = useState('#557c68');
    const [elementoActual, setElementoActual] = useState(null);

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [eliminando, setEliminando] = useState(null);
    const [error, setError] = useState('');

    // Reconocer los dos nombres utilizados por los controladores.
    const obtenerElementos = useCallback(async () => {
        if (!usuarioId) return [];

        const metodo =
            controller?.obtenerTodos || controller?.obtenerTodas;

        if (typeof metodo !== 'function') {
            throw new Error(
                `El controlador de ${nombreElemento} no tiene los métodos obtenerTodos ni obtenerTodas.`
            );
        }

        return await metodo.call(controller, usuarioId);
    }, [controller, usuarioId, nombreElemento]);

    // Cargar elementos inicialmente.
    useEffect(() => {
        let activo = true;

        async function cargarIniciales() {
            if (!user?.id) {
                setElementos([]);
                setCargando(false);
                return;
            }

            try {
                setCargando(true);
                setError('');

                const resultado = await obtenerElementos();

                if (activo) {
                    setElementos(Array.isArray(resultado) ? resultado : []);
                }
            } catch (err) {
                console.error(`Error cargando ${nombreElemento}:`, err);

                if (activo) {
                    setError(err.message || 'No se pudieron cargar los datos.');
                }
            } finally {
                if (activo) setCargando(false);
            }
        }

        cargarIniciales();

        return () => {
            activo = false;
        };
    }, [obtenerElementos, nombreElemento, user?.id]);

    // Actualizar la lista.
    const cargarElementos = useCallback(async () => {
        if (!user?.id) return;

        try {
            setCargando(true);
            setError('');

            const resultado = await obtenerElementos();

            setElementos(Array.isArray(resultado) ? resultado : []);
        } catch (err) {
            console.error(`Error cargando ${nombreElemento}:`, err);
            setError(err.message || 'No se pudieron cargar los datos.');
        } finally {
            setCargando(false);
        }
    }, [user?.id, obtenerElementos, nombreElemento]);

    // Limpiar formulario.
    function limpiarFormulario() {
        setNombre('');
        setColor('#557c68');
        setElementoActual(null);
    }

    // Crear o actualizar elemento.
    async function guardarElemento(e) {
        e.preventDefault();

        if (!user?.id) {
            setError('Tu sesión ha caducado. Inicia sesión nuevamente.');
            return;
        }

        if (!nombre.trim()) {
            setError(`Escribe el nombre de la ${nombreElemento}.`);
            return;
        }

        try {
            setGuardando(true);
            setError('');

            const datos = {
                nombre: nombre.trim(),
                ...(mostrarColor ? { color } : {})
            };

            if (elementoActual) {
                await controller.actualizar(
                    elementoActual.id,
                    user.id,
                    datos
                );
            } else {
                await controller.crear(user.id, datos);
            }

            limpiarFormulario();
            await cargarElementos();
        } catch (err) {
            console.error('Error guardando elemento:', err);
            setError(err.message || 'No se pudo guardar.');
        } finally {
            setGuardando(false);
        }
    }

    // Editar elemento.
    function editarElemento(elemento) {
        setElementoActual(elemento);
        setNombre(elemento.nombre || '');
        setColor(elemento.color || '#557c68');
        setError('');
    }

    // Cancelar edición.
    function cancelarEdicion() {
        limpiarFormulario();
        setError('');
    }

    // Eliminar elemento.
    async function eliminarElemento(elemento) {
        const confirmar = window.confirm(
            `¿Deseas eliminar "${elemento.nombre}"?`
        );

        if (!confirmar) return;

        try {
            setEliminando(elemento.id);
            setError('');

            await controller.eliminar(elemento.id, user.id);

            if (elementoActual?.id === elemento.id) {
                limpiarFormulario();
            }

            await cargarElementos();
        } catch (err) {
            console.error('Error eliminando elemento:', err);
            setError(err.message || 'No se pudo eliminar.');
        } finally {
            setEliminando(null);
        }
    }

    return (
        <div className="collection-page">
            <div className="collection-heading">
                <div>
                    <span className="collection-icon">{icono}</span>
                    <h2>{titulo}</h2>
                    <p>{descripcion}</p>
                </div>
            </div>

            {error && (
                <div className="form-error" role="alert">
                    {error}
                </div>
            )}

            <form className="collection-form" onSubmit={guardarElemento}>
                <div className="collection-form-title">
                    {elementoActual
                        ? `Editar ${nombreElemento}`
                        : `Crear ${nombreElemento}`}
                </div>

                <input
                    type="text"
                    value={nombre}
                    onChange={e => setNombre(e.target.value)}
                    placeholder={`Nombre de ${nombreElemento}`}
                    maxLength={100}
                    required
                />

                {mostrarColor && (
                    <label className="collection-color-field">
                        Color
                        <input
                            type="color"
                            value={color}
                            onChange={e => setColor(e.target.value)}
                            aria-label="Color de la etiqueta"
                        />
                    </label>
                )}

                <div className="collection-form-actions">
                    {elementoActual && (
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={cancelarEdicion}
                            disabled={guardando}
                        >
                            Cancelar
                        </button>
                    )}

                    <button
                        type="submit"
                        className="primary-button"
                        disabled={guardando}
                    >
                        {guardando
                            ? 'Guardando...'
                            : elementoActual
                                ? 'Guardar cambios'
                                : 'Crear'}
                    </button>
                </div>
            </form>

            <div className="collection-list-heading">
                <h3>Mis {titulo.toLowerCase()}</h3>
                <span>{elementos.length} elementos</span>
            </div>

            {cargando ? (
                <p className="empty-message">Cargando...</p>
            ) : elementos.length === 0 ? (
                <div className="dashboard-empty">
                    <div className="empty-icon">{icono}</div>
                    <h3>Aún no tienes {titulo.toLowerCase()}</h3>
                    <p>
                        Crea tu primer elemento para comenzar a organizar
                        tus notas.
                    </p>
                </div>
            ) : (
                <div className="collection-grid">
                    {elementos.map(elemento => (
                        <article
                            className="collection-card"
                            key={elemento.id}
                        >
                            <div
                                className="collection-card-icon"
                                style={mostrarColor ? {
                                    backgroundColor: `${elemento.color || '#557c68'}20`,
                                    color: elemento.color || '#557c68'
                                } : undefined}
                            >
                                {icono}
                            </div>

                            <div className="collection-card-info">
                                <button
                                    type="button"
                                    className="collection-open-link"
                                    onClick={() => rutaDetalle && navigate(`${rutaDetalle}/${elemento.id}`)}
                                >
                                    {elemento.nombre}
                                </button>
                                <p>
                                    Creado el{' '}
                                    {elemento.created_at
                                        ? new Date(elemento.created_at).toLocaleDateString()
                                        : '—'}
                                </p>
                            </div>

                            <div className="collection-card-actions">
                                {rutaDetalle && (
                                    <button
                                        type="button"
                                        onClick={() => navigate(`${rutaDetalle}/${elemento.id}`)}
                                        title="Ver notas agrupadas"
                                        aria-label={`Ver notas de ${elemento.nombre}`}
                                    >
                                        →
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => editarElemento(elemento)}
                                    title="Editar"
                                    aria-label={`Editar ${elemento.nombre}`}
                                >
                                    ✎
                                </button>

                                <button
                                    type="button"
                                    onClick={() => eliminarElemento(elemento)}
                                    title="Eliminar"
                                    aria-label={`Eliminar ${elemento.nombre}`}
                                    disabled={eliminando === elemento.id}
                                >
                                    {eliminando === elemento.id ? '…' : '×'}
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default CollectionManager;
