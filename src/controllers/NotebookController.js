import NotebookModel from '../models/NotebookModel';

class NotebookController {
    static async obtenerTodos(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        return await NotebookModel.obtenerTodos(usuarioId);
    }

    static async crear(usuarioId, datos) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        if (!datos.nombre?.trim()) {
            throw new Error('El nombre del cuaderno es obligatorio');
        }

        return await NotebookModel.crear({
            ...datos,
            usuario_id: usuarioId,
            nombre: datos.nombre.trim()
        });
    }

    static async actualizar(id, usuarioId, datos) {
        if (!id || !usuarioId) {
            throw new Error('Faltan datos del cuaderno');
        }

        if (datos.nombre !== undefined && !datos.nombre.trim()) {
            throw new Error('El nombre no puede estar vacío');
        }

        return await NotebookModel.actualizar(id, usuarioId, datos);
    }

    static async eliminar(id, usuarioId) {
        if (!id || !usuarioId) {
            throw new Error('No se puede eliminar el cuaderno');
        }

        return await NotebookModel.eliminar(id, usuarioId);
    }
}

export default NotebookController;