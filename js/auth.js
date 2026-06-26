const Auth = {
    renderLogin: () => {
        return `
            <div class="row justify-content-center pt-5">
                <div class="col-md-4">
                    <div class="card shadow-lg p-4">
                        <div class="card-body">
                            <h3 class="card-title text-center mb-4 fw-bold text-primary">Iniciar Sesión</h3>
                            <form onsubmit="Auth.handleLogin(event)">
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Usuario</label>
                                    <input type="text" id="username" class="form-control" required placeholder="admin o alumno">
                                </div>
                                <div class="mb-3">
                                    <label class="form-label fw-semibold">Contraseña</label>
                                    <input type="password" id="password" class="form-control" required placeholder="••••••••">
                                </div>
                                <button type="submit" class="btn btn-primary w-100 fw-bold py-2">Ingresar al Sistema</button>
                            </form>
                            <div id="loginError" class="alert alert-danger mt-3 d-none">Credenciales no autorizadas o inválidas.</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    handleLogin: (event) => {
        event.preventDefault();
        const user = document.getElementById('username').value;
        const pass = document.getElementById('password').value;
        
        const hash = btoa(`${user}:${pass}`);
        const authHeader = `Basic ${hash}`;

        // Validamos contra el endpoint de cuartos
        fetch(`${API_BASE_URL}/cuartos`, {
            headers: { 'Authorization': authHeader }
        })
        .then(res => {
            if (res.ok) {
                sessionStorage.setItem('authHeader', authHeader);
                sessionStorage.setItem('username', user.toUpperCase());
                App.showDashboard();
            } else {
                document.getElementById('loginError').classList.remove('d-none');
            }
        })
        .catch(() => {
            document.getElementById('loginError').classList.remove('d-none');
        });
    },

    logout: () => {
        sessionStorage.clear();
        App.showLogin();
    }
};