import NotesCollection from '../../components/NotesCollection';

function Favorites() {
    return (
        <NotesCollection
            tipo="favoritas"
            titulo="Notas favoritas"
            descripcion="Aquí encontrarás las notas que has marcado como favoritas."
        />
    );
}

export default Favorites;