import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import NoteController from '../controllers/NoteController';
import NotebookController from '../controllers/NotebookController';
import FolderController from '../controllers/FolderController';
import TagController from '../controllers/TagController';

function CollectionDetail({ tipo, titulo, icono }) {
    const { id } = useParams();
    const { user } = useAuth();
    const [elemento, setElemento] = useState(null);
    const [notas, setNotas] = useState([]);
    const [cuadernos, setCuadernos] = useState([]);
    const [carpetas, setCarpetas] = useState([]);
    const [etiquetasPorNota, setEtiquetasPorNota] = useState({});
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let activo = true;

        async function cargar() {
            if (!user?.id) return;
            setCargando(true);
            setError('');

            try {
                const [todasNotas, todosCuadernos, todasCarpetas, todasEtiquetas] = await Promise.all([
                    NoteController.obtenerTodas(user.id),
                    NotebookController.obtenerTodos(user.id),
                    FolderController.obtenerTodas(user.id),
                    TagController.obtenerTodos(user.id)
                ]);

                const listaNotas = todasNotas || [];
                const listaCuadernos = todosCuadernos || [];
                const listaCarpetas = todasCarpetas || [];
                const listaEtiquetas = todasEtiquetas || [];

                let seleccionado = null;
                let notasGrupo = [];

                if (tipo === 'cuaderno') {
                    seleccionado = listaCuadernos.find(item => String(item.id) === String(id));
                    notasGrupo = listaNotas.filter(nota => String(nota.cuaderno_id) === String(id));
                } else if (tipo === 'carpeta') {
                    seleccionado = listaCarpetas.find(item => String(item.id) === String(id));
                    notasGrupo = listaNotas.filter(nota => String(nota.carpeta_id) === String(id));
                } else {
                    seleccionado = listaEtiquetas.find(item => String(item.id) === String(id));
                    const mapa = await TagController.obtenerParaNotas(user.id, listaNotas.map(nota => nota.id));
                    notasGrupo = listaNotas.filter(nota => (mapa?.[nota.id] || []).some(tag => String(tag.id) === String(id)));
                    if (activo) setEtiquetasPorNota(mapa || {});
                }

                const idsNotas = notasGrupo.map(nota => nota.id);
                const mapaEtiquetas = await TagController.obtenerParaNotas(user.id, idsNotas);

                if (activo) {
                    setElemento(seleccionado || null);
                    setNotas(notasGrupo);
                    setCuadernos(listaCuadernos);
                    setCarpetas(listaCarpetas);
                    setEtiquetasPorNota(mapaEtiquetas || {});
                    if (!seleccionado) setError(`${titulo.slice(0, -1)} no encontrado.`);
                }
            } catch (err) {
                console.error(err);
                if (activo) setError(err.message || 'No se pudo cargar este grupo.');
            } finally {
                if (activo) setCargando(false);
            }
        }

        cargar();
        return () => { activo = false; };
    }, [user?.id, id, tipo, titulo]);

    return (
        <div className="collection-detail-page">
            <Link className="collection-back-link" to={`/${tipo === 'cuaderno' ? 'notebooks' : tipo === 'carpeta' ? 'folders' : 'tags'}`}>
                ← Volver a {tipo === 'cuaderno' ? 'cuadernos' : tipo === 'carpeta' ? 'carpetas' : 'etiquetas'}
            </Link>

            <header className="collection-detail-heading">
                <div className="collection-icon">{icono}</div>
                <div>
                    <h2>{elemento?.nombre || titulo}</h2>
                    <p>{tipo === 'etiqueta' ? 'Notas clasificadas con esta etiqueta.' : 'Notas agrupadas en este espacio.'}</p>
                </div>
            </header>

            {error && <div className="form-error" role="alert">{error}</div>}

            {cargando ? (
                <p className="empty-message">Cargando notas...</p>
            ) : notas.length === 0 ? (
                <div className="dashboard-empty">
                    <div className="empty-icon">{icono}</div>
                    <h3>Este grupo todavía está vacío</h3>
                    <p>Cuando asignes notas a este {tipo}, aparecerán aquí.</p>
                    <Link className="primary-button" to="/notes">Ir a mis notas</Link>
                </div>
            ) : (
                <>
                    <div className="collection-list-heading">
                        <h3>Notas de {elemento?.nombre || 'este grupo'}</h3>
                        <span>{notas.length} notas</span>
                    </div>
                    <div className="notes-grid collection-detail-grid">
                        {notas.map(nota => (
                            <article className="note-card collection-detail-note" key={nota.id} style={{ backgroundColor: nota.color || '#fff' }}>
                                <div className="note-card-top"><h3>{nota.titulo || 'Sin título'}</h3></div>
                                <p className="note-card-description">{nota.contenido || 'Sin contenido'}</p>
                                <div className="note-card-groups">
                                    {cuadernos.find(item => item.id === nota.cuaderno_id) && (
                                        <Link className="note-group-chip" to={`/notebooks/${nota.cuaderno_id}`}>▧ {cuadernos.find(item => item.id === nota.cuaderno_id).nombre}</Link>
                                    )}
                                    {carpetas.find(item => item.id === nota.carpeta_id) && (
                                        <Link className="note-group-chip" to={`/folders/${nota.carpeta_id}`}>▰ {carpetas.find(item => item.id === nota.carpeta_id).nombre}</Link>
                                    )}
                                    {(etiquetasPorNota[nota.id] || []).map(tag => (
                                        <Link className="note-tag-chip" key={tag.id} to={`/tags/${tag.id}`} style={{ '--tag-color': tag.color || '#557c68' }}>{tag.nombre}</Link>
                                    ))}
                                </div>
                                <div className="note-card-bottom">
                                    <span>{nota.updated_at ? new Date(nota.updated_at).toLocaleDateString() : 'Nueva nota'}</span>
                                    <Link className="note-open-link" to="/notes">Abrir en notas →</Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default CollectionDetail;
