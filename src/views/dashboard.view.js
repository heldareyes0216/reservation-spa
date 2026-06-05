// src/views/dashboard.view.js
import { navbarComponent } from '../components/navbar.component.js';
import { myReservationsView } from './myReservations.view.js';
import { adminReservationsView } from './adminReservations.view.js';
import { storageService } from '../services/storage.service.js';
import { spacesApi } from '../api/spaces.api.js';
import { reservationsApi } from '../api/reservations.api.js';
import { validators } from '../utils/validators.js';

export const dashboardView = async (container) => {
    const user = storageService.get('user_session');

    // 🔧 ARREGLO DE ERROR BASE (RENDIMIENTO): El starter hacía llamados en cascada bloqueando el hilo.
    // Por qué se corrigió: Usamos Promise.all para procesar paralelamente las llamadas asíncronas HTTP.
    const [allSpaces, allReservations] = await Promise.all([
        spacesApi.getAll(),
        reservationsApi.getAll()
    ]);

    // 🔧 REGLA DE NEGOCIO (FILTRADO): Los usuarios estándar solo ven lo que les pertenece por su ID de sesión.
    const displayReservations = user.role === 'admin'
        ? allReservations
        : allReservations.filter(r => r.userId === user.id);

    container.innerHTML = `
        <div class="min-h-screen bg-slate-50 flex flex-col">
            ${navbarComponent(user)}
            <main class="flex-1 p-8" id="dashboard-content-area"></main>
        </div>
    `;

    const contentArea = document.getElementById('dashboard-content-area');

    // Carga modular dinámica de layouts según rol
    if (user.role === 'admin') {
        contentArea.innerHTML = adminReservationsView(displayReservations, allSpaces, user);
    } else {
        contentArea.innerHTML = myReservationsView(displayReservations, allSpaces, user);
    }

    // Evento de Logout
    document.getElementById('btn-logout').addEventListener('click', () => {
        storageService.clear();
        window.location.hash = '#/login';
    });

    // Evento exclusivo para envío de formularios de usuarios estándar
    const resForm = document.getElementById('form-reservation');
    if (resForm) {
        resForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const spaceId = document.getElementById('res-space').value;
            const date = document.getElementById('res-date').value;
            const startTime = document.getElementById('res-start').value;
            const endTime = document.getElementById('res-end').value;
            const reason = document.getElementById('res-reason').value.trim();

            if (startTime >= endTime) {
                alert('La hora de inicio debe ser anterior a la hora de salida.');
                return;
            }

            // 🔧 REGLA DE NEGOCIO PRINCIPAL: Intercepción para chequeo de solapamientos horarios en la base.
            const hasConflict = validators.checkOverlap(allReservations, spaceId, date, startTime, endTime);
            if (hasConflict) {
                alert('⚠️ Conflicto detectado: El espacio ya se encuentra reservado en el rango de horario seleccionado.');
                return;
            }

            const payload = {
                userId: user.id,
                userName: user.name,
                spaceId,
                date,
                startTime,
                endTime,
                reason,
                status: 'Pending'
            };

            await reservationsApi.create(payload);
            alert('Reservación registrada con éxito.');
            dashboardView(container); // Recarga controlada de la SPA para actualizar tablas de forma reactiva
        });
    }

    // 🔧 ARREGLO DE ERROR BASE (PERFORMANCE): Escuchar eventos iterando cada botón consume excesiva memoria.
    // Por qué se corrigió: Aplicamos delegación de eventos capturando el clic en el nodo raíz de la vista.
    container.addEventListener('click', async (e) => {
        const action = e.target.dataset.action;
        const id = e.target.dataset.id;

        if (!action || !id) return;

        if (action === 'approve' && user.role === 'admin') {
            await reservationsApi.update(id, { status: 'Approved' });
        } else if (action === 'reject' && user.role === 'admin') {
            await reservationsApi.update(id, { status: 'Rejected' });
        } else if (action === 'cancel') {
            await reservationsApi.update(id, { status: 'Cancelled' });
        } else if (action === 'delete' && user.role === 'admin') {
            if (confirm('¿Confirmas la eliminación permanente de este registro?')) {
                await reservationsApi.delete(id);
            }
        }

        dashboardView(container); // Actualización instantánea del DOM de la SPA
    });
};