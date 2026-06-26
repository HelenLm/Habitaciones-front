const API_BASE_URL = 'http://localhost:8095/api/v1';

document.addEventListener('DOMContentLoaded', () => {
    // Verificar si ya hay credenciales guardadas en la sesión del navegador
    if (sessionStorage.getItem('authHeader')) {
        App.showDashboard();
    } else {
        App.showLogin();
    }
});

const App = {
    showLogin: () => {
        document.getElementById('mainNav').classList.add('d-none');
        document.getElementById('app-content').innerHTML = Auth.renderLogin();
    },

    showDashboard: () => {
        document.getElementById('mainNav').classList.remove('d-none');
        document.getElementById('userDisplay').innerText = `Usuario: ${sessionStorage.getItem('username')}`;
        
        // Renderizamos la estructura del dashboard (Habitaciones + Reservaciones)
        document.getElementById('app-content').innerHTML = `
            <div class="row">
                <div class="col-md-4">
                    <div id="reservation-form-container"></div>
                </div>
                <div class="col-md-8">
                    <div id="rooms-table-container" class="mb-4"></div>
                    <div id="reservations-table-container"></div>
                </div>
            </div>
        `;

        // Mandamos a cargar los datos reales consumiendo los servicios del Back End
        Rooms.init();
        Reservations.init();
    }
};