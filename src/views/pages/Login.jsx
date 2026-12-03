import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthController from '../../controllers/AuthController';

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setCargando(true);
            setError('');

            await AuthController.iniciarSesion({
                email,
                password
            });

            navigate('/dashboard', { replace: true });
        } catch (err) {
            setError(err.message || 'No se pudo iniciar sesión.');
        } finally {
            setCargando(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-card">

                <div className="auth-brand">
                    <div className="auth-logo">N</div>
                    <span>notely</span>
                </div>

                <div className="auth-heading">
                    <h1>Bienvenido de nuevo</h1>
                    <p>
                        Organiza tus ideas y continúa donde lo dejaste.
                    </p>
                </div>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="email">Correo electrónico</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="ejemplo@correo.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Contraseña</label>

                        <div className="password-wrapper">
                            <input
                                id="password"
                                type={mostrarPassword ? 'text' : 'password'}
                                placeholder="Ingresa tu contraseña"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setMostrarPassword(!mostrarPassword)}
                                className="password-toggle"
                            >
                                {mostrarPassword ? 'Ocultar' : 'Mostrar'}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit"
                        disabled={cargando}
                    >
                        {cargando ? 'Ingresando...' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="auth-footer">
                    ¿Todavía no tienes una cuenta?
                    <Link to="/register"> Crear cuenta</Link>
                </div>

            </section>

            <footer className="auth-copyright">
                © 2026 Notely. Organiza tus ideas.
            </footer>
        </main>
    );
}

export default Login;