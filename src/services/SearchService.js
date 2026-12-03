class SearchService {
    static buscarNotas(notas, termino) {
        if (!termino?.trim()) {
            return notas;
        }

        const busqueda = termino.toLowerCase().trim();

        return notas.filter((nota) => {
            const titulo = nota.titulo || '';
            const contenido = nota.contenido || '';

            return (
                titulo.toLowerCase().includes(busqueda) ||
                contenido.toLowerCase().includes(busqueda)
            );
        });
    }

    static buscarPorFavoritas(notas) {
        return notas.filter((nota) => nota.es_favorita);
    }

    static buscarPorFecha(notas, fecha) {
        return notas.filter((nota) => {
            return nota.created_at?.startsWith(fecha);
        });
    }
}

export default SearchService;