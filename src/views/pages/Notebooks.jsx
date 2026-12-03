import CollectionManager from '../../components/CollectionManager';
import NotebookController from '../../controllers/NotebookController';

function Notebooks() {
    return (
        <CollectionManager
            controller={NotebookController}
            titulo="Cuadernos"
            descripcion="Agrupa tus notas por asignaturas, proyectos o temas."
            nombreElemento="cuaderno"
            icono="▥"
            rutaDetalle="/notebooks"
        />
    );
}

export default Notebooks;