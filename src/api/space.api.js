// src/api/spaces.api.js
const BASE_URL = 'http://localhost:3000';

export const spacesApi = {
    // Para qué sirve: Abstrae el consumo de los espacios de trabajo configurados en la plataforma.
    // Por qué se hace: Alimenta dinámicamente el selector del formulario evitando hardcodear salas en el HTML.
    async getAll() {
        const response = await fetch(`${BASE_URL}/spaces`);
        if (!response.ok) throw new Error('Error al cargar espacios');
        return await response.json();
    }
};