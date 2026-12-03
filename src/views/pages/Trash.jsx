import NotesCollection from '../../components/NotesCollection';

function Trash() {
    return (
        <NotesCollection
            tipo="papelera"
            titulo="Papelera"
            descripcion="Puedes restaurar tus notas o eliminarlas definitivamente."
        />
    );
}

export default Trash;