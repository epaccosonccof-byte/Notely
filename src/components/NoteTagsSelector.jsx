import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import TagController from '../controllers/TagController';

function NoteTagsSelector({ etiquetasSeleccionadas, onChange }) {
    const { user } = useAuth();

    const [etiquetas, setEtiquetas] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarEtiquetas = async () => {
            if (!user?.id) return;

            try {
                setCargando(true);

                const resultado = await TagController.obtenerTodos(user.id);
                setEtiquetas(resultado || []);
            } catch (error) {
                console.error('Error al cargar etiquetas:', error.message);
            } finally {
                setCargando(false);
            }
        };

        cargarEtiquetas();
    }, [user?.id]);

    const cambiarEtiqueta = (id) => {
        const seleccionadas = etiquetasSeleccionadas || [];

        const nuevas = seleccionadas.includes(id)
            ? seleccionadas.filter(item => item !== id)
            : [...seleccionadas, id];

        onChange(nuevas);
    };

    if (cargando) {
        return <p>Cargando etiquetas...</p>;
    }

    return (
        <div className="note-tags-selector">

            <div className="note-tags-heading">
                <label>Etiquetas</label>
                <span>Selecciona una o varias para clasificar tu nota</span>
            </div>

            {etiquetas.length === 0 ? (
                <p className="note-tags-empty">
                    Primero crea etiquetas en la sección Etiquetas.
                </p>
            ) : (
                <div className="note-tags-options">
                    {etiquetas.map(etiqueta => {
                        const seleccionada =
                            (etiquetasSeleccionadas || []).includes(etiqueta.id);

                        return (
                            <button
                                type="button"
                                key={etiqueta.id}
                                className={`note-tag-option ${seleccionada ? 'selected' : ''}`}
                                style={{
                                    '--tag-color': etiqueta.color || '#557c68'
                                }}
                                onClick={() => cambiarEtiqueta(etiqueta.id)}
                            >
                                <span className="note-tag-dot"></span>
                                {etiqueta.nombre}
                                {seleccionada && <span>✓</span>}
                            </button>
                        );
                    })}
                </div>
            )}

            <p className="note-tags-hint">
                Las etiquetas seleccionadas se guardan junto con la nota.
            </p>

        </div>
    );
}

export default NoteTagsSelector;