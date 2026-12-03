import NotesCollection from '../../components/NotesCollection';

function Archived() {
    return (
        <NotesCollection
            tipo="archivadas"
            titulo="Notas archivadas"
            descripcion="Consulta y recupera las notas que has archivado."
        />
    );
}

export default Archived;