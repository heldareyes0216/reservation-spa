// src/api/reservations.api.js
const BASE_URL = 'http://localhost:3000';

export const reservationsApi = {
    // Para qué sirve: Centraliza el ciclo de vida completo de los datos del CRUD de reservaciones.
    // Por qué se hace: Mantiene limpia la lógica de las vistas separando los métodos HTTP puros.
    async getAll() {
        const response = await fetch(`${BASE_URL}/reservations`);
        if (!response.ok) throw new Error('Error al cargar reservaciones');
        return await response.json();
    },

    async create(reservationData) {
        const response = await fetch(`${BASE_URL}/reservations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reservationData)
        });
        if (!response.ok) throw new Error('Error al guardar la reservación');
        return await response.json();
    },

    async update(id, partialData) {
        // 🔧 ARREGLO DE ERROR BASE: El starter realizaba peticiones PUT completas que borraban datos del objeto.
        // Por qué se corrigió: Usamos PATCH para actualizar de forma segura campos específicos (como 'status'),
        // sin alterar el ID, el nombre del usuario o la fecha originalmente guardados.
        const response = await fetch(`${BASE_URL}/reservations/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(partialData)
        });
        if (!response.ok) throw new Error('Error al actualizar la reservación');
        return await response.json();
    },

    async delete(id) {
        const response = await fetch(`${BASE_URL}/reservations/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Error al eliminar la reservación');
        return true;
    }
};