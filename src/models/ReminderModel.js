import { supabase } from '../config/supabase';

class ReminderModel {
    static async obtenerTodos(usuarioId) {
        const { data, error } = await supabase
            .from('recordatorios')
            .select('*')
            .eq('usuario_id', usuarioId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    static async crear(datos) {
        const { data, error } = await supabase
            .from('recordatorios')
            .insert(datos)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async actualizar(id, usuarioId, datos) {
        const { data, error } = await supabase
            .from('recordatorios')
            .update(datos)
            .eq('id', id)
            .eq('usuario_id', usuarioId)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async eliminar(id, usuarioId) {
        const { error } = await supabase
            .from('recordatorios')
            .delete()
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }
}

export default ReminderModel;