
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.jsx';

import NoteController from '../../controllers/NoteController';
import NotebookController from '../../controllers/NotebookController';
import FolderController from '../../controllers/FolderController';
import TagController from '../../controllers/TagController';

import SearchBar from '../../components/SearchBar';
import NoteCard from '../../components/NoteCard';
import NoteEditor from '../../components/NoteEditor';
import NoteTagsSelector from '../../components/NoteTagsSelector';

function Notes() {
    const { user } = useAuth();

    const [notas, setNotas] = useState([]);
    const [cuadernos, setCuadernos] = useState([]);
    const [carpetas, setCarpetas] = useState([]);
    const [etiquetasPorNota, setEtiquetasPorNota] = useState({});
    const [notaActual, setNotaActual] = useState(null);

    const [titulo, setTitulo] = useState('');
    const [contenido, setContenido] = useState('');
    const [cuadernoId, setCuadernoId] = useState('');
    const [carpetaId, setCarpetaId] = useState('');

    const [busqueda, setBusqueda] = useState('');
    const [etiquetasSeleccionadas, setEtiquetasSeleccionadas] = useState([]);

    const [cargando, setCargando] = useState(true);
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState('');

    // Cargar notas
    const cargarNotas = async () => {
        if (!user?.id) return;

        try {
            setCargando(true);

            const resultado = await NoteController.obtenerTodas(user.id);
            const lista = resultado || [];
            setNotas(lista);
            const mapa = await TagController.obtenerParaNotas(
                user.id,
                lista.map(nota => nota.id)
            );
            setEtiquetasPorNota(mapa || {});
        } catch (err) {
            console.error(err);
            setError('No se pudieron cargar las notas.');
        } finally {
            setCargando(false);
        }
    };

    // Cargar cuadernos y notas iniciales
    useEffect(() => {
        let activo = true;

        async function cargarIniciales() {
            if (!user?.id) return;

            try {
                const [resultadoNotas, resultadoCuadernos, resultadoCarpetas] =
                    await Promise.all([
                        NoteController.obtenerTodas(user.id),
                        NotebookController.obtenerTodos(user.id),
                        FolderController.obtenerTodas(user.id)
                    ]);

                const mapaEtiquetas = await TagController.obtenerParaNotas(
                    user.id,
                    (resultadoNotas || []).map(nota => nota.id)
                );

                if (activo) {
                    setNotas(resultadoNotas || []);
                    setCuadernos(resultadoCuadernos || []);
                    setCarpetas(resultadoCarpetas || []);
                    setEtiquetasPorNota(mapaEtiquetas || {});
                }
            } catch (err) {
                console.error(err);

                if (activo) {
                    setError('No se pudieron cargar los datos.');
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarIniciales();

        return () => {
            activo = false;
        };
    }, [user?.id]);

    // Limpiar editor
    const limpiarEditor = () => {
        setNotaActual(null);
        setTitulo('');
        setContenido('');
        setCuadernoId('');
        setCarpetaId('');
        setEtiquetasSeleccionadas([]);
        setError('');
    };

    // Seleccionar una nota
    const seleccionarNota = async (nota) => {
        setNotaActual(nota);
        setTitulo(nota.titulo || '');
        setContenido(nota.contenido || '');
        setCuadernoId(nota.cuaderno_id || '');
        setCarpetaId(nota.carpeta_id || '');
        setError('');

        try {
            const etiquetas = await TagController.obtenerPorNota(
                nota.id,
                user.id
            );

            setEtiquetasSeleccionadas(
                (etiquetas || []).map(etiqueta => etiqueta.id)
            );
        } catch (err) {
            console.error('Error al cargar etiquetas:', err);
            setEtiquetasSeleccionadas([]);
        }
    };

    // Crear o actualizar nota
    const guardarNota = async (e) => {
        e.preventDefault();

        if (!user?.id) return;

        if (!titulo.trim() && !contenido.trim()) {
            setError('Escribe un título o contenido para guardar la nota.');
            return;
        }

        try {
            setGuardando(true);
            setError('');

            const datos = {
                titulo: titulo.trim(),
                contenido: contenido,
                usuario_id: user.id,
                cuaderno_id: cuadernoId || null,
                carpeta_id: carpetaId || null
            };

            let notaGuardada;

            if (notaActual) {
                notaGuardada = await NoteController.actualizar(
                    notaActual.id,
                    user.id,
                    datos
                );
            } else {
                notaGuardada = await NoteController.crear(
                    user.id,
                    datos
                );
            }

            let errorEtiquetas = '';

            try {
                await TagController.sincronizarNota(
                    notaGuardada.id,
                    user.id,
                    etiquetasSeleccionadas
                );
            } catch (error) {
                console.error('Error al guardar las etiquetas:', error);

                errorEtiquetas =
                    `La nota se guardó, pero las etiquetas no se pudieron actualizar: ${error.message}`;
            }

            limpiarEditor();
            await cargarNotas();

            if (errorEtiquetas) {
                setError(errorEtiquetas);
            }

        } catch (err) {
            console.error(err);
            setError(err.message || 'No se pudo guardar la nota.');
        } finally {
            setGuardando(false);
        }
    };

    // Marcar o quitar favorita
    const cambiarFavorita = async (nota) => {
        try {
            await NoteController.cambiarFavorita(
                nota.id,
                user.id,
                !nota.es_favorita
            );

            await cargarNotas();
        } catch (err) {
            console.error(err);
            setError('No se pudo actualizar la nota.');
        }
    };

    // Archivar nota
    const archivarNota = async (nota) => {
        try {
            await NoteController.archivar(nota.id, user.id);

            if (notaActual?.id === nota.id) {
                limpiarEditor();
            }

            await cargarNotas();
        } catch (err) {
            console.error(err);
            setError('No se pudo archivar la nota.');
        }
    };

    // Enviar nota a papelera
    const eliminarNota = async (nota) => {
        const confirmar = window.confirm(
            '¿Estás seguro de enviar esta nota a la papelera?'
        );

        if (!confirmar) return;

        try {
            await NoteController.eliminar(nota.id, user.id);

            if (notaActual?.id === nota.id) {
                limpiarEditor();
            }

            await cargarNotas();
        } catch (err) {
            console.error(err);
            setError('No se pudo eliminar la nota.');
        }
    };

    // Filtrar notas
    const notasFiltradas = notas.filter(nota => {
        const texto = busqueda.toLowerCase();

        return (
            (nota.titulo || '').toLowerCase().includes(texto) ||
            (nota.contenido || '').toLowerCase().includes(texto)
        );
    });

    return (
        <main className="notes-page">

            <div className="notes-toolbar">
                <div>
                    <h2>Mis notas</h2>
                    <p>Organiza tus ideas y pensamientos.</p>
                </div>

                <button
                    type="button"
                    className="button-primary"
                    onClick={limpiarEditor}
                >
                    + Nueva nota
                </button>
            </div>

            {error && (
                <div className="notes-error">
                    {error}
                </div>
            )}

            <div className="notes-workspace">

                {/* COLUMNA IZQUIERDA: LISTADO */}
                <section className="notes-list">

                    <SearchBar
                        value={busqueda}
                        onChange={setBusqueda}
                        placeholder="Buscar notas..."
                    />

                    {cargando ? (
                        <p className="notes-message">
                            Cargando notas...
                        </p>
                    ) : notasFiltradas.length === 0 ? (
                        <div className="notes-empty">
                            <h3>No hay notas</h3>
                            <p>
                                Crea una nueva nota para comenzar.
                            </p>
                        </div>
                    ) : (
                        <div className="notes-grid">
                            {notasFiltradas.map(nota => (
                                <NoteCard
                                    key={nota.id}
                                    nota={nota}
                                    cuaderno={cuadernos.find(item => item.id === nota.cuaderno_id)}
                                    carpeta={carpetas.find(item => item.id === nota.carpeta_id)}
                                    etiquetas={etiquetasPorNota[nota.id] || []}
                                    seleccionada={notaActual?.id === nota.id}
                                    onSelect={seleccionarNota}
                                    onFavorite={cambiarFavorita}
                                    onArchive={archivarNota}
                                    onDelete={eliminarNota}
                                />
                            ))}
                        </div>
                    )}

                </section>

                {/* COLUMNA DERECHA: EDITOR */}
                <section className="notes-editor-section">

                    <div className="note-editor-wrapper">

                        <NoteEditor
                            notaActual={notaActual}
                            titulo={titulo}
                            contenido={contenido}
                            setTitulo={setTitulo}
                            setContenido={setContenido}
                            cuadernos={cuadernos}
                            carpetas={carpetas}
                            cuadernoId={cuadernoId}
                            setCuadernoId={setCuadernoId}
                            carpetaId={carpetaId}
                            setCarpetaId={setCarpetaId}
                            onSubmit={guardarNota}
                            onClear={limpiarEditor}
                            guardando={guardando}
                        />

                        <NoteTagsSelector
                            notaId={notaActual?.id}
                            etiquetasSeleccionadas={etiquetasSeleccionadas}
                            onChange={setEtiquetasSeleccionadas}
                        />

                    </div>

                </section>

            </div>
        </main>
    );
}

export default Notes;
