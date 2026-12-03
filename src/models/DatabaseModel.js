import { supabase } from '../config/supabase';

class DatabaseModel {
    static async obtenerPerfil(usuarioId) {
        const { data, error } = await supabase
            .from('perfiles')
            .select('*')
            .eq('id', usuarioId)
            .single();

        if (error) throw error;
        return data;
    }

    static async actualizarPerfil(usuarioId, datos) {
        const { data, error } = await supabase
            .from('perfiles')
            .update({
                ...datos,
                updated_at: new Date().toISOString()
            })
            .eq('id', usuarioId)
            .select()
            .single();

        if (error) throw error;
        return data;
    }

    static async obtenerResumen(usuarioId) {
        const tablas = ['notas', 'cuadernos', 'carpetas', 'etiquetas'];

        const resultados = await Promise.all(
            tablas.map(async (tabla) => {
                const { count, error } = await supabase
                    .from(tabla)
                    .select('*', { count: 'exact', head: true })
                    .eq('usuario_id', usuarioId);

                if (error) throw error;

                return [tabla, count ?? 0];
            })
        );

        return Object.fromEntries(resultados);
    }
}

export default DatabaseModel;