import { supabase } from '../config/supabase';

class AttachmentModel {
    static async obtenerPorNota(notaId, usuarioId) {
        const { data, error } = await supabase
            .from('archivos_adjuntos')
            .select('*')
            .eq('nota_id', notaId)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return data;
    }

    static async crear(datos) {
        const { data, error } = await supabase
            .from('archivos_adjuntos')
            .insert(datos)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async eliminar(id, usuarioId) {
        const { error } = await supabase
            .from('archivos_adjuntos')
            .delete()
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }
}

export default AttachmentModel;