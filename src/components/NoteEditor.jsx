function NoteEditor({
    notaActual,
    titulo,
    contenido,
    setTitulo,
    setContenido,
    cuadernos = [],
    carpetas = [],
    cuadernoId,
    setCuadernoId,
    carpetaId,
    setCarpetaId,
    onSubmit,
    onClear,
    guardando
}) {
    return (
        <form className="note-editor" onSubmit={onSubmit}>
            <div className="note-editor-heading">
                <h2>{notaActual ? 'Editar nota' : 'Nueva nota'}</h2>
                <button type="button" className="editor-close" onClick={onClear} title="Limpiar editor" aria-label="Limpiar editor">×</button>
            </div>

            <input
                className="editor-title"
                type="text"
                value={titulo}
                onChange={e => setTitulo(e.target.value)}
                placeholder="Título de tu nota"
                maxLength={150}
            />

            <div className="editor-group-selectors">
                <div className="editor-notebook-selector">
                    <label htmlFor="cuaderno-nota">Cuaderno</label>
                    <select id="cuaderno-nota" value={cuadernoId || ''} onChange={e => setCuadernoId(e.target.value)}>
                        <option value="">Sin cuaderno</option>
                        {cuadernos.map(item => <option key={item.id} value={item.id}>{item.nombre}</option>)}
                    </select>
                    {cuadernos.length === 0 && <small>Crea un cuaderno desde Organización.</small>}
                </div>

                <div className="editor-notebook-selector">
                    <label htmlFor="carpeta-nota">Carpeta</label>
                    <select id="carpeta-nota" value={carpetaId || ''} onChange={e => setCarpetaId(e.target.value)}>
                        <option value="">Sin carpeta</option>
                        {carpetas.map(item => <option key={item.id} value={item.id}>{item.nombre}</option>)}
                    </select>
                    {carpetas.length === 0 && <small>Crea una carpeta desde Organización.</small>}
                </div>
            </div>

            <textarea
                className="editor-content"
                value={contenido}
                onChange={e => setContenido(e.target.value)}
                placeholder="Empieza a escribir tus ideas..."
            />

            <div className="note-editor-footer">
                <span>{contenido.length} caracteres</span>
                <button type="submit" className="primary-button" disabled={guardando}>
                    {guardando ? 'Guardando...' : 'Guardar nota'}
                </button>
            </div>
        </form>
    );
}

export default NoteEditor;
