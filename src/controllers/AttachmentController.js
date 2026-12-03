import StorageService from '../services/StorageService';

class AttachmentController {
    static async subir(usuarioId, notaId, archivo) {
        if (!usuarioId || !notaId) {
            throw new Error('Usuario o nota no identificados');
        }

        if (!archivo) {
            throw new Error('Selecciona un archivo');
        }

        const maximo = 10 * 1024 * 1024;

        if (archivo.size > maximo) {
            throw new Error('El archivo supera el límite de 10 MB');
        }

        return await StorageService.subir(
            usuarioId,
            notaId,
            archivo
        );
    }

    static async eliminar(rutaArchivo) {
        if (!rutaArchivo) {
            throw new Error('No se indicó el archivo');
        }

        return await StorageService.eliminar(rutaArchivo);
    }
}

export default AttachmentController;