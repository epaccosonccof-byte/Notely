import ReminderModel from '../models/ReminderModel';

class ReminderController {
    static async obtenerTodos(usuarioId) {
        if (!usuarioId) throw new Error('Usuario no identificado');

        return await ReminderModel.obtenerTodos(usuarioId);
    }

    static async crear(usuarioId, datos) {
        if (!usuarioId) throw new Error('Usuario no identificado');
        if (!datos.fecha_recordatorio) {
            throw new Error('Debes indicar la fecha del recordatorio');
        }

        return await ReminderModel.crear({
            ...datos,
            usuario_id: usuarioId
        });
    }

    static async actualizar(id, usuarioId, datos) {
        if (!id || !usuarioId) {
            throw new Error('Faltan datos del recordatorio');
        }

        return await ReminderModel.actualizar(id, usuarioId, datos);
    }

    static async eliminar(id, usuarioId) {
        if (!id || !usuarioId) {
            throw new Error('No se puede eliminar el recordatorio');
        }

        return await ReminderModel.eliminar(id, usuarioId);
    }
}

export default ReminderController;