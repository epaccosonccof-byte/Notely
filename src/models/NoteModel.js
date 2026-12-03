import { supabase } from '../config/supabase';

class NoteModel {

    // TODAS LAS NOTAS
    static async obtenerTodas(usuarioId) {
        const { data, error } = await supabase
            .from('notas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .eq('esta_eliminada', false)
            .eq('esta_archivada', false)
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    // NOTAS FAVORITAS
    static async obtenerFavoritas(usuarioId) {
        const { data, error } = await supabase
            .from('notas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .eq('es_favorita', true)
            .eq('esta_eliminada', false)
            .eq('esta_archivada', false)
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    // NOTAS ARCHIVADAS
    static async obtenerArchivadas(usuarioId) {
        const { data, error } = await supabase
            .from('notas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .eq('esta_archivada', true)
            .eq('esta_eliminada', false)
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    // PAPELERA
    static async obtenerPapelera(usuarioId) {
        const { data, error } = await supabase
            .from('notas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .eq('esta_eliminada', true)
            .order('updated_at', { ascending: false });

        if (error) throw error;
        return data;
    }

    // CREAR NOTA
    static async crear(datos) {
        const { data, error } = await supabase
            .from('notas')
            .insert([datos])
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    // ACTUALIZAR NOTA
    static async actualizar(id, usuarioId, datos) {
        const { data, error } = await supabase
            .from('notas')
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

    // ENVIAR A PAPELERA
    static async eliminar(id, usuarioId) {
        const { error } = await supabase
            .from('notas')
            .update({
                esta_eliminada: true,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }

    // CAMBIAR FAVORITA
    static async cambiarFavorita(id, usuarioId, favorita) {
        const { data, error } = await supabase
            .from('notas')
            .update({
                es_favorita: favorita,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    // ARCHIVAR
    static async archivar(id, usuarioId) {
        const { error } = await supabase
            .from('notas')
            .update({
                esta_archivada: true,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }

    // DESARCHIVAR
    static async desarchivar(id, usuarioId) {
        const { error } = await supabase
            .from('notas')
            .update({
                esta_archivada: false,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }

    // RESTAURAR DE PAPELERA
    static async restaurar(id, usuarioId) {
        const { error } = await supabase
            .from('notas')
            .update({
                esta_eliminada: false,
                updated_at: new Date().toISOString()
            })
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }

    // ELIMINAR DEFINITIVAMENTE
    static async eliminarDefinitivamente(id, usuarioId) {
        const { error } = await supabase
            .from('notas')
            .delete()
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }
}

export default NoteModel;