// src/services/storage.service.js

export const storageService = {
    // 🔧 ARREGLO DE ERROR BASE (PERSISTENCIA): El proyecto inicial usaba llamadas directas a 
    // localStorage dispersas en múltiples archivos con llaves diferentes ('user', 'session').
    // Para qué sirve: Centraliza la persistencia en formato JSON bajo una única clave uniforme,
    // garantizando que el estado de la sesión de los usuarios y administradores se sincronice sin fallos.
    
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error(`Error leyendo localStorage en la clave ${key}:`, error);
            return null;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error guardando en localStorage en la clave ${key}:`, error);
        }
    },

    clear() {
        localStorage.clear();
    }
};