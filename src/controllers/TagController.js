import TagModel from '../models/TagModel';

class TagController {

    static async obtenerTodos(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        return await TagModel.obtenerTodos(usuarioId);
    }

    static async crear(usuarioId, datos) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        const nombre = datos.nombre?.trim();

        if (!nombre) {
            throw new Error('El nombre de la etiqueta es obligatorio');
        }

        return await TagModel.crear({
            usuario_id: usuarioId,
            nombre,
            color: datos.color || '#557c68'
        });
    }

    static async actualizar(id, usuarioId, datos) {
        if (!id || !usuarioId) {
            throw new Error('Faltan datos para actualizar');
        }

        const nombre = datos.nombre?.trim();

        if (!nombre) {
            throw new Error('El nombre de la etiqueta es obligatorio');
        }

        return await TagModel.actualizar(id, usuarioId, {
            nombre,
            color: datos.color || '#557c68'
        });
    }

    static async eliminar(id, usuarioId) {
        if (!id || !usuarioId) {
            throw new Error('No se puede eliminar la etiqueta');
        }

        return await TagModel.eliminar(id, usuarioId);
    }

    static async obtenerPorNota(notaId, usuarioId) {
        if (!notaId || !usuarioId) {
            throw new Error('Faltan datos de la nota');
        }

        return await TagModel.obtenerPorNota(notaId, usuarioId);
    }

    static async asignarNota(notaId, etiquetaId, usuarioId) {
        if (!notaId || !etiquetaId || !usuarioId) {
            throw new Error('Faltan datos para asignar la etiqueta');
        }

        return await TagModel.asignarNota(
            notaId,
            etiquetaId,
            usuarioId
        );
    }

    static async quitarNota(notaId, etiquetaId, usuarioId) {
        if (!notaId || !etiquetaId || !usuarioId) {
            throw new Error('Faltan datos para quitar la etiqueta');
        }

        return await TagModel.quitarNota(
            notaId,
            etiquetaId,
            usuarioId
        );
    }


    static async obtenerParaNotas(usuarioId, notasIds) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        return await TagModel.obtenerParaNotas(usuarioId, notasIds);
    }

    static async sincronizarNota(notaId, usuarioId, etiquetasIds) {
        if (!notaId || !usuarioId) {
            throw new Error('Faltan datos para actualizar las etiquetas');
        }

        return await TagModel.sincronizarNota(
            notaId,
            usuarioId,
            etiquetasIds
        );
    }
}

export default TagController;