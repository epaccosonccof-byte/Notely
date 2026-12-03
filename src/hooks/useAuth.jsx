import {
    createContext,
    useContext,
    useEffect,
    useState
} from 'react';

import { supabase } from '../config/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let activo = true;

        // Escuchar primero para no perder un cambio de sesión durante la carga inicial.
        const {
            data: { subscription }
        } = supabase.auth.onAuthStateChange((_evento, session) => {
            if (!activo) return;

            setUser(session?.user ?? null);
            setLoading(false);
        });

        async function cargarSesion() {
            try {
                const { data, error } = await supabase.auth.getSession();

                if (error) throw error;

                if (activo) {
                    setUser(data.session?.user ?? null);
                }
            } catch (error) {
                console.error('No se pudo recuperar la sesión:', error.message);
                if (activo) setUser(null);
            } finally {
                if (activo) setLoading(false);
            }
        }

        cargarSesion();

        return () => {
            activo = false;
            subscription.unsubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    return useContext(AuthContext);
}
