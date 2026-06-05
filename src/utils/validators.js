// src/utils/validators.js

export const validators = {
    // 🔧 REGLA DE NEGOCIO (ALGORITMO OVERLAP): El proyecto inicial carecía de validación de colisiones de agenda.
    // Para qué sirve: Evita que se dupliquen reservas en la misma sala en intervalos cruzados.
    checkOverlap(allReservations, spaceId, date, startTime, endTime) {
        return allReservations.some(res => {
            return (
                res.spaceId === spaceId &&
                res.date === date &&
                res.status !== 'Cancelled' && res.status !== 'Rejected' && // Se ignoran cancelaciones previas
                ((startTime >= res.startTime && startTime < res.endTime) || // Choque de entrada interno
                 (endTime > res.startTime && endTime <= res.endTime) ||     // Choque de salida interno
                 (startTime <= res.startTime && endTime >= res.endTime))    // La solicitud absorbe a una reserva previa
            );
        });
    }
};