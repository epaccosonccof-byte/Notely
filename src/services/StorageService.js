import { supabase } from '../config/supabase';

const BUCKET = 'notely-attachments';

class StorageService {
    static async subir(usuarioId, notaId, archivo) {
        const extension = archivo.name.split('.').pop();
        const nombreUnico = `${crypto.randomUUID()}.${extension}`;

        const ruta = `${usuarioId}/${notaId}/${nombreUnico}`;

        const { data, error } = await supabase.storage
            .from(BUCKET)
            .upload(ruta, archivo, {
                cacheControl: '3600',
                upsert: false
            });

        if (error) throw error;

        return {
            ruta: data.path,
            nombre: archivo.name,
            tipo: archivo.type,
            tamano: archivo.size
        };
    }

    static async eliminar(ruta) {
        const { error } = await supabase.storage
            .from(BUCKET)
            .remove([ruta]);

        if (error) throw error;

        return true;
    }

    static obtenerUrl(ruta) {
        const { data } = supabase.storage
            .from(BUCKET)
            .getPublicUrl(ruta);

        return data.publicUrl;
    }
}

export default StorageService;