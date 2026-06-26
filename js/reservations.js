const Reservations = {
    init: () => {
        // Renderizar Formulario de Creación
        document.getElementById('reservation-form-container').innerHTML = `
            <div class="card shadow-sm p-4">
                <h5 class="card-title mb-3 fw-bold text-success">Nueva Reservación</h5>
                <form onsubmit="Reservations.handleSubmit(event)">
                    <div class="mb-3">
                        <label class="form-label fw-semibold">ID de Habitación</label>
                        <input type="number" id="resCuartoId" class="form-control" required placeholder="Ej. 1">
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Fecha de Entrada</label>
                        <input type="date" id="resFechaInicio" class="form-control" required>
                    </div>
                    <div class="mb-3">
                        <label class="form-label fw-semibold">Fecha de Salida</label>
                        <input type="date" id="resFechaFin" class="form-control" required>
                    </div>
                    <button type="submit" class="btn btn-success w-100 fw-bold">Generar Reservación</button>
                </form>
            </div>
        `;

        // Renderizar Historial de Reservas
        document.getElementById('reservations-table-container').innerHTML = `
            <div class="card shadow-sm p-4">
                <h5 class="card-title mb-3 fw-bold text-info">Historial y Control de Reservaciones</h5>
                <div class="table-responsive">
                    <table class="table table-hover align-middle">
                        <thead>
                            <tr>
                                <th>Folio</th>
                                <th>Habitación</th>
                                <th>Entrada</th>
                                <th>Salida</th>
                                <th>Total</th>
                                <th>Estatus</th>
                                <th>Acción</th>
                            </tr>
                        </thead>
                        <tbody id="reservations-tbody"></tbody>
                    </table>
                </div>
            </div>
        `;
        Reservations.loadData();
    },

    loadData: () => {
        fetch(`${API_BASE_URL}/reservaciones`, {
            headers: { 'Authorization': sessionStorage.getItem('authHeader') }
        })
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('reservations-tbody');
            tbody.innerHTML = '';
            data.forEach(reserva => {
                const esActiva = reserva.estado === 'CONFIRMADA';
                const badgeClass = esActiva ? 'bg-success' : 'bg-danger';
                const accionBtn = esActiva 
                    ? `<button class="btn btn-outline-danger btn-sm" onclick="Reservations.cancel(${reserva.id})">Cancelar</button>`
                    : `<span class="text-muted">-</span>`;

                tbody.innerHTML += `
                    <tr>
                        <td><strong>#${reserva.id}</strong></td>
                        <td>Cuarto ${reserva.idCuarto}</td>
                        <td>${reserva.fechaInicio}</td>
                        <td>${reserva.fechaFin}</td>
                        <td class="text-success fw-bold">$${reserva.costoTotal}</td>
                        <td><span class="badge ${badgeClass}">${reserva.estado}</span></td>
                        <td>${accionBtn}</td>
                    </tr>
                `;
            });
        });
    },

    handleSubmit: (event) => {
        event.preventDefault();
        const payload = {
            idCuarto: parseInt(document.getElementById('resCuartoId').value),
            fechaInicio: document.getElementById('resFechaInicio').value,
            fechaFin: document.getElementById('resFechaFin').value
        };

        fetch(`${API_BASE_URL}/reservaciones`, {
            method: 'POST',
            headers: {
                'Authorization': sessionStorage.getItem('authHeader'),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        })
        .then(res => {
            if (res.ok) {
                alert('¡Reservación creada exitosamente!');
                Reservations.init();
                Rooms.loadData();
            } else {
                return res.json().then(err => { alert(`Validación: ${err.message || 'Error en fechas'}`); });
            }
        });
    },

    cancel: (id) => {
        if (confirm('¿Confirmas la cancelación de esta reservación?')) {
            fetch(`${API_BASE_URL}/reservaciones/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': sessionStorage.getItem('authHeader') }
            })
            .then(res => {
                if (res.ok) {
                    alert('Reservación cancelada.');
                    Reservations.loadData();
                    Rooms.loadData();
                }
            });
        }
    }
};