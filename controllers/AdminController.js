/**
 * AdminController.js
 * (Controlador de Frontend para el Dashboard y Formularios)
 * Combina la lógica de navegación con la validación de la Vista #8.
 */
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // --- Control del Sidebar (Toggle) ---
    const sidebarToggleOpen = document.getElementById('sidebarToggle');
    const sidebarToggleClose = document.getElementById('sidebarToggleClose');
    const wrapper = document.getElementById('wrapper');

    const toggleSidebar = (e) => {
        if (e) e.preventDefault();
        if (wrapper) {
            wrapper.classList.toggle('toggled'); 
        }
    };
    
    if (sidebarToggleOpen) {
        sidebarToggleOpen.addEventListener('click', toggleSidebar);
    }
    if (sidebarToggleClose) {
        sidebarToggleClose.addEventListener('click', toggleSidebar);
    }


    // --- Control de Vistas (Renderizado Condicional) ---
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const contentPanels = document.querySelectorAll('.dashboard-panel');
    const defaultView = 'dashboard'; 

    const handleViewChange = (targetId) => {
        contentPanels.forEach(panel => {
            panel.classList.add('d-none');
        });
        sidebarLinks.forEach(link => {
            link.classList.remove('active');
        });

        const targetPanel = document.querySelector(`[data-id="${targetId}"]`);
        const targetLink = document.querySelector(`.sidebar-link[data-target="${targetId}"]`);

        if (targetPanel) {
            targetPanel.classList.remove('d-none');
        }
        if (targetLink) {
            targetLink.classList.add('active');
        }
        
        if (window.innerWidth < 992) {
             wrapper.classList.remove('toggled'); 
        }

        console.log(`[AdminController] Renderizando vista: ${targetId}`);
    };

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            handleViewChange(target);
        });
    });

    handleViewChange(defaultView);
    
    
    // =================================================================
    // >>> LÓGICA ESPECÍFICA DE LA VISTA #8: FORMULARIO DE RESERVA <<<
    // =================================================================
    
    const form = document.querySelector('#crear-reserva-view .needs-validation');
    const emailInput = document.getElementById('contact_email');
    const nameInput = document.getElementById('contact_name');
    const phoneInput = document.getElementById('contact_phone');
    const arrivalDateInput = document.getElementById('arrival_date');

    // 1. Lógica: Autocompletado (Simulación)
    const fetchUserData = (email) => {
        // SIMULACIÓN DE RESPUESTA DUMMY (En producción, esto sería una llamada AJAX)
        if (email === 'juan.perez@example.com') {
            return { name: 'Juan Pérez García', phone: '600112233' };
        }
        return null;
    };

    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const email = this.value.trim();
            if (email) {
                const userData = fetchUserData(email);
                if (userData) {
                    nameInput.value = userData.name;
                    phoneInput.value = userData.phone;
                } else {
                    // Solo limpia si no es el email 'juan.perez@example.com' 
                    // y los campos NO tienen un valor ingresado por el usuario
                    if (nameInput.value === '' && phoneInput.value === '') {
                         nameInput.value = '';
                         phoneInput.value = '';
                    }
                }
            }
        });
    }

    // 2. Lógica: Validación de Fecha Futura
    const validateFutureDate = () => {
        if (!arrivalDateInput) return;
        const today = new Date().toISOString().split('T')[0];
        if (arrivalDateInput.value < today) {
            arrivalDateInput.setCustomValidity("La fecha de llegada no puede ser en el pasado.");
        } else {
            arrivalDateInput.setCustomValidity("");
        }
    };

    if (arrivalDateInput) {
        arrivalDateInput.addEventListener('change', validateFutureDate);
    }

    // 3. Validación Final de Bootstrap
    if (form) {
        form.addEventListener('submit', function (event) {
            validateFutureDate(); 
            
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }

            form.classList.add('was-validated');

            if (form.checkValidity()) {
                console.log('Formulario válido. Enviando datos...');
            }
        }, false);
    }
});