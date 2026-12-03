import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthController from '../../controllers/AuthController';

function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        nombre: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        setMensaje('');
        setLoading(true);

        try {
            const data = await AuthController.registrar(form);

            if (data.session) {
                navigate('/dashboard', { replace: true });
            } else {
                setMensaje('Cuenta creada. Revisa tu correo para confirmar el registro.');
            }
        } catch (err) {
            setError(err.message || 'No se pudo crear la cuenta.');
        } finally {
            setLoading(false);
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
                    <h1>Crear cuenta</h1>
                    <p>Comienza a organizar tus ideas con Notely.</p>
                </div>

                {error && <div className="auth-error" role="alert">{error}</div>}
                {mensaje && <div className="auth-success" role="status">{mensaje}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="auth-field">
                        <label htmlFor="nombre">Nombre</label>
                        <input
                            id="nombre"
                            type="text"
                            name="nombre"
                            value={form.nombre}
                            onChange={handleChange}
                            placeholder="Tu nombre"
                            autoComplete="name"
                            maxLength={100}
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="email">Correo electrónico</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="correo@ejemplo.com"
                            autoComplete="email"
                            required
                        />
                    </div>

                    <div className="auth-field">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Mínimo 8 caracteres"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                    </div>

                    <button className="auth-submit" type="submit" disabled={loading}>
                        {loading ? 'Creando cuenta...' : 'Registrarme'}
                    </button>
                </form>

                <div className="auth-footer">
                    ¿Ya tienes cuenta?
                    <Link to="/login"> Inicia sesión</Link>
                </div>
            </section>

            <footer className="auth-copyright">
                © 2026 Notely. Organiza tus ideas.
            </footer>
        </main>
    );
}

export default Register;
