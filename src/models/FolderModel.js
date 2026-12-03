import { supabase } from '../config/supabase';

class FolderModel {
    static async obtenerTodas(usuarioId) {
        const { data, error } = await supabase
            .from('carpetas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    static async crear(datos) {
        const { data, error } = await supabase
            .from('carpetas')
            .insert(datos)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async actualizar(id, usuarioId, datos) {
        const { data, error } = await supabase
            .from('carpetas')
            .update({
                ...datos,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async eliminar(id, usuarioId) {
        const { error } = await supabase
            .from('carpetas')
            .delete()
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }
}

export default FolderModel;