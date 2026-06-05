// src/router/guards.js
import { storageService } from '../services/storage.service.js';

export const guards = {
    // 🔧 ARREGLO DE ERROR BASE (SEGURIDAD): No existían alcances de bloqueo perimetral en las rutas.
    // Para qué sirve: Evalúa si los tokens de sesión persisten antes de resolver las peticiones del Router.
    // Por qué se hace: Garantiza el cumplimiento de políticas de acceso, protegiendo vistas privadas.
    
    isAuthenticated() {
        const session = storageService.get('user_session');
        return session !== null;
    },

    isAdmin() {
        const session = storageService.get('user_session');
        return session && session.role === 'admin';
    }
};