import CollectionManager from '../../components/CollectionManager';
import FolderController from '../../controllers/FolderController';

function Folders() {
    return (
        <CollectionManager
            controller={FolderController}
            titulo="Carpetas"
            descripcion="Organiza tus notas en diferentes espacios."
            nombreElemento="carpeta"
            icono="▰"
            rutaDetalle="/folders"
        />
    );
}

export default Folders;