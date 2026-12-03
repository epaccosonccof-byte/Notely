import FolderModel from '../models/FolderModel';

class FolderController {
    static async obtenerTodas(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        return await FolderModel.obtenerTodas(usuarioId);
    }

    static async crear(usuarioId, datos) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        if (!datos.nombre?.trim()) {
            throw new Error('El nombre de la carpeta es obligatorio');
        }

        return await FolderModel.crear({
            ...datos,
            usuario_id: usuarioId,
            nombre: datos.nombre.trim()
        });
    }

    static async actualizar(id, usuarioId, datos) {
        if (!id || !usuarioId) {
            throw new Error('Faltan datos de la carpeta');
        }

        return await FolderModel.actualizar(id, usuarioId, datos);
    }

    static async eliminar(id, usuarioId) {
        if (!id || !usuarioId) {
            throw new Error('No se puede eliminar la carpeta');
        }

        return await FolderModel.eliminar(id, usuarioId);
    }
}

export default FolderController;