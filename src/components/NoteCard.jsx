import { Link } from 'react-router-dom';

function NoteCard({
    nota,
    cuaderno,
    carpeta,
    etiquetas = [],
    seleccionada,
    onSelect,
    onFavorite,
    onArchive,
    onDelete
}) {
    return (
        <article
            className={`note-card ${seleccionada ? 'selected' : ''}`}
            style={{ backgroundColor: nota.color || '#ffffff' }}
            onClick={() => onSelect(nota)}
            tabIndex={0}
            role="button"
            aria-pressed={Boolean(seleccionada)}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(nota);
                }
            }}
        >
            <div className="note-card-top">
                <h3>{nota.titulo || 'Sin título'}</h3>
                <button
                    type="button"
                    className="icon-button favorite-button"
                    title={nota.es_favorita ? 'Quitar de favoritas' : 'Marcar favorita'}
                    aria-label={nota.es_favorita ? 'Quitar de favoritas' : 'Marcar favorita'}
                    onClick={e => { e.stopPropagation(); onFavorite(nota); }}
                >
                    {nota.es_favorita ? '★' : '☆'}
                </button>
            </div>

            <p className="note-card-description">{nota.contenido || 'Sin contenido'}</p>

            {(cuaderno || carpeta || etiquetas.length > 0) && (
                <div className="note-card-groups" onClick={e => e.stopPropagation()}>
                    {cuaderno && (
                        <Link className="note-group-chip" to={`/notebooks/${cuaderno.id}`} title="Ver cuaderno">
                            <span>▧</span>{cuaderno.nombre}
                        </Link>
                    )}
                    {carpeta && (
                        <Link className="note-group-chip" to={`/folders/${carpeta.id}`} title="Ver carpeta">
                            <span>▰</span>{carpeta.nombre}
                        </Link>
                    )}
                    {etiquetas.map(etiqueta => (
                        <Link
                            className="note-tag-chip"
                            key={etiqueta.id}
                            to={`/tags/${etiqueta.id}`}
                            style={{ '--tag-color': etiqueta.color || '#557c68' }}
                            title="Ver etiqueta"
                        >
                            {etiqueta.nombre}
                        </Link>
                    ))}
                </div>
            )}

            <div className="note-card-bottom">
                <span>{nota.updated_at ? new Date(nota.updated_at).toLocaleDateString() : 'Nueva nota'}</span>
                <div className="note-card-menu">
                    <button type="button" title="Archivar" aria-label="Archivar nota" onClick={e => { e.stopPropagation(); onArchive(nota); }}>↗</button>
                    <button type="button" title="Eliminar" aria-label="Enviar nota a papelera" onClick={e => { e.stopPropagation(); onDelete(nota); }}>×</button>
                </div>
            </div>
        </article>
    );
}

export default NoteCard;
