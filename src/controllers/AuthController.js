import AuthModel from '../models/AuthModel';

class AuthController {

    static async registrar(datos) {

        const { nombre, email, password } = datos;

        if (!nombre || !email || !password) {
            throw new Error('Todos los campos son obligatorios');
        }

        if (password.length < 8) {
            throw new Error('La contraseña debe tener al menos 8 caracteres');
        }

        return await AuthModel.registrar(
            nombre.trim(),
            email.trim(),
            password
        );
    }

    static async iniciarSesion(datos) {

        const { email, password } = datos;

        if (!email || !password) {
            throw new Error('Ingresa tu correo y contraseña');
        }

        return await AuthModel.iniciarSesion(
            email.trim(),
            password
        );
    }

    static async cerrarSesion() {

        return await AuthModel.cerrarSesion();
    }

}

export default AuthController;