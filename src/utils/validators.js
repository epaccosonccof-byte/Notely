class Validators {
    static requerido(valor) {
        return valor !== null &&
            valor !== undefined &&
            String(valor).trim() !== '';
    }

    static email(valor) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    }

    static password(valor) {
        return typeof valor === 'string' && valor.length >= 8;
    }

    static longitud(valor, minimo, maximo) {
        return (
            typeof valor === 'string' &&
            valor.length >= minimo &&
            valor.length <= maximo
        );
    }

    static archivo(archivo, limiteMB = 10) {
        if (!archivo) return false;

        return archivo.size <= limiteMB * 1024 * 1024;
    }
}

export default Validators;