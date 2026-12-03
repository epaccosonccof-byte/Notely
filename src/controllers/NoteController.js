import NoteModel from '../models/NoteModel';

class NoteController {

    static async obtenerTodas(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        return await NoteModel.obtenerTodas(usuarioId);
    }

    static async obtenerFavoritas(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        return await NoteModel.obtenerFavoritas(usuarioId);
    }

    static async obtenerArchivadas(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        return await NoteModel.obtenerArchivadas(usuarioId);
    }

    static async obtenerPapelera(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        return await NoteModel.obtenerPapelera(usuarioId);
    }

    static async crear(usuarioId, datos) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        return await NoteModel.crear({
            usuario_id: usuarioId,
            titulo: datos.titulo?.trim() || 'Sin título',
            contenido: datos.contenido || '',
            color: datos.color || '#ffffff',
            cuaderno_id: datos.cuaderno_id || null,
            carpeta_id: datos.carpeta_id || null
        });
    }

    static async actualizar(id, usuarioId, datos) {
        if (!id || !usuarioId) {
            throw new Error('Faltan datos para actualizar la nota');
        }

        return await NoteModel.actualizar(id, usuarioId, {
            titulo: datos.titulo?.trim() || 'Sin título',
            contenido: datos.contenido || '',
            color: datos.color || '#ffffff',
            cuaderno_id: datos.cuaderno_id || null,
            carpeta_id: datos.carpeta_id || null
        });
    }

    static async eliminar(id, usuarioId) {
        if (!id || !usuarioId) throw new Error('No se puede eliminar la nota');
        return await NoteModel.eliminar(id, usuarioId);
    }

    static async cambiarFavorita(id, usuarioId, favorita) {
        if (!id || !usuarioId) throw new Error('No se puede modificar la nota');
        return await NoteModel.cambiarFavorita(id, usuarioId, Boolean(favorita));
    }

    static async archivar(id, usuarioId) {
        if (!id || !usuarioId) throw new Error('No se puede archivar la nota');
        return await NoteModel.archivar(id, usuarioId);
    }

    static async desarchivar(id, usuarioId) {
        if (!id || !usuarioId) throw new Error('No se puede desarchivar la nota');
        return await NoteModel.desarchivar(id, usuarioId);
    }

    static async restaurar(id, usuarioId) {
        if (!id || !usuarioId) throw new Error('No se puede restaurar la nota');
        return await NoteModel.restaurar(id, usuarioId);
    }

    static async eliminarDefinitivamente(id, usuarioId) {
        if (!id || !usuarioId) throw new Error('No se puede eliminar la nota');
        return await NoteModel.eliminarDefinitivamente(id, usuarioId);
    }
}

export default NoteController;