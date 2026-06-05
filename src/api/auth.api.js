// src/api/auth.api.js
const BASE_URL = 'http://localhost:3000';

export const authApi = {
    // 🔧 ARREGLO DE ERROR BASE (AUTENTICACIÓN): La plantilla simulaba las credenciales con un objeto estático.
    // Para qué sirve: Conecta el flujo de login con la base de datos real del json-server (db.json).
    // Por qué se hace: Permite filtrar dinámicamente mediante queries HTTP los campos email y password,
    // retornando el perfil correspondiente con su respectivo rol de acceso ('admin' o 'user').
    async login(email, password) {
        const response = await fetch(`${BASE_URL}/users?email=${email}&password=${password}`);
        if (!response.ok) throw new Error('Error en el servidor de autenticación');
        const users = await response.json();
        return users.length > 0 ? users[0] : null;
    }
};