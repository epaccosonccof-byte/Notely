import { supabase } from '../config/supabase';

class TagModel {

    // OBTENER TODAS LAS ETIQUETAS
    static async obtenerTodos(usuarioId) {
        const { data, error } = await supabase
            .from('etiquetas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .order('nombre', { ascending: true });

        if (error) throw error;
        return data;
    }

    // CREAR ETIQUETA
    static async crear(datos) {
        const { data, error } = await supabase
            .from('etiquetas')
            .insert([datos])
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    // ACTUALIZAR ETIQUETA
    static async actualizar(id, usuarioId, datos) {
        const { data, error } = await supabase
            .from('etiquetas')
            .update(datos)
            .eq('id', id)
            .eq('usuario_id', usuarioId)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    // ELIMINAR ETIQUETA
    static async eliminar(id, usuarioId) {
        const { error } = await supabase
            .from('etiquetas')
            .delete()
            .eq('id', id)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }

    // OBTENER ETIQUETAS ASIGNADAS A UNA NOTA
    static async obtenerPorNota(notaId, usuarioId) {
        const { data, error } = await supabase
            .from('nota_etiquetas')
            .select('id, etiqueta_id')
            .eq('nota_id', notaId)
            .eq('usuario_id', usuarioId);

        if (error) throw error;

        if (!data.length) return [];

        const ids = data.map(relacion => relacion.etiqueta_id);

        const { data: etiquetas, error: errorEtiquetas } = await supabase
            .from('etiquetas')
            .select('*')
            .eq('usuario_id', usuarioId)
            .in('id', ids);

        if (errorEtiquetas) throw errorEtiquetas;

        return etiquetas || [];
    }

    // ASIGNAR UNA ETIQUETA A UNA NOTA
    static async asignarNota(notaId, etiquetaId, usuarioId) {
        const { data, error } = await supabase
            .from('nota_etiquetas')
            .insert([{
                nota_id: notaId,
                etiqueta_id: etiquetaId,
                usuario_id: usuarioId
            }])
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    // QUITAR UNA ETIQUETA DE UNA NOTA
    static async quitarNota(notaId, etiquetaId, usuarioId) {
        const { error } = await supabase
            .from('nota_etiquetas')
            .delete()
            .eq('nota_id', notaId)
            .eq('etiqueta_id', etiquetaId)
            .eq('usuario_id', usuarioId);

        if (error) throw error;
        return true;
    }


    // OBTENER ETIQUETAS DE VARIAS NOTAS EN UNA SOLA CONSULTA
    static async obtenerParaNotas(usuarioId, notasIds) {
        if (!notasIds?.length) return {};

        const { data: relaciones, error } = await supabase
            .from('nota_etiquetas')
            .select('nota_id, etiqueta_id')
            .eq('usuario_id', usuarioId)
            .in('nota_id', notasIds);

        if (error) throw error;
        if (!relaciones?.length) return {};

        const idsEtiquetas = [...new Set(relaciones.map(item => item.etiqueta_id))];

        const { data: etiquetas, error: errorEtiquetas } = await supabase
            .from('etiquetas')
            .select('id, nombre, color')
            .eq('usuario_id', usuarioId)
            .in('id', idsEtiquetas);

        if (errorEtiquetas) throw errorEtiquetas;

        const porId = Object.fromEntries((etiquetas || []).map(item => [item.id, item]));
        return relaciones.reduce((resultado, relacion) => {
            if (!resultado[relacion.nota_id]) resultado[relacion.nota_id] = [];
            if (porId[relacion.etiqueta_id]) resultado[relacion.nota_id].push(porId[relacion.etiqueta_id]);
            return resultado;
        }, {});
    }

    // SINCRONIZAR TODAS LAS ETIQUETAS DE UNA NOTA
    static async sincronizarNota(notaId, usuarioId, etiquetasIds) {

        // Comprobar que la nota pertenece al usuario
        const { data: nota, error: errorNota } = await supabase
            .from('notas')
            .select('id')
            .eq('id', notaId)
            .eq('usuario_id', usuarioId)
            .maybeSingle();

        if (errorNota) throw errorNota;
        if (!nota) throw new Error('La nota no existe o no te pertenece');

        // Evitar etiquetas repetidas
        const ids = [...new Set(etiquetasIds || [])];

        // Comprobar que todas las etiquetas pertenecen al usuario
        if (ids.length > 0) {
            const { data: etiquetas, error: errorEtiquetas } = await supabase
                .from('etiquetas')
                .select('id')
                .eq('usuario_id', usuarioId)
                .in('id', ids);

            if (errorEtiquetas) throw errorEtiquetas;

            if (etiquetas.length !== ids.length) {
                throw new Error('Una o más etiquetas no son válidas');
            }
        }

        // Consultar relaciones actuales
        const { data: actuales, error: errorActuales } = await supabase
            .from('nota_etiquetas')
            .select('id, etiqueta_id')
            .eq('nota_id', notaId)
            .eq('usuario_id', usuarioId);

        if (errorActuales) throw errorActuales;

        const actualesIds = actuales.map(item => item.etiqueta_id);

        // Identificar etiquetas que deben quitarse
        const quitar = actuales.filter(
            item => !ids.includes(item.etiqueta_id)
        );

        for (const relacion of quitar) {
            const { error } = await supabase
                .from('nota_etiquetas')
                .delete()
                .eq('id', relacion.id)
                .eq('usuario_id', usuarioId);

            if (error) throw error;
        }

        // Identificar etiquetas nuevas
        const agregar = ids.filter(
            id => !actualesIds.includes(id)
        );

        if (agregar.length > 0) {
            const nuevasRelaciones = agregar.map(etiquetaId => ({
                nota_id: notaId,
                etiqueta_id: etiquetaId,
                usuario_id: usuarioId
            }));

            const { error } = await supabase
                .from('nota_etiquetas')
                .insert(nuevasRelaciones);

            if (error) throw error;
        }

        return true;
    }
}

export default TagModel;