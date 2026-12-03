import CollectionManager from '../../components/CollectionManager';
import TagController from '../../controllers/TagController';

function Tags() {
    return (
        <CollectionManager
            controller={TagController}
            titulo="Etiquetas"
            descripcion="Clasifica tus notas por categorías y temas."
            nombreElemento="etiqueta"
            icono="◇"
            rutaDetalle="/tags"
            mostrarColor
        />
    );
}

export default Tags;
