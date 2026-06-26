const Rooms = {
    init: () => {
        document.getElementById('rooms-table-container').innerHTML = `
            <div class="card shadow-sm p-4">
                <h5 class="card-title mb-3 fw-bold text-secondary">Catálogo de Habitaciones Disponibles</h5>
                <div class="table-responsive">
                    <table class="table table-striped table-hover align-middle">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Número</th>
                                <th>Tipo</th>
                                <th>Camas</th>
                                <th>Precio p/Noche</th>
                            </tr>
                        </thead>
                        <tbody id="rooms-tbody">
                            <tr><td colspan="5" class="text-center text-muted">Cargando catálogo...</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        Rooms.loadData();
    },

    loadData: () => {
        fetch(`${API_BASE_URL}/cuartos`, {
            headers: { 'Authorization': sessionStorage.getItem('authHeader') }
        })
        .then(res => res.json())
        .then(data => {
            const tbody = document.getElementById('rooms-tbody');
            tbody.innerHTML = '';
            data.forEach(cuarto => {
                if (cuarto.disponible) {
                    tbody.innerHTML += `
                        <tr>
                            <td><span class="badge bg-light text-dark">ID: ${cuarto.id}</span></td>
                            <td class="fw-bold">${cuarto.numero}</td>
                            <td>${cuarto.tipo}</td>
                            <td>${cuarto.numeroCamas} camas</td>
                            <td class="text-primary fw-semibold">$${cuarto.precio} MXN</td>
                        </tr>
                    `;
                }
            });
        });
    }
};