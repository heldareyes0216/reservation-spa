// src/main.js
import { router } from './router/router.js';

// 🔧 ARREGLO DE ERROR BASE (CICLO DE VIDA): Invocar el router directamente arrojaba excepciones 'null'
// si los elementos estructurales de index.html no se habían renderizado.
// Para qué sirve: Asegura la inicialización controlada de la SPA una vez cargado el árbol del DOM.
window.addEventListener('DOMContentLoaded', () => {
    router();
});