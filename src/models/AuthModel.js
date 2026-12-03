
import { supabase } from '../config/supabase';

class AuthModel {

    // REGISTRAR USUARIO
    static async registrar(nombre, email, password) {

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    nombre
                }
            }
        });

        if (error) throw error;

        return data;
    }

    // INICIAR SESION
    static async iniciarSesion(email, password) {

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) throw error;

        return data;
    }

    // CERRAR SESION
    static async cerrarSesion() {

        const { error } = await supabase.auth.signOut();

        if (error) throw error;

        return true;
    }

    // OBTENER SESION ACTUAL
    static async obtenerSesion() {

        const { data, error } = await supabase.auth.getSession();

        if (error) throw error;

        return data.session;
    }

    // ESCUCHAR CAMBIOS DE SESION
    static escucharSesion(callback) {

        const { data } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                callback(session);
            }
        );

        return data.subscription;
    }
}

export default AuthModel;
