// app.js - Versión estática completa de MINSUR S.A. para GitHub Pages (HTML/CSS/JS + localStorage)
(function () {
    const STORAGE_KEY = 'minsur_gh_pages_v1';
    const SESSION_KEY = 'minsur_gh_session_v1';
    const THEME_KEY = 'minsur_gh_theme_v1';

    function applyTheme(theme) {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
        try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
    function getTheme() {
        try { return localStorage.getItem(THEME_KEY) || 'light'; } catch (e) { return 'light'; }
    }
    applyTheme(getTheme());

    const DEFAULT_DATA = {
        empleados: [
            { _id: 'e1', usuario: 'admin', password: '123456', nombre: 'Administrador', rol: 'Admin', activo: true, contacto: { email: 'admin@minsur.com', telefono: '999999999' } },
            { _id: 'e2', usuario: 'gerente', password: '123456', nombre: 'Carlos Gerente', rol: 'Gerente', activo: true, contacto: { email: 'gerente@minsur.com', telefono: '987654001' } },
            { _id: 'e3', usuario: 'jefe_guardia', password: '123456', nombre: 'Mario Jefe', rol: 'Jefe Guardia', activo: true, contacto: { email: 'jefe@minsur.com', telefono: '987654002' } },
            { _id: 'e4', usuario: 'supervisor', password: '123456', nombre: 'Luis Supervisor', rol: 'Supervisor', activo: true, contacto: { email: 'supervisor@minsur.com', telefono: '987654003' } },
            { _id: 'e5', usuario: 'agente', password: '123456', nombre: 'Ana Agente', rol: 'Agente', activo: true, contacto: { email: 'agente@minsur.com', telefono: '987654004' } },
            { _id: 'e6', usuario: 'tecnico', password: '123456', nombre: 'Roberto Técnico', rol: 'Tecnico', activo: true, contacto: { email: 'tecnico@minsur.com', telefono: '987654005' } },
            { _id: 'e7', usuario: 'operador', password: '123456', nombre: 'Juvenal Operador', rol: 'Operador', activo: true, contacto: { email: 'operador@minsur.com', telefono: '987654006' } }
        ],
        personal_mina: [
            {
                _id: 'p1', nombre: 'Carlos Mendoza', dni: '12345678', cargo: 'Jefe de Guardia', area: 'Operaciones',
                especialidad: 'Supervisión', turno_asignado: '06:00-14:00', supervisor: 'Jefe de Mina',
                foto: '1785362966_juevqusi.jpg', token_qr: 'tok_carlos_mendoza_01',
                contacto: { telefono: '987654321', email: 'carlos@minsur.com', direccion: 'Campamento San Rafael' },
                datos_personales: { fecha_nacimiento: '1985-06-15', genero: 'Masculino', estado_civil: 'Casado/a', nacionalidad: 'Peruana' },
                fechas_contrato: { ingreso: '2023-03-10' }, activo: true
            },
            {
                _id: 'p2', nombre: 'Luis Torres', dni: '87654321', cargo: 'Operador', area: 'Explotación',
                especialidad: 'Perforación', turno_asignado: '06:00-14:00', supervisor: 'Carlos Mendoza',
                foto: '1786046264_Captura de pantalla 2026-08-06 145620.png', token_qr: 'tok_luis_torres_02',
                contacto: { telefono: '987654322', email: 'luis@minsur.com', direccion: 'Antauta, Puno' },
                datos_personales: { fecha_nacimiento: '1990-03-20', genero: 'Masculino', estado_civil: 'Soltero/a', nacionalidad: 'Peruana' },
                fechas_contrato: { ingreso: '2024-01-15' }, activo: true
            },
            {
                _id: 'p3', nombre: 'Ana Quispe', dni: '45678912', cargo: 'Operador', area: 'Acarreo',
                especialidad: 'Scooptram', turno_asignado: '14:00-22:00', supervisor: 'Carlos Mendoza',
                foto: '1786046342_Captura de pantalla 2026-08-06 145842.png', token_qr: 'tok_ana_quispe_03',
                contacto: { telefono: '987654323', email: 'ana@minsur.com', direccion: 'Juliaca, Puno' },
                datos_personales: { fecha_nacimiento: '1988-11-05', genero: 'Femenino', estado_civil: 'Casado/a', nacionalidad: 'Peruana' },
                fechas_contrato: { ingreso: '2024-05-02' }, activo: true
            },
            {
                _id: 'p4', nombre: 'Roberto Puma', dni: '78912345', cargo: 'Técnico', area: 'Mantenimiento',
                especialidad: 'Mecánico', turno_asignado: '22:00-06:00', supervisor: 'Jefe de Mantenimiento',
                foto: '1786046388_Captura de pantalla 2026-08-06 145922.png', token_qr: 'tok_roberto_puma_04',
                contacto: { telefono: '987654324', email: 'roberto@minsur.com', direccion: 'Puno Centro' },
                datos_personales: { fecha_nacimiento: '1982-09-30', genero: 'Masculino', estado_civil: 'Divorciado/a', nacionalidad: 'Peruana' },
                fechas_contrato: { ingreso: '2022-08-20' }, activo: true
            },
            {
                _id: 'p5', nombre: 'Maria Flores', dni: '32165498', cargo: 'Supervisor', area: 'Seguridad',
                especialidad: 'Seguridad Minera', turno_asignado: '06:00-14:00', supervisor: 'Jefe de Seguridad',
                foto: '1786046495_Captura de pantalla 2026-08-06 150101.png', token_qr: 'tok_maria_flores_05',
                contacto: { telefono: '987654325', email: 'maria@minsur.com', direccion: 'Macusani, Puno' },
                datos_personales: { fecha_nacimiento: '1992-07-12', genero: 'Femenino', estado_civil: 'Soltero/a', nacionalidad: 'Peruana' },
                fechas_contrato: { ingreso: '2023-11-01' }, activo: true
            }
        ],
        reportes_guardia: [
            {
                _id: 'r1', fecha: '2026-07-29', hora: '08:30', turno: '06:00-14:00', supervisor: 'Carlos Mendoza',
                area: 'Mina San Rafael', prioridad: 'Alta', estado: 'Completado',
                descripcion: 'Se presentó una situación de riesgo durante la voladura programada en el nivel 4100.',
                observaciones: 'Se reforzaron las medidas de seguridad y ventilación.',
                personal: [
                    { personal_id: 'p2', nombre: 'Luis Torres', cargo: 'Operador', area: 'Explotación', actividad: 'Voladura', descripcion: 'Preparación de frentes para voladura', incidencias: 'Ninguna' },
                    { personal_id: 'p5', nombre: 'Maria Flores', cargo: 'Supervisor', area: 'Seguridad', actividad: 'Seguridad', descripcion: 'Supervisión de zona de voladura', incidencias: 'Personal sin EPP completo' }
                ],
                incidencias_generales: [
                    { tipo: 'Seguridad', descripcion: 'Se encontró a un trabajador sin lentes de seguridad en zona de voladura', gravedad: 'Alta', accion: 'Se corrigió en el momento y se registró en bitácora' },
                    { tipo: 'Operacional', descripcion: 'Retraso de 20 minutos por verificación de gases', gravedad: 'Media', accion: 'Se normalizaron las operaciones' }
                ],
                imagenes: ['1785358464_ChatGPT Image 28 jul 2026, 22_17_43.png', '1785416770_TikVid.io_7240878150857526533-hd.mp4'],
                created_by: 'Sistema'
            },
            {
                _id: 'r2', fecha: '2026-07-28', hora: '15:10', turno: '14:00-22:00', supervisor: 'Carlos Mendoza',
                area: 'Mina San Rafael', prioridad: 'Media', estado: 'Completado',
                descripcion: 'Guardia normal, se realizaron las actividades de perforación y acarreo sin incidentes mayores.',
                observaciones: 'Equipos operando al 100%.',
                personal: [
                    { personal_id: 'p2', nombre: 'Luis Torres', cargo: 'Operador', area: 'Explotación', actividad: 'Perforación', descripcion: 'Perforación de 12 taladros en frente 305', incidencias: 'Ninguna' },
                    { personal_id: 'p3', nombre: 'Ana Quispe', cargo: 'Operador', area: 'Acarreo', actividad: 'Acarreo', descripcion: 'Transporte de 45 toneladas de mineral', incidencias: 'Ninguna' }
                ],
                incidencias_generales: [
                    { tipo: 'Mecánico', descripcion: 'Revisión preventiva de manguera hidráulica en Scooptram', gravedad: 'Baja', accion: 'Cambio rápido en taller interior mina' }
                ],
                imagenes: [],
                created_by: 'Sistema'
            },
            {
                _id: 'r3', fecha: '2026-07-27', hora: '23:00', turno: '22:00-06:00', supervisor: 'Luis Supervisor',
                area: 'Mantenimiento', prioridad: 'Crítica', estado: 'Completado',
                descripcion: 'Alerta de ventilación auxiliar en rampa principal durante el tercer turno.',
                observaciones: 'Se evacuó temporalmente hasta restablecer flujo de aire.',
                personal: [
                    { personal_id: 'p4', nombre: 'Roberto Puma', cargo: 'Técnico', area: 'Mantenimiento', actividad: 'Mantenimiento', descripcion: 'Reparación de manga de ventilación', incidencias: 'Desgaste por roce' },
                    { personal_id: 'p5', nombre: 'Maria Flores', cargo: 'Supervisor', area: 'Seguridad', actividad: 'Ventilación', descripcion: 'Monitoreo de gases CO y NO2', incidencias: 'Ninguna' }
                ],
                incidencias_generales: [
                    { tipo: 'Seguridad', descripcion: 'Lectura elevada temporal de gases por manga desconectada', gravedad: 'Crítica', accion: 'Se reconectó manga y se verificó niveles óptimos' }
                ],
                imagenes: [],
                created_by: 'Sistema'
            },
            {
                _id: 'r4', fecha: '2025-11-18', hora: '10:00', turno: '06:00-14:00', supervisor: 'Carlos Mendoza',
                area: 'Explotación', prioridad: 'Media', estado: 'Completado',
                descripcion: 'Control de sostenimiento con malla electrosoldada y pernos helicoidales.',
                observaciones: 'Cumplimiento de programa diario.',
                personal: [
                    { personal_id: 'p2', nombre: 'Luis Torres', cargo: 'Operador', area: 'Explotación', actividad: 'Sostenimiento', descripcion: 'Instalación de 18 pernos en galería norte', incidencias: 'Ninguna' }
                ],
                incidencias_generales: [
                    { tipo: 'Operacional', descripcion: 'Demora menor en entrega de explosivos', gravedad: 'Baja', accion: 'Coordinado con polvorín' }
                ],
                imagenes: [],
                created_by: 'Sistema'
            },
            {
                _id: 'r5', fecha: '2024-09-12', hora: '16:45', turno: '14:00-22:00', supervisor: 'Mario Jefe',
                area: 'Acarreo', prioridad: 'Alta', estado: 'Completado',
                descripcion: 'Inspección de vías de acarreo y señalización luminosa en rampa.',
                observaciones: 'Se programó mantenimiento de cunetas.',
                personal: [
                    { personal_id: 'p3', nombre: 'Ana Quispe', cargo: 'Operador', area: 'Acarreo', actividad: 'Acarreo', descripcion: 'Acarreo de mineral hacia echadero 2', incidencias: 'Ninguna' }
                ],
                incidencias_generales: [
                    { tipo: 'Ambiental', descripcion: 'Acumulación de agua en cuneta lateral', gravedad: 'Media', accion: 'Limpieza con bomba sumergible' }
                ],
                imagenes: [],
                created_by: 'Sistema'
            }
        ]
    };

    function loadData() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
                return structuredClone(DEFAULT_DATA);
            }
            return JSON.parse(raw);
        } catch (e) {
            return structuredClone(DEFAULT_DATA);
        }
    }

    function saveData(data) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            return true;
        } catch (e) {
            showFlash('Almacenamiento lleno: no se pudieron guardar los cambios. Reduce o elimina algunas fotos.', 'error');
            return false;
        }
    }

    function getSession() {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function setSession(user) {
        if (user) {
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
        } else {
            sessionStorage.removeItem(SESSION_KEY);
        }
    }

    function u(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function formatDateOnly(iso) {
        if (!iso) return '—';
        const parts = String(iso).split('-');
        if (parts.length === 3) return `${parts[2]}/${parts[1]}/${parts[0]}`;
        return iso;
    }

    function genId(prefix) {
        return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    }

    function personalFotoSrc(foto) {
        if (!foto) return '';
        return foto.startsWith('data:') ? foto : `./uploads/personal/${encodeURIComponent(foto)}`;
    }

    function evidenciaSrc(img) {
        if (!img) return '';
        return img.startsWith('data:') ? img : `./uploads/minsur/${encodeURIComponent(img)}`;
    }

    function compressImage(file, maxW = 1024, quality = 0.72) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
            reader.onload = ev => {
                const img = new Image();
                img.onerror = () => reject(new Error('Archivo de imagen inválido'));
                img.onload = () => {
                    const scale = Math.min(1, maxW / img.width);
                    const w = Math.round(img.width * scale);
                    const h = Math.round(img.height * scale);
                    const canvas = document.createElement('canvas');
                    canvas.width = w;
                    canvas.height = h;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, w, h);
                    resolve(canvas.toDataURL('image/jpeg', quality));
                };
                img.src = ev.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // Íconos vectoriales UI (Font Awesome) para encabezados, tarjetas y botones
    const UI_ICONS = {
        pick: { icon: 'fa-hard-hat', bg: '#eff6ff', color: '#1e40af', badge: true },
        necktie: { icon: 'fa-user-tie', bg: '#eff6ff', color: '#1e40af', badge: true },
        empleados: { icon: 'fa-user-cog', bg: '#eff6ff', color: '#1e40af', badge: true },
        construction: { icon: 'fa-industry', bg: '#fff7ed', color: '#ea580c', badge: true },
        warning: { icon: 'fa-exclamation-triangle', bg: '#fef2f2', color: '#dc2626', badge: true },
        page: { icon: 'fa-file-alt', bg: '#eef2ff', color: '#4338ca', badge: true },
        chart: { icon: 'fa-chart-bar', bg: '#eff6ff', color: '#173a64', badge: true },
        cross: { icon: 'fa-times-circle', bg: '#fef2f2', color: '#dc2626', badge: true },
        eye: { icon: 'fa-eye', badge: false },
        plus: { icon: 'fa-plus', badge: false },
        locked: { icon: 'fa-lock', badge: false },
        unlocked: { icon: 'fa-unlock', badge: false },
        save: { icon: 'fa-save', badge: false }
    };

    function uiIcon(key) {
        const cfg = UI_ICONS[key];
        if (!cfg) return '';
        if (!cfg.badge) return `<i class="fas ${cfg.icon}"></i>`;
        return `<span class="ui-ico-badge" style="background:${cfg.bg};color:${cfg.color};"><i class="fas ${cfg.icon}"></i></span>`;
    }

    function estadoBadgeClass(estado) {
        if (estado === 'Completado') return 'bdg-green';
        if (estado === 'Cancelado') return 'bdg-red';
        return 'bdg-yellow';
    }

    function prioridadBadgeClass(prio) {
        return { Baja: 'bdg-green', Media: 'bdg-yellow', Alta: 'bdg-orange', Crítica: 'bdg-red' }[prio || 'Media'] || 'bdg-gray';
    }

    // Permisos (idénticos a config/auth.php)
    const perms = {
        isAdmin: (r) => ['Admin', 'Gerente', 'SubGerente'].includes(r),
        puedeVerPersonal: (r) => ['Admin', 'Gerente', 'Jefe Guardia', 'Supervisor'].includes(r),
        puedeGestionarPersonal: (r) => r === 'Admin',
        puedeVerIncidencias: (r) => ['Admin', 'Gerente', 'Jefe Guardia', 'Supervisor', 'Agente'].includes(r),
        puedeVerConsultas: (r) => ['Admin', 'Gerente', 'Jefe Guardia', 'Supervisor'].includes(r),
        puedeVerEstadisticas: (r) => ['Admin', 'Gerente', 'Jefe Guardia'].includes(r),
        puedeGestionarEmpleados: (r) => r === 'Admin',
        puedeEliminar: (r) => ['Admin', 'Gerente', 'Jefe Guardia', 'Supervisor'].includes(r)
    };

    let state = {
        view: 'dashboard',
        paramId: null,
        flash: null,
        charts: [],
        mineMap: null,
        mineOrbitFrame: null,
        filtrosReportes: {},
        filtrosPersonal: {},
        filtrosIncidencias: {},
        filtrosConsultas: {}
    };

    function showFlash(msg, type = 'success') {
        state.flash = { msg, type };
    }

    function destroyCharts() {
        state.charts.forEach(c => { try { c.destroy(); } catch (e) {} });
        state.charts = [];
    }

    function destroyMineMap() {
        if (state.mineOrbitFrame) {
            cancelAnimationFrame(state.mineOrbitFrame);
            state.mineOrbitFrame = null;
        }
        if (state.mineMap) {
            try { state.mineMap.remove(); } catch (e) {}
            state.mineMap = null;
        }
    }

    function navigate(view, paramId = null) {
        state.view = view;
        state.paramId = paramId;
        window.scrollTo(0, 0);
        renderApp();
    }

    // ========================================================
    // ROUTER PRINCIPAL
    // ========================================================
    function renderApp() {
        destroyCharts();
        destroyMineMap();
        const hash = window.location.hash || '';
        if (hash.startsWith('#trabajador=')) {
            const token = decodeURIComponent(hash.slice('#trabajador='.length));
            renderTrabajadorPublico(token);
            return;
        }

        const user = getSession();
        if (!user) {
            renderLogin();
            return;
        }

        document.body.className = '';
        renderShell(user);
    }

    window.addEventListener('hashchange', renderApp);

    // ========================================================
    // VISTA LOGIN
    // ========================================================
    function renderLogin(errMsg = '') {
        document.body.className = 'login-mode';
        const roles = [
            { val: 'Admin', label: 'Admin', icon: 'fa-crown' },
            { val: 'Gerente', label: 'Gerente', icon: 'fa-chart-line' },
            { val: 'Jefe Guardia', label: 'Jefe', icon: 'fa-user-tie' },
            { val: 'Supervisor', label: 'Super', icon: 'fa-user-check' },
            { val: 'Agente', label: 'Agente', icon: 'fa-hard-hat' },
            { val: 'Tecnico', label: 'Técnico', icon: 'fa-wrench' },
            { val: 'Operador', label: 'Operador', icon: 'fa-user-cog' }
        ];

        document.getElementById('app').innerHTML = `
            <div class="login-bg-glow"></div>
            <video id="videoFondo" autoplay muted loop playsinline>
                <source src="./assets/videos/fondo.mp4" type="video/mp4">
            </video>
            <div class="overlay"></div>
            <div class="login-container">
                <div class="login-left">
                    <div class="logo">
                        <div class="icon">
                            <img src="./assets/img/logo3.png" alt="MINSUR">
                        </div>
                        <div>
                            <h1>MINSUR S.A.</h1>
                            <span>Reportes de Guardia</span>
                        </div>
                    </div>
                    <h2>Bienvenido</h2>
                    <p>Ingresa tus credenciales para acceder al sistema</p>
                    ${errMsg ? `<div class="error-msg"><i class="fas fa-exclamation-circle"></i> ${u(errMsg)}</div>` : ''}
                    <form id="loginForm">
                        <div class="form-group">
                            <label><i class="fas fa-user"></i> Usuario</label>
                            <input type="text" id="loginUser" placeholder="Ingresa tu usuario" value="admin" required autofocus>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-lock"></i> Contraseña</label>
                            <div class="pass-wrap">
                                <input type="password" id="loginPass" placeholder="••••••••" value="123456" required>
                                <button type="button" class="pass-toggle" id="togglePass" title="Mostrar/ocultar contraseña" aria-label="Mostrar contraseña"><i class="fas fa-eye"></i></button>
                            </div>
                        </div>
                        <div class="form-group">
                            <label><i class="fas fa-tag"></i> Selecciona tu rol</label>
                            <div class="roles-grid">
                                ${roles.map((r, i) => `
                                    <input type="radio" name="rol" id="rol_${i}" value="${r.val}" ${i === 0 ? 'checked' : ''}>
                                    <label for="rol_${i}">
                                        <span class="role-icon"><i class="fas ${r.icon}"></i></span>
                                        ${r.label}
                                    </label>
                                `).join('')}
                            </div>
                        </div>
                        <button type="submit" class="btn-login">
                            <i class="fas fa-sign-in-alt"></i> Ingresar
                        </button>
                    </form>
                    <div class="demo-toggle-wrap">
                        <button type="button" class="demo-toggle-btn" id="btnDemoToggle">
                            <i class="fas fa-key"></i> Accesos de prueba
                        </button>
                    </div>
                    <div class="login-footer collapsed" id="loginDemoBox">
                        <i class="fas fa-users"></i> Clic rápido:
                        <strong data-u="admin" data-r="Admin">admin</strong> |
                        <strong data-u="gerente" data-r="Gerente">gerente</strong> |
                        <strong data-u="jefe_guardia" data-r="Jefe Guardia">jefe_guardia</strong> |
                        <strong data-u="supervisor" data-r="Supervisor">supervisor</strong> |
                        <strong data-u="agente" data-r="Agente">agente</strong> |
                        <strong data-u="tecnico" data-r="Tecnico">tecnico</strong> |
                        <strong data-u="operador" data-r="Operador">operador</strong>
                        <span style="color:#64748b;margin:0 4px;">|</span>
                        Clave: <strong>123456</strong>
                    </div>
                    <div class="login-author">
                        <i class="fas fa-code"></i> Autor: <span>HENRY CCOARITE DUEÑAS</span>
                    </div>
                </div>
                <div class="login-right">
                    <div class="login-icon-big">
                        <img src="./assets/img/logo4.png" alt="MINSUR">
                    </div>
                    <h2>MINSUR S.A.</h2>
                    <p>Reportes de Guardia<br>Mina San Rafael</p>
                    <ul class="features">
                        <li><i class="fas fa-check"></i> Reportes en tiempo real</li>
                        <li><i class="fas fa-check"></i> Control de personal</li>
                        <li><i class="fas fa-check"></i> Incidencias</li>
                        <li><i class="fas fa-check"></i> Estadísticas</li>
                    </ul>
                </div>
            </div>
        `;

        const video = document.getElementById('videoFondo');
        if (video) {
            video.play().catch(() => {
                setTimeout(() => video.play().catch(() => {}), 800);
            });
            document.addEventListener('click', () => {
                if (video.paused) video.play().catch(() => {});
            }, { once: true });
        }

        document.getElementById('togglePass')?.addEventListener('click', () => {
            const inp = document.getElementById('loginPass');
            const ico = document.querySelector('#togglePass i');
            if (!inp) return;
            const isPass = inp.type === 'password';
            inp.type = isPass ? 'text' : 'password';
            if (ico) ico.className = isPass ? 'fas fa-eye-slash' : 'fas fa-eye';
        });

        document.getElementById('btnDemoToggle')?.addEventListener('click', () => {
            document.getElementById('loginDemoBox')?.classList.toggle('collapsed');
        });

        document.querySelectorAll('.login-footer strong[data-u]').forEach(el => {
            el.addEventListener('click', () => {
                document.getElementById('loginUser').value = el.dataset.u;
                document.getElementById('loginPass').value = '123456';
                const radio = document.querySelector(`input[name="rol"][value="${el.dataset.r}"]`);
                if (radio) radio.checked = true;
            });
        });

        document.getElementById('loginForm').addEventListener('submit', e => {
            e.preventDefault();
            const usu = document.getElementById('loginUser').value.trim();
            const pass = document.getElementById('loginPass').value.trim();
            const rolSel = document.querySelector('input[name="rol"]:checked')?.value || '';
            const db = loadData();
            const found = db.empleados.find(emp => emp.usuario === usu && emp.password === pass && emp.activo);
            if (!found) {
                renderLogin('Usuario o contraseña incorrectos.');
                return;
            }
            if (found.rol !== rolSel) {
                renderLogin('El rol seleccionado no coincide con tus credenciales.');
                return;
            }
            setSession({ _id: found._id, nombre: found.nombre, rol: found.rol, usuario: found.usuario });
            state.view = found.rol === 'Admin' ? 'dashboard' : 'reportes';
            renderApp();
        });
    }

    // ========================================================
    // LAYOUT SHELL (SIDEBAR + TOPBAR)
    // ========================================================
    function renderShell(user) {
        const r = user.rol;
        const pageTitles = {
            dashboard: 'Dashboard - MINSUR',
            reportes: 'Reportes de Guardia',
            'reporte-nuevo': 'Nuevo Reporte de Guardia',
            'reporte-editar': 'Editar Reporte de Guardia',
            'reporte-ver': 'Detalle de Reporte',
            seguridad: 'Seguridad - MINSUR',
            personal: 'Personal Mina',
            'personal-nuevo': 'Nuevo Personal',
            'personal-editar': 'Editar Personal',
            'personal-ver': 'Detalle de Personal',
            'personal-qr': 'Código QR Trabajador',
            incidencias: 'Incidencias - MINSUR',
            consultas: 'Consultas Avanzadas',
            estadisticas: 'Estadísticas - MINSUR',
            empleados: 'Empleados'
        };

        const flashHtml = state.flash
            ? `<div class="alert alert-${state.flash.type === 'success' ? 's' : 'e'}"><i class="fas ${state.flash.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${u(state.flash.msg)}</div>`
            : '';
        state.flash = null;

        document.getElementById('app').innerHTML = `
            <div class="layout">
                <aside class="sidebar" id="sidebar">
                    <div class="sb-brand">
                        <div class="sb-logo" style="padding:0;overflow:hidden;border-radius:60px;display:flex;align-items:center;justify-content:center;width:110px;height:110px;">
                            <img src="./assets/img/logo3.png" style="width:110px;height:110px;object-fit:cover;border-radius:12px;">
                        </div>
                        <div class="sb-brand-text">
                            <div class="sb-name" style="font-size:16px;">MINSUR S.A.</div>
                            <div class="sb-sub" style="font-size:11px;">Reportes de Guardia</div>
                        </div>
                    </div>
                    <nav class="sb-nav">
                        <span class="sb-sect"><i class="fas fa-home"></i> Principal</span>
                        <a href="javascript:void(0)" data-nav="dashboard" class="sb-link ${state.view === 'dashboard' ? 'active' : ''}">
                            <i class="fas fa-chart-pie"></i> <span>Dashboard</span>
                        </a>
                        <span class="sb-sect"><i class="fas fa-hard-hat"></i> MINSUR S.A.</span>
                        <a href="javascript:void(0)" data-nav="reportes" class="sb-link ${state.view.startsWith('reporte') ? 'active' : ''}">
                            <i class="fas fa-clipboard-list"></i> <span>Reportes</span>
                        </a>
                        <a href="javascript:void(0)" data-nav="seguridad" class="sb-link ${state.view === 'seguridad' ? 'active' : ''}">
                            <i class="fas fa-shield-alt"></i> <span>Seguridad</span>
                        </a>
                        ${perms.puedeVerPersonal(r) ? `
                            <a href="javascript:void(0)" data-nav="personal" class="sb-link ${state.view.startsWith('personal') ? 'active' : ''}">
                                <i class="fas fa-users"></i> <span>Personal</span>
                            </a>` : ''}
                        ${perms.puedeVerIncidencias(r) ? `
                            <a href="javascript:void(0)" data-nav="incidencias" class="sb-link ${state.view === 'incidencias' ? 'active' : ''}">
                                <i class="fas fa-exclamation-triangle"></i> <span>Incidencias</span>
                            </a>` : ''}
                        ${perms.puedeVerConsultas(r) ? `
                            <a href="javascript:void(0)" data-nav="consultas" class="sb-link ${state.view === 'consultas' ? 'active' : ''}">
                                <i class="fas fa-search"></i> <span>Consultas</span>
                            </a>` : ''}
                        ${perms.puedeVerEstadisticas(r) ? `
                            <a href="javascript:void(0)" data-nav="estadisticas" class="sb-link ${state.view === 'estadisticas' ? 'active' : ''}">
                                <i class="fas fa-chart-bar"></i> <span>Estadísticas</span>
                            </a>` : ''}
                        ${perms.puedeGestionarEmpleados(r) ? `
                            <a href="javascript:void(0)" data-nav="empleados" class="sb-link ${state.view === 'empleados' ? 'active' : ''}">
                                <i class="fas fa-user-cog"></i> <span>Empleados</span>
                            </a>
                            <a href="javascript:void(0)" id="btnOpenBackup" class="sb-link">
                                <i class="fas fa-database"></i> <span>Respaldo / Datos</span>
                            </a>` : ''}
                    </nav>
                    <div class="sb-footer">
                        <div class="sb-avatar">${u(user.nombre.charAt(0).toUpperCase())}</div>
                        <div class="sb-meta">
                            <span class="sb-uname">${u(user.nombre)}</span>
                            <span class="sb-urole">${u(user.rol)}</span>
                        </div>
                        <a href="javascript:void(0)" id="btnLogout" class="sb-logout" title="Salir">
                            <i class="fas fa-sign-out-alt"></i>
                        </a>
                    </div>
                </aside>
                <div class="sb-backdrop" id="sbBackdrop"></div>
                <div class="main-w">
                    <header class="topbar">
                        <button class="topbar-menu-btn" onclick="toggleSidebar()" aria-label="Menú"><i class="fas fa-bars"></i></button>
                        <div class="topbar-title">${u(pageTitles[state.view] || 'MINSUR S.A.')}</div>
                        <div class="topbar-chips">
                            <button type="button" class="theme-btn" id="btnThemeToggle" title="Cambiar tema claro/oscuro" aria-label="Cambiar tema">
                                <i class="fas ${getTheme() === 'dark' ? 'fa-sun' : 'fa-moon'}"></i>
                            </button>
                            <span class="topbar-chip topbar-chip-brand" style="background:#e94560;color:white;"><i class="fas fa-hard-hat"></i> MINSUR</span>
                            <span class="topbar-chip"><i class="fas fa-user"></i> ${u(user.rol)}</span>
                        </div>
                    </header>
                    <main class="content" id="mainContent">${flashHtml}</main>
                </div>
            </div>
            <div class="modal-ov" id="mBackup">
                <div class="modal">
                    <div class="modal-hd"><h3><i class="fas fa-database"></i> Respaldo de Datos</h3><button class="modal-cl" onclick="closeModal('mBackup')">✕</button></div>
                    <div class="modal-bd">
                        <p style="font-size:13px;color:var(--text-2);margin-bottom:14px;">Los registros se guardan localmente en este navegador. Exporta una copia en <code>.json</code> para respaldar o transferir tus datos a otro equipo o celular.</p>
                        <div style="display:flex;flex-direction:column;gap:10px;">
                            <button type="button" class="btn btn-primary" id="btnExportJson"><i class="fas fa-download"></i> Exportar respaldo (.json)</button>
                            <label class="btn btn-outline" style="justify-content:center;cursor:pointer;">
                                <i class="fas fa-upload"></i> Importar respaldo (.json)
                                <input type="file" id="inpImportJson" accept=".json,application/json" style="display:none;">
                            </label>
                            <hr style="border:none;border-top:1px solid var(--border-light);margin:4px 0;">
                            <button type="button" class="btn btn-danger" id="btnResetDemo"><i class="fas fa-undo"></i> Restaurar datos de demostración</button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-ov" id="mConfirm">
                <div class="modal" style="max-width:420px;">
                    <div class="modal-hd"><h3 id="mConfTitle">Confirmar acción</h3><button class="modal-cl" onclick="closeModal('mConfirm')">✕</button></div>
                    <div class="modal-bd"><p id="mConfMsg" style="font-size:14px;color:var(--text-2);line-height:1.5;"></p></div>
                    <div class="modal-ft">
                        <button type="button" class="btn btn-outline" onclick="closeModal('mConfirm')">Cancelar</button>
                        <button type="button" class="btn btn-danger" id="mConfOk"><i class="fas fa-check"></i> Confirmar</button>
                    </div>
                </div>
            </div>
        `;

        const showConfirm = (title, msg, onOk) => {
            document.getElementById('mConfTitle').textContent = title;
            document.getElementById('mConfMsg').textContent = msg;
            const btn = document.getElementById('mConfOk');
            const fresh = btn.cloneNode(true);
            btn.parentNode.replaceChild(fresh, btn);
            fresh.addEventListener('click', () => {
                closeModal('mConfirm');
                onOk();
            });
            openModal('mConfirm');
        };

        document.querySelectorAll('#mainContent .alert').forEach(a => {
            setTimeout(() => {
                a.style.transition = 'opacity .4s';
                a.style.opacity = '0';
                setTimeout(() => a.remove(), 400);
            }, 4000);
        });

        document.querySelectorAll('[data-nav]').forEach(a => {
            a.addEventListener('click', () => {
                document.getElementById('sidebar')?.classList.remove('open');
                document.getElementById('sbBackdrop')?.classList.remove('open');
                navigate(a.dataset.nav);
            });
        });

        document.getElementById('btnThemeToggle')?.addEventListener('click', () => {
            const next = getTheme() === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            const ico = document.querySelector('#btnThemeToggle i');
            if (ico) ico.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
            if (state.view === 'estadisticas') renderApp();
        });

        document.getElementById('btnOpenBackup')?.addEventListener('click', () => {
            document.getElementById('sidebar')?.classList.remove('open');
            document.getElementById('sbBackdrop')?.classList.remove('open');
            openModal('mBackup');
        });

        document.getElementById('btnExportJson')?.addEventListener('click', () => {
            const payload = JSON.stringify(loadData(), null, 2);
            const blob = new Blob([payload], { type: 'application/json' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = `minsur_respaldo_${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
        });

        document.getElementById('inpImportJson')?.addEventListener('change', e => {
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = ev => {
                try {
                    const parsed = JSON.parse(ev.target.result);
                    if (!Array.isArray(parsed.empleados) || !Array.isArray(parsed.personal_mina) || !Array.isArray(parsed.reportes_guardia)) {
                        closeModal('mBackup');
                        showFlash('El archivo no tiene el formato válido de MINSUR.', 'error');
                        renderApp();
                        return;
                    }
                    if (saveData(parsed)) {
                        closeModal('mBackup');
                        showFlash('Respaldo importado correctamente.');
                    }
                    renderApp();
                } catch (err) {
                    closeModal('mBackup');
                    showFlash('Error al leer el archivo JSON.', 'error');
                    renderApp();
                }
            };
            reader.readAsText(file);
        });

        document.getElementById('btnResetDemo')?.addEventListener('click', () => {
            closeModal('mBackup');
            showConfirm('Restaurar datos', '¿Restaurar todos los datos de demostración? Se perderán los cambios locales no exportados.', () => {
                if (saveData(structuredClone(DEFAULT_DATA))) showFlash('Datos de demostración restaurados.');
                renderApp();
            });
        });

        document.getElementById('btnLogout').addEventListener('click', () => {
            setSession(null);
            renderApp();
        });

        const mc = document.getElementById('mainContent');
        const db = loadData();

        switch (state.view) {
            case 'dashboard': renderDashboard(mc, db, user); break;
            case 'reportes': renderReportes(mc, db, user, showConfirm); break;
            case 'reporte-nuevo': renderReporteForm(mc, db, user, null); break;
            case 'reporte-editar': renderReporteForm(mc, db, user, state.paramId); break;
            case 'reporte-ver': renderReporteVer(mc, db, state.paramId); break;
            case 'seguridad': renderSeguridad(mc, db); break;
            case 'personal': if (perms.puedeVerPersonal(r)) renderPersonal(mc, db, user, showConfirm); else renderReportes(mc, db, user, showConfirm); break;
            case 'personal-nuevo': if (perms.puedeVerPersonal(r)) renderPersonalForm(mc, db, null); else renderReportes(mc, db, user, showConfirm); break;
            case 'personal-editar': if (perms.puedeVerPersonal(r)) renderPersonalForm(mc, db, state.paramId); else renderReportes(mc, db, user, showConfirm); break;
            case 'personal-ver': if (perms.puedeVerPersonal(r)) renderPersonalVer(mc, db, state.paramId); else renderReportes(mc, db, user, showConfirm); break;
            case 'personal-qr': if (perms.puedeVerPersonal(r)) renderPersonalQR(mc, db, state.paramId); else renderReportes(mc, db, user, showConfirm); break;
            case 'incidencias': if (perms.puedeVerIncidencias(r)) renderIncidencias(mc, db); else renderReportes(mc, db, user, showConfirm); break;
            case 'consultas': if (perms.puedeVerConsultas(r)) renderConsultas(mc, db); else renderReportes(mc, db, user, showConfirm); break;
            case 'estadisticas': if (perms.puedeVerEstadisticas(r)) renderEstadisticas(mc, db); else renderReportes(mc, db, user, showConfirm); break;
            case 'empleados': if (perms.puedeGestionarEmpleados(r)) renderEmpleados(mc, db, user); else renderReportes(mc, db, user, showConfirm); break;
            default: renderDashboard(mc, db, user);
        }
    }

    // ========================================================
    // 1. DASHBOARD MINSUR
    // ========================================================
    function renderDashboard(mc, db, user) {
        const rRol = user?.rol || '';
        const reportes = [...db.reportes_guardia].sort((a, b) => b.fecha.localeCompare(a.fecha));
        const personal = db.personal_mina;
        const activos = personal.filter(p => p.activo);
        const totalInc = reportes.reduce((s, r) => s + (r.incidencias_generales?.length || 0), 0);

        const countMap = (arr, fn) => {
            const m = {};
            arr.forEach(x => { const k = fn(x) || '—'; m[k] = (m[k] || 0) + 1; });
            return Object.entries(m).sort((a, b) => b[1] - a[1]);
        };
        const cargos = countMap(activos, p => p.cargo).slice(0, 4);
        const areas = countMap(activos, p => p.area).slice(0, 4);
        const grav = countMap(reportes.flatMap(r => r.incidencias_generales || []), i => i.gravedad);

        const gmapEmbedUrl = 'https://maps.google.com/maps?q=-14.2327,-70.3207&t=k&z=15&ie=UTF8&iwloc=&output=embed';
        const gmapExtUrl = 'https://www.google.com/maps/@-14.2327,-70.3207,1800m/data=!3m1!1e3';

        mc.innerHTML += `
            <section class="mine-hero-card no-print" id="mineHeroCard" aria-label="Presentación 3D de la Unidad Minera San Rafael">
                <div class="mine-hero-top">
                    <div class="mine-hero-id">
                        <img src="./assets/img/logo3.png" alt="MINSUR S.A." class="mine-hero-logo">
                        <div>
                            <div class="mine-hero-eyebrow"><span class="mine-live-dot"></span> Presentación Satelital 3D Interactiva</div>
                            <h2 class="mine-hero-title">Unidad Minera San Rafael — MINSUR S.A.</h2>
                            <div class="mine-hero-sub">
                                <span><i class="fas fa-map-marker-alt"></i> Antauta, Melgar · Puno, Perú</span>
                                <span><i class="fas fa-mountain"></i> 4,500 – 5,000 m s. n. m.</span>
                                <span><i class="fas fa-compass"></i> 14°13′58″S · 70°19′15″O</span>
                            </div>
                        </div>
                    </div>
                    <div class="mine-hero-toolbar">
                        <div class="mine-mode-group" role="tablist" aria-label="Modo de mapa">
                            <button type="button" class="mine-tool-btn active" id="btnMode3D"><i class="fas fa-cube"></i> 3D Satélite</button>
                            <button type="button" class="mine-tool-btn" id="btnModeGmap"><i class="fas fa-map-marked-alt"></i> Google Maps</button>
                        </div>
                        <button type="button" class="mine-tool-btn ghost" id="btnMineOrbit" title="Activar/pausar recorrido 3D automático"><i class="fas fa-play"></i> <span>Recorrido 3D</span></button>
                        <button type="button" class="mine-tool-btn ghost" id="btnMineLabels" title="Mostrar u ocultar etiquetas y límites"><i class="fas fa-tags"></i></button>
                        <button type="button" class="mine-tool-btn ghost" id="btnMineFullscreen" title="Pantalla completa"><i class="fas fa-expand"></i></button>
                        <a href="${gmapExtUrl}" target="_blank" rel="noopener" class="mine-tool-btn ghost" title="Abrir en Google Maps"><i class="fas fa-external-link-alt"></i></a>
                    </div>
                </div>
                <div class="mine-map-stage">
                    <div id="sanRafaelMap" class="mine-map-canvas"></div>
                    <iframe id="sanRafaelGmap" class="mine-gmap-frame" style="display:none;" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen title="Google Maps Mina San Rafael"></iframe>
                    <div class="mine-coords-float" id="mineCoordsFloat">
                        <strong>Mina San Rafael · Zona 19S</strong>
                        <span id="mineZoomReadout">Altitud terreno 3D · Inclinación 62°</span>
                    </div>
                    <div class="mine-hud-bottom" id="mineHudBottom">
                        <div class="mine-presets">
                            <button type="button" class="mine-poi-btn" data-cam="mina"><i class="fas fa-hard-hat"></i> Mina Principal</button>
                            <button type="button" class="mine-poi-btn" data-cam="panoramica"><i class="fas fa-mountain"></i> Vista Panorámica</button>
                            <button type="button" class="mine-poi-btn" data-cam="cercana"><i class="fas fa-search-plus"></i> Acercamiento</button>
                            <button type="button" class="mine-poi-btn" data-cam="cenital"><i class="fas fa-layer-group"></i> Cenital 2D</button>
                        </div>
                        <div class="mine-gesture-hint"><i class="fas fa-mouse"></i> Arrastra: avanzar · Rueda: zoom · Clic derecho: rotar / inclinar 3D</div>
                    </div>
                </div>
            </section>
            <div class="ph">
                <div>
                    <h1>${uiIcon('pick')} Dashboard MINSUR</h1>
                    <p>Resumen de operaciones - Mina San Rafael</p>
                </div>
            </div>
            <div class="dash-grid">
                <div class="dash-card blue clickable" data-go="reportes">
                    <div style="width:50px;height:50px;border-radius:50%;background:#dbeafe;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                        <i class="fas fa-clipboard-list" style="color:#1e40af;font-size:22px;"></i>
                    </div>
                    <div class="number">${reportes.length}</div>
                    <div class="label">Total Reportes</div>
                </div>
                <div class="dash-card green ${perms.puedeVerPersonal(rRol) ? 'clickable' : ''}" ${perms.puedeVerPersonal(rRol) ? 'data-go="personal"' : ''}>
                    <div style="width:50px;height:50px;border-radius:50%;background:#dcfce7;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                        <i class="fas fa-users" style="color:#16a34a;font-size:22px;"></i>
                    </div>
                    <div class="number">${personal.length}</div>
                    <div class="label">Total Personal</div>
                </div>
                <div class="dash-card purple ${perms.puedeVerPersonal(rRol) ? 'clickable' : ''}" ${perms.puedeVerPersonal(rRol) ? 'data-go="personal"' : ''}>
                    <div style="width:50px;height:50px;border-radius:50%;background:#ede9fe;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                        <i class="fas fa-user-check" style="color:#7c3aed;font-size:22px;"></i>
                    </div>
                    <div class="number">${activos.length}</div>
                    <div class="label">Personal Activo</div>
                </div>
                <div class="dash-card red ${perms.puedeVerIncidencias(rRol) ? 'clickable' : ''}" ${perms.puedeVerIncidencias(rRol) ? 'data-go="incidencias"' : ''}>
                    <div style="width:50px;height:50px;border-radius:50%;background:#fee2e2;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;">
                        <i class="fas fa-exclamation-triangle" style="color:#dc2626;font-size:22px;"></i>
                    </div>
                    <div class="number">${totalInc}</div>
                    <div class="label">Total Incidencias</div>
                </div>
            </div>

            <div class="two-col-grid">
                <div class="card">
                    <div class="card-hd"><span class="card-title">${uiIcon('necktie')} Personal por Cargo</span></div>
                    <div class="card-body">
                        ${cargos.length ? cargos.map(([k, v]) => `
                            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-light);">
                                <span>${u(k)}</span><span class="bdg bdg-blue">${v}</span>
                            </div>`).join('') : '<p style="color:var(--text-3);text-align:center;">Sin datos</p>'}
                    </div>
                </div>
                <div class="card">
                    <div class="card-hd"><span class="card-title">${uiIcon('construction')} Personal por Área</span></div>
                    <div class="card-body">
                        ${areas.length ? areas.map(([k, v]) => `
                            <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-light);">
                                <span>${u(k)}</span><span class="bdg bdg-orange">${v}</span>
                            </div>`).join('') : '<p style="color:var(--text-3);text-align:center;">Sin datos</p>'}
                    </div>
                </div>
            </div>

            <div class="card" style="margin-bottom:20px;">
                <div class="card-hd"><span class="card-title">${uiIcon('warning')} Incidencias por Gravedad</span></div>
                <div class="card-body">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;">
                        ${grav.length ? grav.map(([k, v]) => {
                            const c = k === 'Crítica' ? '#dc2626' : k === 'Alta' ? '#ea580c' : k === 'Media' ? '#ca8a04' : '#16a34a';
                            return `<div style="text-align:center;padding:10px;background:var(--bg);border-radius:8px;">
                                <div style="font-size:22px;font-weight:700;color:${c};">${v}</div>
                                <div style="font-size:12px;color:var(--text-2);">${u(k)}</div>
                            </div>`;
                        }).join('') : '<p style="color:var(--text-3);text-align:center;">Sin incidencias</p>'}
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-hd">
                    <span class="card-title">${uiIcon('page')} Últimos Reportes</span>
                    <button class="btn btn-outline btn-sm" id="dashVerTodos">Ver todos</button>
                </div>
                <div class="tbl-wrap">
                    <table>
                        <thead><tr><th>Fecha</th><th>Turno</th><th>Supervisor</th><th>Prioridad</th><th>Estado</th><th></th></tr></thead>
                        <tbody>
                            ${reportes.slice(0, 5).map(r => {
                                const pc = prioridadBadgeClass(r.prioridad);
                                const ec = estadoBadgeClass(r.estado);
                                return `<tr>
                                    <td>${formatDateOnly(r.fecha)}</td>
                                    <td>${u(r.turno)}</td>
                                    <td><strong>${u(r.supervisor)}</strong></td>
                                    <td><span class="bdg ${pc}">${u(r.prioridad || 'Media')}</span></td>
                                    <td><span class="bdg ${ec}">${u(r.estado || 'Pendiente')}</span></td>
                                    <td><button class="btn btn-outline btn-sm btn-icon" data-ver-rep="${r._id}" title="Ver reporte">${uiIcon('eye')}</button></td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
        mc.querySelectorAll('[data-go]').forEach(c => c.addEventListener('click', () => navigate(c.dataset.go)));
        document.getElementById('dashVerTodos')?.addEventListener('click', () => navigate('reportes'));
        mc.querySelectorAll('[data-ver-rep]').forEach(b => b.addEventListener('click', () => navigate('reporte-ver', b.dataset.verRep)));

        initSanRafaelMap(gmapEmbedUrl);
    }

    function initSanRafaelMap(gmapEmbedUrl) {
        const CENTER = [-70.3207, -14.2327];
        const PRESETS = {
            mina: { center: CENTER, zoom: 14.7, pitch: 62, bearing: -28 },
            panoramica: { center: [-70.322, -14.236], zoom: 12.9, pitch: 68, bearing: 22 },
            cercana: { center: [-70.3207, -14.2327], zoom: 16.0, pitch: 58, bearing: -52 },
            cenital: { center: CENTER, zoom: 14.5, pitch: 0, bearing: 0 }
        };

        const mapEl = document.getElementById('sanRafaelMap');
        const gmapEl = document.getElementById('sanRafaelGmap');
        const hudEl = document.getElementById('mineHudBottom');
        const coordsEl = document.getElementById('mineCoordsFloat');
        const btn3D = document.getElementById('btnMode3D');
        const btnGmap = document.getElementById('btnModeGmap');
        const btnOrbit = document.getElementById('btnMineOrbit');
        const btnLabels = document.getElementById('btnMineLabels');
        const btnFs = document.getElementById('btnMineFullscreen');
        const readout = document.getElementById('mineZoomReadout');
        const heroCard = document.getElementById('mineHeroCard');
        if (!mapEl || !gmapEl) return;

        let labelsVisible = true;
        let isOrbiting = false;
        let mode = '3d';

        const stopOrbit = () => {
            isOrbiting = false;
            if (state.mineOrbitFrame) {
                cancelAnimationFrame(state.mineOrbitFrame);
                state.mineOrbitFrame = null;
            }
            if (btnOrbit) {
                btnOrbit.classList.remove('orbiting');
                btnOrbit.innerHTML = '<i class="fas fa-play"></i> <span>Recorrido 3D</span>';
            }
        };

        const setMode = next => {
            mode = next;
            if (next === 'gmap') {
                stopOrbit();
                if (!gmapEl.getAttribute('src')) gmapEl.setAttribute('src', gmapEmbedUrl);
                mapEl.style.display = 'none';
                gmapEl.style.display = 'block';
                if (hudEl) hudEl.style.display = 'none';
                if (coordsEl) coordsEl.style.display = 'none';
                btn3D?.classList.remove('active');
                btnGmap?.classList.add('active');
                if (btnOrbit) btnOrbit.style.display = 'none';
                if (btnLabels) btnLabels.style.display = 'none';
            } else {
                gmapEl.style.display = 'none';
                mapEl.style.display = 'block';
                if (hudEl) hudEl.style.display = 'flex';
                if (coordsEl) coordsEl.style.display = 'flex';
                btnGmap?.classList.remove('active');
                btn3D?.classList.add('active');
                if (btnOrbit) btnOrbit.style.display = 'inline-flex';
                if (btnLabels) btnLabels.style.display = 'inline-flex';
                if (state.mineMap) setTimeout(() => state.mineMap?.resize(), 80);
            }
        };

        btn3D?.addEventListener('click', () => {
            if (!window.maplibregl || !state.mineMap) { setMode('gmap'); return; }
            setMode('3d');
        });
        btnGmap?.addEventListener('click', () => setMode('gmap'));

        btnFs?.addEventListener('click', () => {
            if (!heroCard) return;
            if (!document.fullscreenElement) {
                heroCard.requestFullscreen?.().catch(() => {});
            } else {
                document.exitFullscreen?.().catch(() => {});
            }
        });

        if (!window.maplibregl) {
            setMode('gmap');
            return;
        }

        let map;
        try {
            map = new window.maplibregl.Map({
                container: 'sanRafaelMap',
                center: PRESETS.mina.center,
                zoom: PRESETS.mina.zoom,
                pitch: PRESETS.mina.pitch,
                bearing: PRESETS.mina.bearing,
                maxPitch: 80,
                minZoom: 5,
                maxZoom: 18,
                antialias: true,
                style: {
                    version: 8,
                    sources: {
                        satellite: {
                            type: 'raster',
                            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
                            tileSize: 256,
                            maxzoom: 18,
                            attribution: 'Satélite: Esri'
                        },
                        labels: {
                            type: 'raster',
                            tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
                            tileSize: 256,
                            maxzoom: 18
                        },
                        terrain: {
                            type: 'raster-dem',
                            tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
                            tileSize: 256,
                            maxzoom: 15,
                            encoding: 'terrarium'
                        }
                    },
                    layers: [
                        { id: 'satellite-layer', type: 'raster', source: 'satellite' },
                        { id: 'labels-layer', type: 'raster', source: 'labels', paint: { 'raster-opacity': 0.9 } }
                    ],
                    terrain: { source: 'terrain', exaggeration: 1.55 }
                }
            });
        } catch (e) {
            setMode('gmap');
            return;
        }

        state.mineMap = map;
        map.addControl(new window.maplibregl.NavigationControl({ visualizePitch: true, showCompass: true, showZoom: true }), 'top-right');
        map.addControl(new window.maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-right');

        const updateReadout = () => {
            if (!readout || !state.mineMap) return;
            const z = map.getZoom().toFixed(1);
            const p = Math.round(map.getPitch());
            const b = Math.round(map.getBearing());
            readout.textContent = `Zoom ${z} · Inclinación ${p}° · Rumbo ${b}°`;
        };
        map.on('move', updateReadout);
        map.on('dragstart', stopOrbit);
        map.on('wheel', stopOrbit);
        map.on('touchstart', stopOrbit);

        const mainMarkerEl = document.createElement('div');
        mainMarkerEl.className = 'mine-marker';
        mainMarkerEl.innerHTML = `<img src="./assets/img/logo3.png" alt="MINSUR"><span>Mina San Rafael</span>`;
        new window.maplibregl.Marker({ element: mainMarkerEl, anchor: 'bottom' })
            .setLngLat(CENTER)
            .setPopup(new window.maplibregl.Popup({ className: 'mine-popup', offset: 18 }).setHTML(
                '<h4>MINSUR S.A. — Mina San Rafael</h4><p>Operación minera subterránea de estaño.<br><strong>Ubicación:</strong> Antauta, Melgar, Puno.<br><strong>Altitud:</strong> 4,500 – 5,000 m s. n. m.</p>'
            ))
            .addTo(map);

        const refPoints = [
            { lngLat: [-70.3145, -14.2298], title: 'Zona Operaciones / Accesos', desc: 'Referencia del entorno operativo al noreste del punto central.' },
            { lngLat: [-70.3285, -14.2368], title: 'Sector Cordillera Quenamari', desc: 'Relieve andino circundante en la Cordillera Oriental de Puno.' }
        ];
        refPoints.forEach(pt => {
            const el = document.createElement('div');
            el.className = 'mine-marker-sub';
            el.title = pt.title;
            new window.maplibregl.Marker({ element: el })
                .setLngLat(pt.lngLat)
                .setPopup(new window.maplibregl.Popup({ className: 'mine-popup', offset: 12 }).setHTML(`<h4>${pt.title}</h4><p>${pt.desc}</p>`))
                .addTo(map);
        });

        map.on('load', () => {
            if (typeof map.setSky === 'function') {
                map.setSky({
                    'sky-color': '#1d4ed8',
                    'sky-horizon-blend': 0.55,
                    'horizon-color': '#dbeafe',
                    'horizon-fog-blend': 0.5,
                    'fog-color': '#cbd5e1',
                    'fog-ground-blend': 0.35
                });
            }
            updateReadout();
        });

        document.querySelectorAll('.mine-poi-btn[data-cam]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (mode !== '3d') setMode('3d');
                stopOrbit();
                const cfg = PRESETS[btn.dataset.cam] || PRESETS.mina;
                map.flyTo({ ...cfg, duration: 1800, essential: true });
            });
        });

        btnLabels?.addEventListener('click', () => {
            labelsVisible = !labelsVisible;
            if (map.getLayer('labels-layer')) {
                map.setLayoutProperty('labels-layer', 'visibility', labelsVisible ? 'visible' : 'none');
            }
            btnLabels.classList.toggle('active', !labelsVisible);
        });

        const stepOrbit = () => {
            if (!isOrbiting || !state.mineMap) return;
            map.setBearing((map.getBearing() + 0.18) % 360);
            state.mineOrbitFrame = requestAnimationFrame(stepOrbit);
        };
        btnOrbit?.addEventListener('click', () => {
            if (mode !== '3d') setMode('3d');
            if (isOrbiting) {
                stopOrbit();
            } else {
                isOrbiting = true;
                btnOrbit.classList.add('orbiting');
                btnOrbit.innerHTML = '<i class="fas fa-pause"></i> <span>Pausar</span>';
                if (map.getPitch() < 45) map.easeTo({ pitch: 62, duration: 700 });
                state.mineOrbitFrame = requestAnimationFrame(stepOrbit);
            }
        });
    }

    // ========================================================
    // 2. REPORTES (LISTA + EXPORTAR + CREAR + VER)
    // ========================================================
    function exportarCSV(lista) {
        const rows = [['Fecha', 'Turno', 'Supervisor', 'Área', 'Personal', 'Incidencias', 'Prioridad', 'Estado']];
        lista.forEach(r => rows.push([
            formatDateOnly(r.fecha), r.turno || '', r.supervisor || '', r.area || '',
            (r.personal || []).length, (r.incidencias_generales || []).length,
            r.prioridad || 'Media', r.estado || 'Pendiente'
        ]));
        const csv = rows.map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
        const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `reportes_minsur_${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
    }

    function renderReportes(mc, db, user, showConfirm) {
        const f = state.filtrosReportes;
        const canDel = perms.puedeEliminar(user?.rol || '');
        const lista = [...db.reportes_guardia]
            .filter(r => {
                if (f.buscar && !((r.descripcion || '').toLowerCase().includes(f.buscar.toLowerCase()) || (r.observaciones || '').toLowerCase().includes(f.buscar.toLowerCase()))) return false;
                if (f.fecha_desde && r.fecha < f.fecha_desde) return false;
                if (f.fecha_hasta && r.fecha > f.fecha_hasta) return false;
                if (f.turno && r.turno !== f.turno) return false;
                if (f.prioridad && r.prioridad !== f.prioridad) return false;
                return true;
            })
            .sort((a, b) => b.fecha.localeCompare(a.fecha));

        const turnos = ['06:00-14:00', '14:00-22:00', '22:00-06:00'];
        const prioridades = ['Baja', 'Media', 'Alta', 'Crítica'];

        mc.innerHTML += `
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                    <h1 style="margin-top:4px;"><i class="fas fa-clipboard-list"></i> Reportes de Guardia</h1>
                    <p><i class="fas fa-database"></i> ${lista.length} registros encontrados</p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button class="btn btn-primary" id="btnNuevoRep"><i class="fas fa-plus"></i> Nuevo</button>
                    <button class="btn btn-outline" id="btnExportRep"><i class="fas fa-file-export"></i> Exportar CSV</button>
                </div>
            </div>
            <div class="card" style="margin-bottom:16px;">
                <div class="card-body" style="padding:12px 18px;">
                    <form id="formFiltroRep" class="fbar">
                        <div class="fg"><label><i class="fas fa-search"></i> Buscar</label><input type="text" name="buscar" class="fc" placeholder="Buscar en descripción..." value="${u(f.buscar || '')}"></div>
                        <div class="fg"><label><i class="fas fa-calendar"></i> Fecha Desde</label><input type="date" name="fecha_desde" class="fc" value="${u(f.fecha_desde || '')}"></div>
                        <div class="fg"><label><i class="fas fa-calendar"></i> Fecha Hasta</label><input type="date" name="fecha_hasta" class="fc" value="${u(f.fecha_hasta || '')}"></div>
                        <div class="fg">
                            <label><i class="fas fa-clock"></i> Turno</label>
                            <select name="turno" class="fc"><option value="">Todos</option>${turnos.map(t => `<option value="${t}" ${f.turno === t ? 'selected' : ''}>${t}</option>`).join('')}</select>
                        </div>
                        <div class="fg">
                            <label><i class="fas fa-flag"></i> Prioridad</label>
                            <select name="prioridad" class="fc"><option value="">Todas</option>${prioridades.map(p => `<option value="${p}" ${f.prioridad === p ? 'selected' : ''}>${p}</option>`).join('')}</select>
                        </div>
                        <div style="display:flex;gap:6px;align-items:flex-end;">
                            <button type="submit" class="btn btn-primary btn-sm"><i class="fas fa-search"></i> Filtrar</button>
                            <button type="button" id="btnLimpiarRep" class="btn btn-outline btn-sm"><i class="fas fa-undo"></i> Limpiar</button>
                        </div>
                    </form>
                </div>
            </div>
            <div class="card">
                <div class="tbl-wrap">
                    <table class="table-modern">
                        <thead><tr>
                            <th>Fecha</th><th>Turno</th><th>Supervisor</th><th>Personal</th><th>Incidencias</th><th>Prioridad</th><th>Estado</th><th>Acciones</th>
                        </tr></thead>
                        <tbody>
                            ${lista.length ? lista.map(r => {
                                const pc = prioridadBadgeClass(r.prioridad);
                                const ec = estadoBadgeClass(r.estado);
                                return `<tr>
                                    <td>${formatDateOnly(r.fecha)}</td>
                                    <td>${u(r.turno)}</td>
                                    <td><strong>${u(r.supervisor)}</strong></td>
                                    <td>${(r.personal || []).length}</td>
                                    <td>${(r.incidencias_generales || []).length}</td>
                                    <td><span class="bdg ${pc}">${u(r.prioridad || 'Media')}</span></td>
                                    <td><span class="bdg ${ec}">${u(r.estado || 'Pendiente')}</span></td>
                                    <td style="display:flex;gap:5px;">
                                        <button class="btn btn-outline btn-sm btn-icon" data-ver="${r._id}" title="Ver"><i class="fas fa-eye"></i></button>
                                        <button class="btn btn-outline btn-sm btn-icon" data-edit-rep="${r._id}" title="Editar"><i class="fas fa-edit"></i></button>
                                        ${canDel ? `<button class="btn btn-danger btn-sm btn-icon" data-del="${r._id}" title="Eliminar"><i class="fas fa-trash-alt"></i></button>` : ''}
                                    </td>
                                </tr>`;
                            }).join('') : `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-3);"><i class="fas fa-inbox"></i> No hay reportes registrados</td></tr>`}
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));
        document.getElementById('btnNuevoRep').addEventListener('click', () => navigate('reporte-nuevo'));
        document.getElementById('btnExportRep').addEventListener('click', () => exportarCSV(lista));
        document.getElementById('formFiltroRep').addEventListener('submit', e => {
            e.preventDefault();
            const fd = new FormData(e.target);
            state.filtrosReportes = Object.fromEntries(fd.entries());
            renderApp();
        });
        document.getElementById('btnLimpiarRep').addEventListener('click', () => { state.filtrosReportes = {}; renderApp(); });
        mc.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => navigate('reporte-ver', b.dataset.ver)));
        mc.querySelectorAll('[data-edit-rep]').forEach(b => b.addEventListener('click', () => navigate('reporte-editar', b.dataset.editRep)));
        mc.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
            showConfirm('Eliminar reporte', '¿Seguro que deseas eliminar este reporte de guardia? Esta acción no se puede deshacer.', () => {
                const d = loadData();
                d.reportes_guardia = d.reportes_guardia.filter(x => x._id !== b.dataset.del);
                if (saveData(d)) showFlash('Reporte eliminado correctamente.');
                renderApp();
            });
        }));
    }

    function renderReporteVer(mc, db, id) {
        const rep = db.reportes_guardia.find(r => r._id === id);
        if (!rep) { navigate('reportes'); return; }
        const pc = { Baja: 'bdg-green', Media: 'bdg-yellow', Alta: 'bdg-orange', Crítica: 'bdg-red' }[rep.prioridad || 'Media'] || 'bdg-gray';
        const ec = rep.estado === 'Completado' ? 'bdg-green' : rep.estado === 'Cancelado' ? 'bdg-red' : 'bdg-yellow';

        mc.innerHTML += `
            <div class="print-header">
                <div class="ph-brand">
                    <img src="./assets/img/logo3.png" alt="MINSUR S.A.">
                    <div>
                        <h2>MINSUR S.A. — UNIDAD MINERA SAN RAFAEL</h2>
                        <p>REPORTE OFICIAL DE GUARDIA · ${formatDateOnly(rep.fecha)} · Turno ${u(rep.turno)}</p>
                    </div>
                </div>
                <div style="text-align:right;font-size:11px;color:#475569;">
                    <div><strong>Código:</strong> ${u(rep._id)}</div>
                    <div><strong>Impreso:</strong> ${new Date().toLocaleDateString('es-PE')}</div>
                </div>
            </div>
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" id="backRep" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Reportes</a>
                    <h1 style="margin-top:4px;">
                        <i class="fas fa-file-alt"></i> ${formatDateOnly(rep.fecha)}
                        <span class="bdg ${ec}">${u(rep.estado || 'Pendiente')}</span>
                        <span class="bdg ${pc}">${u(rep.prioridad || 'Media')}</span>
                    </h1>
                    <p><i class="fas fa-clock"></i> Turno: ${u(rep.turno)} | <i class="fas fa-user"></i> Supervisor: ${u(rep.supervisor)}</p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button class="btn btn-outline" id="btnEditRepV"><i class="fas fa-edit"></i> Editar</button>
                    <button class="btn btn-outline" onclick="window.print()"><i class="fas fa-print"></i> Imprimir / PDF</button>
                </div>
            </div>
            <div class="two-col-grid">
                <div class="card">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-info-circle"></i> Información General</span></div>
                    <div class="card-body">
                        ${[
                            ['Fecha', formatDateOnly(rep.fecha)],
                            ['Turno', rep.turno],
                            ['Supervisor', rep.supervisor],
                            ['Área', rep.area || 'Mina San Rafael'],
                            ['Prioridad', rep.prioridad || 'Media'],
                            ['Estado', rep.estado || 'Pendiente']
                        ].map(([l, v]) => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-light);"><span style="color:var(--text-3);font-size:13px;">${l}</span><span style="font-weight:500;font-size:13px;">${u(v)}</span></div>`).join('')}
                    </div>
                </div>
                <div class="card">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-align-left"></i> Descripción</span></div>
                    <div class="card-body">
                        <p style="font-size:14px;line-height:1.6;">${u(rep.descripcion).replace(/\n/g, '<br>')}</p>
                        ${rep.observaciones ? `<hr style="margin:12px 0;border:none;border-top:1px solid var(--border-light);"><p style="font-size:13px;color:var(--text-2);"><strong>Observaciones:</strong><br>${u(rep.observaciones).replace(/\n/g, '<br>')}</p>` : ''}
                    </div>
                </div>
            </div>
            <div class="card" style="margin-bottom:20px;">
                <div class="card-hd"><span class="card-title"><i class="fas fa-users"></i> Personal Asignado</span></div>
                <div class="tbl-wrap"><table class="table-modern">
                    <thead><tr><th>Nombre</th><th>Cargo</th><th>Actividad</th><th>Incidencias</th></tr></thead>
                    <tbody>${(rep.personal || []).map(p => `<tr><td><strong>${u(p.nombre)}</strong></td><td>${u(p.cargo)}</td><td>${u(p.actividad)}</td><td>${u(p.incidencias || 'Ninguna')}</td></tr>`).join('')}</tbody>
                </table></div>
            </div>
            ${(rep.incidencias_generales || []).length ? `
                <div class="card" style="margin-bottom:20px;">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-exclamation-triangle"></i> Incidencias</span></div>
                    <div class="tbl-wrap"><table class="table-modern">
                        <thead><tr><th>Tipo</th><th>Descripción</th><th>Gravedad</th><th>Acción</th></tr></thead>
                        <tbody>${rep.incidencias_generales.map(i => `<tr>
                            <td><span class="bdg ${i.tipo === 'Seguridad' ? 'bdg-red' : 'bdg-yellow'}">${u(i.tipo)}</span></td>
                            <td>${u(i.descripcion)}</td>
                            <td><span class="bdg ${i.gravedad === 'Crítica' || i.gravedad === 'Alta' ? 'bdg-red' : 'bdg-yellow'}">${u(i.gravedad)}</span></td>
                            <td>${u(i.accion)}</td>
                        </tr>`).join('')}</tbody>
                    </table></div>
                </div>` : ''}
            ${(rep.imagenes || []).length ? `
                <div class="card" style="margin-bottom:20px;">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-camera"></i> Evidencias (${rep.imagenes.length})</span></div>
                    <div class="card-body" style="display:flex;flex-wrap:wrap;gap:12px;">
                        ${rep.imagenes.map((img, idx) => {
                            const src = evidenciaSrc(img);
                            const isVid = /\.(mp4|webm|ogg|mov)$/i.test(img);
                            return `<div class="evidencia-ver-item" data-rep-ev="${idx}" title="Toca para ampliar">
                                ${isVid ? `<video src="${src}" muted style="width:100%;height:100%;object-fit:cover;"></video>` : `<img src="${src}" style="width:100%;height:100%;object-fit:cover;">`}
                            </div>`;
                        }).join('')}
                    </div>
                </div>
                <div class="modal-evidencias" id="modalEvVer">
                    <div class="modal-content">
                        <button class="close-modal" id="closeEvVer"><i class="fas fa-times"></i></button>
                        <div id="evVerBody"></div>
                        <div class="info-modal" id="evVerInfo"></div>
                    </div>
                </div>` : ''}
            <div class="print-footer">
                <div class="print-sign"><strong>${u(rep.supervisor)}</strong><br>Supervisor de Guardia</div>
                <div class="print-sign"><strong>V°B° Jefatura</strong><br>MINSUR S.A. - Seguridad y Operaciones</div>
            </div>
        `;
        document.getElementById('backRep').addEventListener('click', () => navigate('reportes'));
        document.getElementById('btnEditRepV')?.addEventListener('click', () => navigate('reporte-editar', rep._id));
        mc.querySelectorAll('[data-rep-ev]').forEach(el => el.addEventListener('click', () => {
            const img = rep.imagenes[parseInt(el.dataset.repEv, 10)];
            const src = evidenciaSrc(img);
            const isVid = /\.(mp4|webm|ogg|mov)$/i.test(img);
            document.getElementById('evVerBody').innerHTML = isVid ? `<video src="${src}" controls autoplay></video>` : `<img src="${src}">`;
            document.getElementById('evVerInfo').innerHTML = `<strong>Evidencia</strong> · ${formatDateOnly(rep.fecha)} · ${u(rep.supervisor)}`;
            document.getElementById('modalEvVer').classList.add('active');
        }));
        document.getElementById('closeEvVer')?.addEventListener('click', () => {
            document.getElementById('modalEvVer').classList.remove('active');
            document.getElementById('evVerBody').innerHTML = '';
        });
        document.getElementById('modalEvVer')?.addEventListener('click', e => {
            if (e.target.id === 'modalEvVer') {
                e.target.classList.remove('active');
                document.getElementById('evVerBody').innerHTML = '';
            }
        });
    }

    function renderReporteForm(mc, db, user, editId) {
        const rep = editId ? db.reportes_guardia.find(r => r._id === editId) : null;
        const activos = db.personal_mina.filter(p => p.activo);
        const actividades = ['Perforación', 'Voladura', 'Sostenimiento', 'Acarreo', 'Explotación', 'Mantenimiento', 'Seguridad', 'Ventilación', 'Desatado', 'Otro'];
        const tiposInc = ['Seguridad', 'Operacional', 'Ambiental', 'Mecánico', 'Personal', 'Otro'];
        const gravedades = ['Baja', 'Media', 'Alta', 'Crítica'];
        const estados = ['Pendiente', 'Completado', 'Cancelado'];
        let imagenesList = rep ? [...(rep.imagenes || [])] : [];

        const personalRowHtml = (row = null) => {
            const matchPid = row?.personal_id || (row ? (db.personal_mina.find(x => x.nombre === row.nombre)?._id || '') : '');
            return `
            <div class="personal-row">
                <div class="fg"><label>Personal</label><select name="p_id" class="fc" required><option value="">Seleccionar...</option>${activos.map(p => `<option value="${p._id}" ${matchPid === p._id ? 'selected' : ''}>${u(p.nombre)} - ${u(p.cargo)}</option>`).join('')}</select></div>
                <div class="fg"><label>Actividad</label><select name="p_act" class="fc" required><option value="">Seleccionar...</option>${actividades.map(a => `<option value="${a}" ${row?.actividad === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
                <div class="fg"><label>Descripción</label><input type="text" name="p_desc" class="fc" placeholder="Qué hizo..." value="${u(row?.descripcion || '')}"></div>
                <div class="fg" style="display:flex;gap:8px;align-items:flex-end;">
                    <div style="flex:1;min-width:0;"><label>Incidencias</label><input type="text" name="p_inc" class="fc" placeholder="Ninguna" value="${u(row?.incidencias || '')}"></div>
                    <button type="button" class="btn btn-danger btn-sm btn-del-p"><i class="fas fa-times"></i></button>
                </div>
            </div>`;
        };

        const incRowHtml = (row = null) => `
            <div class="incidencia-row">
                <div class="fg"><label>Tipo</label><select name="i_tipo" class="fc"><option value="">Seleccionar...</option>${tiposInc.map(t => `<option value="${t}" ${row?.tipo === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
                <div class="fg"><label>Descripción</label><input type="text" name="i_desc" class="fc" placeholder="Describe la incidencia..." value="${u(row?.descripcion || '')}"></div>
                <div class="fg"><label>Gravedad</label><select name="i_grav" class="fc">${gravedades.map(g => `<option value="${g}" ${(row?.gravedad || 'Baja') === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
                <div class="fg" style="display:flex;gap:8px;align-items:flex-end;">
                    <div style="flex:1;min-width:0;"><label>Acción</label><input type="text" name="i_acc" class="fc" placeholder="Qué se hizo..." value="${u(row?.accion || '')}"></div>
                    <button type="button" class="btn btn-danger btn-sm btn-del-i"><i class="fas fa-times"></i></button>
                </div>
            </div>`;

        const pRowsHtml = (rep?.personal && rep.personal.length) ? rep.personal.map(r => personalRowHtml(r)).join('') : personalRowHtml();
        const iRowsHtml = (rep?.incidencias_generales && rep.incidencias_generales.length) ? rep.incidencias_generales.map(r => incRowHtml(r)).join('') : incRowHtml();

        mc.innerHTML += `
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" id="backRepN" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Reportes</a>
                    <h1 style="margin-top:4px;"><i class="fas ${rep ? 'fa-edit' : 'fa-plus-circle'}"></i> ${rep ? 'Editar Reporte de Guardia' : 'Nuevo Reporte de Guardia'}</h1>
                </div>
            </div>
            <form id="formNuevoRep">
                <div class="card">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-edit"></i> Datos de la Guardia</span></div>
                    <div class="card-body">
                        <div class="fgrid">
                            <div class="fg"><label>Fecha *</label><input type="date" id="rFecha" class="fc" value="${u(rep?.fecha || new Date().toISOString().slice(0, 10))}" required></div>
                            <div class="fg"><label>Turno *</label><select id="rTurno" class="fc" required><option value="">Seleccionar...</option>${['06:00-14:00','14:00-22:00','22:00-06:00'].map(t => `<option value="${t}" ${rep?.turno === t ? 'selected' : ''}>${t.replace('-', ' - ')}</option>`).join('')}</select></div>
                            <div class="fg"><label>Supervisor *</label><input type="text" id="rSup" class="fc" placeholder="Nombre del supervisor" value="${u(rep?.supervisor || '')}" required></div>
                            <div class="fg"><label>Área</label><input type="text" id="rArea" class="fc" value="${u(rep?.area || 'Mina San Rafael')}"></div>
                            <div class="fg"><label>Prioridad</label><select id="rPrio" class="fc">${gravedades.map(p => `<option value="${p}" ${(rep?.prioridad || 'Media') === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
                            <div class="fg"><label>Estado</label><select id="rEstado" class="fc">${estados.map(e => `<option value="${e}" ${(rep?.estado || 'Completado') === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
                            <div class="fg span2"><label>Descripción *</label><textarea id="rDesc" class="fc" rows="3" required>${u(rep?.descripcion || '')}</textarea></div>
                            <div class="fg span2"><label>Observaciones</label><textarea id="rObs" class="fc" rows="2">${u(rep?.observaciones || '')}</textarea></div>
                        </div>
                    </div>
                </div>
                <div class="card" style="margin-top:16px;">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-users"></i> Personal Asignado</span><button type="button" class="btn btn-outline btn-sm" id="addPRow"><i class="fas fa-plus"></i> Agregar Personal</button></div>
                    <div class="card-body" id="pCont">${pRowsHtml}</div>
                </div>
                <div class="card" style="margin-top:16px;">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-exclamation-triangle"></i> Incidencias Generales</span><button type="button" class="btn btn-outline btn-sm" id="addIRow"><i class="fas fa-plus"></i> Agregar Incidencia</button></div>
                    <div class="card-body" id="iCont">${iRowsHtml}</div>
                </div>
                <div class="card" style="margin-top:16px;">
                    <div class="card-hd"><span class="card-title"><i class="fas fa-camera"></i> Evidencias Fotográficas</span></div>
                    <div class="card-body">
                        <label class="upload-zone" for="rImgs">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <strong>Toca aquí para adjuntar fotos</strong> (cámara o galería)
                            <div style="font-size:11px;color:var(--text-3);margin-top:2px;">Se comprimen automáticamente para guardado rápido</div>
                        </label>
                        <input type="file" id="rImgs" accept="image/*" multiple style="display:none;">
                        <div class="ev-preview-grid" id="evPrevGrid"></div>
                    </div>
                </div>
                <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
                    <button type="button" class="btn btn-outline" id="cancelRepN">Cancelar</button>
                    <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> ${rep ? 'Actualizar Reporte' : 'Guardar Reporte'}</button>
                </div>
            </form>
        `;

        const renderEvPreviews = () => {
            const grid = document.getElementById('evPrevGrid');
            if (!grid) return;
            grid.innerHTML = imagenesList.map((img, idx) => {
                const src = evidenciaSrc(img);
                const isVid = /\.(mp4|webm|ogg|mov)$/i.test(img);
                return `<div class="ev-preview-item">
                    ${isVid ? `<video src="${src}" muted style="width:100%;height:100%;object-fit:cover;"></video>` : `<img src="${src}" alt="Evidencia">`}
                    <button type="button" class="ev-preview-del" data-del-ev="${idx}" title="Quitar"><i class="fas fa-times"></i></button>
                </div>`;
            }).join('');
            grid.querySelectorAll('[data-del-ev]').forEach(btn => {
                btn.addEventListener('click', () => {
                    imagenesList.splice(parseInt(btn.dataset.delEv, 10), 1);
                    renderEvPreviews();
                });
            });
        };
        renderEvPreviews();

        document.getElementById('rImgs')?.addEventListener('change', async e => {
            const files = Array.from(e.target.files || []);
            for (const f of files) {
                if (!f.type.startsWith('image/')) continue;
                try {
                    const dataUrl = await compressImage(f, 1000, 0.72);
                    imagenesList.push(dataUrl);
                } catch (err) {}
            }
            e.target.value = '';
            renderEvPreviews();
        });

        document.getElementById('backRepN').addEventListener('click', () => navigate('reportes'));
        document.getElementById('cancelRepN').addEventListener('click', () => navigate('reportes'));
        document.getElementById('addPRow').addEventListener('click', () => document.getElementById('pCont').insertAdjacentHTML('beforeend', personalRowHtml()));
        document.getElementById('addIRow').addEventListener('click', () => document.getElementById('iCont').insertAdjacentHTML('beforeend', incRowHtml()));
        mc.addEventListener('click', e => {
            if (e.target.closest('.btn-del-p')) {
                if (document.querySelectorAll('.personal-row').length > 1) e.target.closest('.personal-row').remove();
            }
            if (e.target.closest('.btn-del-i')) {
                if (document.querySelectorAll('.incidencia-row').length > 1) e.target.closest('.incidencia-row').remove();
            }
        });

        document.getElementById('formNuevoRep').addEventListener('submit', e => {
            e.preventDefault();
            const d = loadData();
            const pList = [];
            document.querySelectorAll('.personal-row').forEach(row => {
                const pid = row.querySelector('[name="p_id"]').value;
                const act = row.querySelector('[name="p_act"]').value;
                const pObj = d.personal_mina.find(x => x._id === pid);
                if (pObj && act) {
                    pList.push({
                        personal_id: pid, nombre: pObj.nombre, cargo: pObj.cargo, area: pObj.area,
                        actividad: act,
                        descripcion: row.querySelector('[name="p_desc"]').value.trim(),
                        incidencias: row.querySelector('[name="p_inc"]').value.trim() || 'Ninguna'
                    });
                }
            });
            const iList = [];
            document.querySelectorAll('.incidencia-row').forEach(row => {
                const tipo = row.querySelector('[name="i_tipo"]').value;
                const desc = row.querySelector('[name="i_desc"]').value.trim();
                if (tipo && desc) {
                    iList.push({
                        tipo, descripcion: desc,
                        gravedad: row.querySelector('[name="i_grav"]').value,
                        accion: row.querySelector('[name="i_acc"]').value.trim()
                    });
                }
            });
            const obj = {
                _id: rep ? rep._id : genId('r'),
                fecha: document.getElementById('rFecha').value,
                hora: rep ? rep.hora : new Date().toTimeString().slice(0, 5),
                turno: document.getElementById('rTurno').value,
                supervisor: document.getElementById('rSup').value.trim(),
                area: document.getElementById('rArea').value.trim() || 'Mina San Rafael',
                prioridad: document.getElementById('rPrio').value,
                descripcion: document.getElementById('rDesc').value.trim(),
                observaciones: document.getElementById('rObs').value.trim(),
                personal: pList,
                incidencias_generales: iList,
                imagenes: imagenesList,
                estado: document.getElementById('rEstado').value,
                created_by: rep ? rep.created_by : user.nombre
            };
            if (rep) {
                const idx = d.reportes_guardia.findIndex(x => x._id === rep._id);
                if (idx >= 0) d.reportes_guardia[idx] = obj;
                showFlash('Reporte actualizado correctamente.');
            } else {
                d.reportes_guardia.unshift(obj);
                showFlash('Reporte registrado correctamente.');
            }
            saveData(d);
            navigate('reportes');
        });
    }

    // ========================================================
    // 3. SEGURIDAD (GRÁFICO DE ABANICO VISIÓN ZERO)
    // ========================================================
    function renderSeguridad(mc, db) {
        const reportes = db.reportes_guardia;
        const incAll = [];
        reportes.forEach(r => {
            const yr = parseInt((r.fecha || '2026').slice(0, 4), 10);
            (r.incidencias_generales || []).forEach(inc => incAll.push({ yr, ...inc }));
        });
        const years = [...new Set(incAll.map(i => i.yr))].sort((a, b) => a - b);
        const safeYears = years.length ? years : [2024, 2025, 2026];

        const gravOrder = ['Crítica', 'Alta', 'Media', 'Baja'].filter(g => incAll.some(i => i.gravedad === g));
        const gravCols = gravOrder.length ? gravOrder : ['Crítica', 'Alta', 'Media', 'Baja'];
        const gravData = {};
        gravCols.forEach(g => { gravData[g] = safeYears.map(y => incAll.filter(i => i.yr === y && i.gravedad === g).length); });

        const tipoCols = [...new Set(incAll.map(i => i.tipo).filter(Boolean))];
        const safeTipoCols = tipoCols.length ? tipoCols : ['Seguridad', 'Operacional'];
        const tipoData = {};
        safeTipoCols.forEach(t => { tipoData[t] = safeYears.map(y => incAll.filter(i => i.yr === y && i.tipo === t).length); });

        const incSeg = incAll.filter(i => i.tipo === 'Seguridad').length;
        const incOp = incAll.filter(i => i.tipo === 'Operacional').length;

        mc.innerHTML += `
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                    <h1 style="margin-top:4px;"><i class="fas fa-shield-alt"></i> Seguridad MINSUR</h1>
                    <p><i class="fas fa-hard-hat"></i> Desempeño histórico y políticas de seguridad minera</p>
                </div>
            </div>
            <div class="meta-grid">
                <div class="meta-card"><div class="number">${reportes.length}</div><div class="label"><i class="fas fa-clipboard-list"></i> Total Reportes</div></div>
                <div class="meta-card"><div class="number" style="color:#dc2626;">${incAll.length}</div><div class="label"><i class="fas fa-exclamation-triangle"></i> Total Incidentes</div></div>
                <div class="meta-card"><div class="number" style="color:#16a34a;">${incSeg}</div><div class="label"><i class="fas fa-shield-alt"></i> Incidentes de Seguridad</div></div>
                <div class="meta-card"><div class="number" style="color:#7c3aed;">${incOp}</div><div class="label"><i class="fas fa-cogs"></i> Incidentes Operacionales</div></div>
            </div>
            <div class="grafico-abanico">
                <div class="banner">DESEMPEÑO HISTÓRICO Y METAS DE SEGURIDAD Y SALUD</div>
                <div class="abanico-wrap">
                    <svg id="svgAbanico" viewBox="0 0 1400 760"></svg>
                </div>
                <div class="data-panel">
                    <h3>${uiIcon('chart')} Datos del gráfico</h3>
                    <div class="legend">
                        <span><i class="sw" style="background:#29ABE2"></i>Año</span>
                        <span><i class="sw" style="background:#173A64"></i>Total</span>
                        <span><i class="sw" style="background:#C0158A"></i>Categoría principal (izq)</span>
                        <span><i class="sw" style="background:#2FA24C"></i>Otras categorías (izq)</span>
                        <span><i class="sw" style="background:#F5941F"></i>Categorías (der)</span>
                    </div>
                    <div id="abanicoTables"></div>
                </div>
            </div>
        `;
        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));

        // Dibujar SVG abanico
        const svg = document.getElementById('svgAbanico');
        const CX = 700, CY = 700, R0 = 120, RING_H = 60, HEADER_H = 70, BANNER_H = 65;
        const deg2rad = d => d * Math.PI / 180;
        const pol = (r, a) => ({ x: CX + r * Math.cos(deg2rad(a)), y: CY - r * Math.sin(deg2rad(a)) });
        const sectorPath = (r0, r1, a0, a1) => {
            const p1 = pol(r1, a0), p2 = pol(r1, a1), p3 = pol(r0, a1), p4 = pol(r0, a0);
            const large = Math.abs(a0 - a1) > 180 ? 1 : 0;
            return `M ${p1.x} ${p1.y} A ${r1} ${r1} 0 ${large} 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${r0} ${r0} 0 ${large} 0 ${p4.x} ${p4.y} Z`;
        };
        const arcPath = (r, a0, a1) => {
            const p1 = pol(r, a0), p2 = pol(r, a1);
            return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${Math.abs(a0 - a1) > 180 ? 1 : 0} 1 ${p2.x} ${p2.y}`;
        };
        const svgEl = (tag, attrs) => {
            const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
            Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
            return el;
        };

        const defs = svgEl('defs', {});
        svg.appendChild(defs);
        const dataTop = R0 + safeYears.length * RING_H;
        const headerR1 = dataTop + HEADER_H;
        const bannerR1 = headerR1 + BANNER_H;
        const pad = 24;
        svg.setAttribute('viewBox', `${CX - bannerR1 - pad} ${CY - bannerR1 - pad} ${(bannerR1 + pad) * 2} ${bannerR1 + pad + 32}`);

        [{ a0: 180, a1: 90, label: 'INCIDENTES POR GRAVEDAD' }, { a0: 90, a1: 0, label: 'INCIDENTES POR TIPO' }].forEach(b => {
            svg.appendChild(svgEl('path', { d: sectorPath(headerR1, bannerR1, b.a0, b.a1), fill: '#173A64' }));
            const id = 'bp_' + b.a0;
            defs.appendChild(svgEl('path', { d: arcPath(bannerR1 - BANNER_H / 2, b.a0 - 2, b.a1 + 2), id, fill: 'none' }));
            const t = svgEl('text', { fill: '#fff', 'font-size': safeYears.length <= 1 ? '20' : '24', 'font-weight': '800', 'letter-spacing': '1.5' });
            const tp = svgEl('textPath', { href: '#' + id, startOffset: '50%', 'text-anchor': 'middle' });
            tp.textContent = b.label;
            t.appendChild(tp);
            svg.appendChild(t);
        });

        const drawSide = (side, cols, startA, dataObj) => {
            const step = 90 / cols.length;
            const totalFor = yi => Object.values(dataObj).reduce((s, arr) => s + (arr[yi] || 0), 0);
            cols.forEach((col, i) => {
                const a0 = startA - i * step, a1 = startA - (i + 1) * step;
                const fill = col === 'Año' ? '#29ABE2' : col === 'Total' ? '#173A64' : side === 'left' ? (col === gravCols[0] ? '#C0158A' : '#2FA24C') : '#F5941F';
                svg.appendChild(svgEl('path', { d: sectorPath(dataTop, headerR1, a0, a1), fill: (col === 'Total' || col === 'Año') ? '#173A64' : '#AEB4BA', stroke: '#fff', 'stroke-width': 1.5 }));
                const midA = (a0 + a1) / 2;
                const lp = pol(dataTop + HEADER_H / 2, midA);
                const rot = 90 - midA;
                const txt = svgEl('text', { x: lp.x, y: lp.y, fill: (col === 'Total' || col === 'Año') ? '#fff' : '#28313a', 'font-size': '12', 'font-weight': '700', 'text-anchor': 'middle', transform: `rotate(${rot} ${lp.x} ${lp.y})` });
                txt.textContent = col;
                svg.appendChild(txt);

                safeYears.forEach((yr, yi) => {
                    const r0 = R0 + yi * RING_H, r1 = r0 + RING_H;
                    svg.appendChild(svgEl('path', { d: sectorPath(r0, r1, a0, a1), fill, stroke: '#fff', 'stroke-width': 1.4 }));
                    const val = col === 'Año' ? yr : col === 'Total' ? totalFor(yi) : (dataObj[col]?.[yi] ?? 0);
                    const p2 = pol((r0 + r1) / 2, midA);
                    const t2 = svgEl('text', { x: p2.x, y: p2.y, fill: '#fff', 'font-size': '15', 'font-weight': '700', 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${rot} ${p2.x} ${p2.y})` });
                    t2.textContent = val;
                    svg.appendChild(t2);
                });
            });
        };

        drawSide('left', ['Año', 'Total', ...gravCols], 180, gravData);
        drawSide('right', ['Total', ...safeTipoCols], 90, tipoData);

        const c1 = svgEl('text', { x: CX, y: CY - 76, 'text-anchor': 'middle', 'font-size': '34', 'font-weight': '900', fill: '#111' });
        c1.textContent = 'VISIÓN'; svg.appendChild(c1);
        const c2 = svgEl('text', { x: CX, y: CY - 30, 'text-anchor': 'middle', 'font-size': '38', 'font-weight': '900', fill: '#111' });
        c2.textContent = 'ZERO'; svg.appendChild(c2);
        svg.appendChild(svgEl('line', { x1: CX - bannerR1 - 14, y1: CY + 6, x2: CX + bannerR1 + 14, y2: CY + 6, stroke: '#E2261C', 'stroke-width': 4 }));

        const buildTbl = (title, cols, dataObj) => `
            <strong>${title}</strong>
            <div class="tbl-wrap"><table><thead><tr><th>Año</th>${cols.map(c => `<th>${u(c)}</th>`).join('')}<th>Total</th></tr></thead>
            <tbody>${safeYears.map((yr, yi) => {
                const tot = cols.reduce((s, c) => s + (dataObj[c]?.[yi] || 0), 0);
                return `<tr><td class="rowhead">${yr}</td>${cols.map(c => `<td>${dataObj[c]?.[yi] || 0}</td>`).join('')}<td class="rowhead">${tot}</td></tr>`;
            }).join('')}</tbody></table></div>`;
        document.getElementById('abanicoTables').innerHTML = buildTbl('Incidentes por Gravedad', gravCols, gravData) + buildTbl('Incidentes por Tipo', safeTipoCols, tipoData);
    }

    // ========================================================
    // 4. PERSONAL MINA
    // ========================================================
    function renderPersonal(mc, db, user, showConfirm) {
        const f = state.filtrosPersonal;
        const canDel = perms.puedeEliminar(user?.rol || '');
        const lista = [...db.personal_mina]
            .filter(p => {
                if (f.area && p.area !== f.area) return false;
                if (f.cargo && p.cargo !== f.cargo) return false;
                if (f.turno_asignado && p.turno_asignado !== f.turno_asignado) return false;
                if (f.buscar) {
                    const q = f.buscar.toLowerCase();
                    if (!((p.nombre || '').toLowerCase().includes(q) || (p.dni || '').includes(q) || (p.cargo || '').toLowerCase().includes(q))) return false;
                }
                return true;
            })
            .sort((a, b) => a.nombre.localeCompare(b.nombre));

        const areas = ['Operaciones', 'Explotación', 'Acarreo', 'Mantenimiento', 'Seguridad', 'Ventilación', 'Geomecánica'];
        const cargos = ['Jefe de Guardia', 'Supervisor', 'Operador', 'Técnico', 'Ayudante', 'Seguridad', 'Mecánico', 'Electricista'];
        const turnos = ['06:00-14:00', '14:00-22:00', '22:00-06:00'];

        mc.innerHTML += `
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                    <h1 style="margin-top:4px;"><i class="fas fa-users"></i> Personal Mina</h1>
                    <p><i class="fas fa-database"></i> ${lista.length} registros</p>
                </div>
                <button class="btn btn-primary" id="btnNuevoP"><i class="fas fa-plus"></i> Nuevo Personal</button>
            </div>
            <div class="card" style="margin-bottom:16px;"><div class="card-body" style="padding:12px 18px;">
                <form id="formFiltroP" class="fbar">
                    <div class="fg"><label>Buscar</label><input type="text" name="buscar" class="fc" placeholder="Nombre, DNI, cargo..." value="${u(f.buscar || '')}"></div>
                    <div class="fg"><label>Área</label><select name="area" class="fc"><option value="">Todas</option>${areas.map(a => `<option value="${a}" ${f.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
                    <div class="fg"><label>Cargo</label><select name="cargo" class="fc"><option value="">Todos</option>${cargos.map(c => `<option value="${c}" ${f.cargo === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
                    <div class="fg"><label>Turno</label><select name="turno_asignado" class="fc"><option value="">Todos</option>${turnos.map(t => `<option value="${t}" ${f.turno_asignado === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
                    <div style="display:flex;gap:6px;align-items:flex-end;">
                        <button type="submit" class="btn btn-primary btn-sm"><i class="fas fa-search"></i> Filtrar</button>
                        <button type="button" id="btnLimpiarP" class="btn btn-outline btn-sm"><i class="fas fa-undo"></i> Limpiar</button>
                    </div>
                </form>
            </div></div>
            <div class="card"><div class="tbl-wrap"><table class="table-modern">
                <thead><tr><th>Nombre</th><th>DNI</th><th>Cargo</th><th>Área</th><th>Turno</th><th>Estado</th><th>QR</th><th>Acciones</th></tr></thead>
                <tbody>
                    ${lista.length ? lista.map(p => `<tr>
                        <td><div style="display:flex;align-items:center;gap:10px;">
                            ${p.foto ? `<img src="${personalFotoSrc(p.foto)}" style="width:35px;height:35px;border-radius:50%;object-fit:cover;border:2px solid var(--border);">` : `<div style="width:35px;height:35px;border-radius:50%;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;">${u(p.nombre.charAt(0).toUpperCase())}</div>`}
                            <strong>${u(p.nombre)}</strong>
                        </div></td>
                        <td>${u(p.dni)}</td>
                        <td><span class="bdg bdg-blue">${u(p.cargo)}</span></td>
                        <td>${u(p.area || '—')}</td>
                        <td>${u(p.turno_asignado || '—')}</td>
                        <td><span class="bdg ${p.activo ? 'bdg-green' : 'bdg-gray'}">${p.activo ? 'Activo' : 'Inactivo'}</span></td>
                        <td><button class="btn btn-outline btn-sm btn-icon" data-qr="${p._id}" title="Ver QR"><i class="fas fa-qrcode"></i></button></td>
                        <td style="display:flex;gap:5px;">
                            <button class="btn btn-outline btn-sm btn-icon" data-ver="${p._id}" title="Ver"><i class="fas fa-eye"></i></button>
                            <button class="btn btn-outline btn-sm btn-icon" data-edit="${p._id}" title="Editar"><i class="fas fa-edit"></i></button>
                            ${canDel ? `<button class="btn btn-danger btn-sm btn-icon" data-del="${p._id}" title="Eliminar"><i class="fas fa-trash-alt"></i></button>` : ''}
                        </td>
                    </tr>`).join('') : `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-3);">No hay personal registrado</td></tr>`}
                </tbody>
            </table></div></div>
        `;

        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));
        document.getElementById('btnNuevoP').addEventListener('click', () => navigate('personal-nuevo'));
        document.getElementById('formFiltroP').addEventListener('submit', e => {
            e.preventDefault();
            state.filtrosPersonal = Object.fromEntries(new FormData(e.target).entries());
            renderApp();
        });
        document.getElementById('btnLimpiarP').addEventListener('click', () => { state.filtrosPersonal = {}; renderApp(); });
        mc.querySelectorAll('[data-qr]').forEach(b => b.addEventListener('click', () => navigate('personal-qr', b.dataset.qr)));
        mc.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => navigate('personal-ver', b.dataset.ver)));
        mc.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => navigate('personal-editar', b.dataset.edit)));
        mc.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
            showConfirm('Eliminar personal', '¿Seguro que deseas eliminar a este trabajador del registro?', () => {
                const d = loadData();
                d.personal_mina = d.personal_mina.filter(x => x._id !== b.dataset.del);
                if (saveData(d)) showFlash('Personal eliminado correctamente.');
                renderApp();
            });
        }));
    }

    function renderPersonalForm(mc, db, editId) {
        const p = editId ? db.personal_mina.find(x => x._id === editId) : null;
        const cargos = ['Jefe de Guardia', 'Supervisor', 'Operador', 'Técnico', 'Ayudante', 'Seguridad', 'Mecánico', 'Electricista'];
        const areas = ['Operaciones', 'Explotación', 'Acarreo', 'Mantenimiento', 'Seguridad', 'Ventilación', 'Geomecánica'];
        const turnos = ['06:00-14:00', '14:00-22:00', '22:00-06:00'];
        let currentFoto = p?.foto || '';

        mc.innerHTML += `
            <div class="ph"><div>
                <a href="javascript:void(0)" id="backP" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Personal</a>
                <h1 style="margin-top:4px;"><i class="fas ${p ? 'fa-edit' : 'fa-user-plus'}"></i> ${p ? 'Editar Personal' : 'Nuevo Personal'}</h1>
            </div></div>
            <form id="formPersonal">
                <div class="card"><div class="card-hd"><span class="card-title">Datos Personales y Laborales</span></div><div class="card-body"><div class="fgrid">
                    <div class="fg span2">
                        <label>Foto de perfil</label>
                        <div class="foto-upload-wrap">
                            <div class="foto-preview-circle" id="pFotoPreview"></div>
                            <div style="display:flex;gap:8px;flex-wrap:wrap;">
                                <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                                    <i class="fas fa-camera"></i> Subir foto
                                    <input type="file" id="pFotoInp" accept="image/*" style="display:none;">
                                </label>
                                <button type="button" class="btn btn-outline btn-sm" id="pFotoClear" style="display:none;"><i class="fas fa-trash-alt"></i> Quitar</button>
                            </div>
                        </div>
                    </div>
                    <div class="fg"><label>DNI *</label><input type="text" id="pDni" class="fc" value="${u(p?.dni || '')}" required></div>
                    <div class="fg"><label>Nombre Completo *</label><input type="text" id="pNom" class="fc" value="${u(p?.nombre || '')}" required></div>
                    <div class="fg"><label>Cargo *</label><select id="pCar" class="fc" required><option value="">Seleccionar...</option>${cargos.map(c => `<option value="${c}" ${p?.cargo === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
                    <div class="fg"><label>Área</label><select id="pArea" class="fc"><option value="">Seleccionar...</option>${areas.map(a => `<option value="${a}" ${p?.area === a ? 'selected' : ''}>${a}</option>`).join('')}</select></div>
                    <div class="fg"><label>Especialidad</label><input type="text" id="pEsp" class="fc" value="${u(p?.especialidad || '')}"></div>
                    <div class="fg"><label>Turno</label><select id="pTur" class="fc"><option value="">Seleccionar...</option>${turnos.map(t => `<option value="${t}" ${p?.turno_asignado === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
                    <div class="fg"><label>Supervisor</label><input type="text" id="pSup" class="fc" value="${u(p?.supervisor || '')}" placeholder="Jefe / Supervisor directo"></div>
                    <div class="fg"><label>Género</label><select id="pGen" class="fc"><option value="">Seleccionar...</option>${['Masculino','Femenino','Otro'].map(g => `<option value="${g}" ${p?.datos_personales?.genero === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
                    <div class="fg"><label>Fecha de nacimiento</label><input type="date" id="pNac" class="fc" value="${u(p?.datos_personales?.fecha_nacimiento || '')}"></div>
                    <div class="fg"><label>Nacionalidad</label><input type="text" id="pNacPais" class="fc" value="${u(p?.datos_personales?.nacionalidad || 'Peruana')}"></div>
                    <div class="fg"><label>Teléfono</label><input type="text" id="pTel" class="fc" value="${u(p?.contacto?.telefono || '')}"></div>
                    <div class="fg"><label>Email</label><input type="email" id="pEmail" class="fc" value="${u(p?.contacto?.email || '')}"></div>
                    <div class="fg span2"><label>Dirección</label><input type="text" id="pDir" class="fc" value="${u(p?.contacto?.direccion || '')}" placeholder="Domicilio / Campamento..."></div>
                    <div class="fg"><label style="display:flex;align-items:center;gap:8px;"><input type="checkbox" id="pAct" ${(p ? p.activo : true) ? 'checked' : ''}> Activo</label></div>
                </div></div></div>
                <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
                    <button type="button" class="btn btn-outline" id="cancelP">Cancelar</button>
                    <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Guardar</button>
                </div>
            </form>
        `;

        const renderFotoPrev = () => {
            const box = document.getElementById('pFotoPreview');
            const clr = document.getElementById('pFotoClear');
            if (!box) return;
            if (currentFoto) {
                box.innerHTML = `<img src="${personalFotoSrc(currentFoto)}" style="width:100%;height:100%;object-fit:cover;">`;
                if (clr) clr.style.display = 'inline-flex';
            } else {
                const ini = (document.getElementById('pNom')?.value || p?.nombre || '?').trim().charAt(0).toUpperCase() || '?';
                box.textContent = ini;
                if (clr) clr.style.display = 'none';
            }
        };
        renderFotoPrev();

        document.getElementById('pFotoInp')?.addEventListener('change', async e => {
            const file = e.target.files?.[0];
            if (!file || !file.type.startsWith('image/')) return;
            try {
                currentFoto = await compressImage(file, 420, 0.8);
                renderFotoPrev();
            } catch (err) {}
            e.target.value = '';
        });
        document.getElementById('pFotoClear')?.addEventListener('click', () => {
            currentFoto = '';
            renderFotoPrev();
        });

        document.getElementById('backP').addEventListener('click', () => navigate('personal'));
        document.getElementById('cancelP').addEventListener('click', () => navigate('personal'));
        document.getElementById('formPersonal').addEventListener('submit', e => {
            e.preventDefault();
            const d = loadData();
            const dniVal = document.getElementById('pDni').value.trim();
            const dupDni = d.personal_mina.some(x => x.dni === dniVal && x._id !== p?._id);
            if (dupDni) {
                showFlash(`Ya existe un trabajador registrado con el DNI ${dniVal}.`, 'error');
                renderApp();
                return;
            }
            const obj = {
                _id: p ? p._id : genId('p'),
                dni: dniVal,
                nombre: document.getElementById('pNom').value.trim(),
                cargo: document.getElementById('pCar').value,
                area: document.getElementById('pArea').value,
                especialidad: document.getElementById('pEsp').value.trim(),
                turno_asignado: document.getElementById('pTur').value,
                supervisor: document.getElementById('pSup').value.trim() || 'Por asignar',
                foto: currentFoto,
                token_qr: p?.token_qr || ('tok_' + Date.now().toString(36)),
                contacto: { telefono: document.getElementById('pTel').value.trim(), email: document.getElementById('pEmail').value.trim(), direccion: document.getElementById('pDir').value.trim() },
                datos_personales: {
                    ...(p?.datos_personales || {}),
                    genero: document.getElementById('pGen').value,
                    fecha_nacimiento: document.getElementById('pNac').value,
                    nacionalidad: document.getElementById('pNacPais').value.trim() || 'Peruana'
                },
                fechas_contrato: p?.fechas_contrato || { ingreso: new Date().toISOString().slice(0, 10) },
                activo: document.getElementById('pAct').checked
            };
            if (p) {
                const idx = d.personal_mina.findIndex(x => x._id === p._id);
                d.personal_mina[idx] = obj;
                showFlash('Personal actualizado correctamente.');
            } else {
                d.personal_mina.push(obj);
                showFlash('Personal registrado correctamente.');
            }
            saveData(d);
            navigate('personal');
        });
    }

    function renderPersonalVer(mc, db, id) {
        const p = db.personal_mina.find(x => x._id === id);
        if (!p) { navigate('personal'); return; }
        mc.innerHTML += `
            <div class="ph">
                <div style="display:flex;align-items:center;gap:16px;">
                    ${p.foto ? `<img src="${personalFotoSrc(p.foto)}" style="width:76px;height:76px;border-radius:50%;object-fit:cover;border:3px solid var(--primary);">` : `<div style="width:76px;height:76px;border-radius:50%;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:700;">${u(p.nombre.charAt(0))}</div>`}
                    <div>
                        <a href="javascript:void(0)" id="backPV" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Personal</a>
                        <h1 style="margin-top:4px;">${u(p.nombre)}</h1>
                        <p>DNI: ${u(p.dni)}</p>
                    </div>
                </div>
                <div style="display:flex;gap:8px;">
                    <button class="btn btn-outline" id="btnEditPV"><i class="fas fa-edit"></i> Editar</button>
                    <button class="btn btn-outline" id="btnQrPV"><i class="fas fa-qrcode"></i> QR</button>
                </div>
            </div>
            <div class="two-col-grid">
                <div class="card"><div class="card-hd"><span class="card-title">Datos Personales</span></div><div class="card-body">
                    ${[['Nombre', p.nombre], ['DNI', p.dni], ['Género', p.datos_personales?.genero || '—'], ['Nacimiento', formatDateOnly(p.datos_personales?.fecha_nacimiento)], ['Nacionalidad', p.datos_personales?.nacionalidad || 'Peruana']].map(([l, v]) => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-light);"><span style="color:var(--text-3);">${l}</span><strong>${u(v)}</strong></div>`).join('')}
                </div></div>
                <div class="card"><div class="card-hd"><span class="card-title">Datos Laborales y Contacto</span></div><div class="card-body">
                    ${[['Cargo', p.cargo], ['Área', p.area || '—'], ['Turno', p.turno_asignado || '—'], ['Supervisor', p.supervisor || '—'], ['Teléfono', p.contacto?.telefono || '—'], ['Email', p.contacto?.email || '—'], ['Dirección', p.contacto?.direccion || '—']].map(([l, v]) => `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border-light);gap:12px;"><span style="color:var(--text-3);">${l}</span><strong style="text-align:right;">${u(v)}</strong></div>`).join('')}
                </div></div>
            </div>
        `;
        document.getElementById('backPV').addEventListener('click', () => navigate('personal'));
        document.getElementById('btnEditPV').addEventListener('click', () => navigate('personal-editar', p._id));
        document.getElementById('btnQrPV').addEventListener('click', () => navigate('personal-qr', p._id));
    }

    function renderPersonalQR(mc, db, id) {
        const p = db.personal_mina.find(x => x._id === id);
        if (!p) { navigate('personal'); return; }
        const baseUrl = window.location.href.split('#')[0];
        const qrUrl = `${baseUrl}#trabajador=${encodeURIComponent(p.token_qr)}`;
        mc.innerHTML += `
            <div class="ph"><div>
                <a href="javascript:void(0)" id="backQR" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Personal</a>
                <h1 style="margin-top:4px;"><i class="fas fa-qrcode"></i> Código QR</h1>
                <p>Escanea para ver los reportes de ${u(p.nombre)}</p>
            </div></div>
            <div class="card"><div class="card-body qr-container">
                <div class="avatar">${p.foto ? `<img src="${personalFotoSrc(p.foto)}" alt="${u(p.nombre)}">` : u(p.nombre.charAt(0).toUpperCase())}</div>
                <div class="name">${u(p.nombre)}</div>
                <div class="cargo">${u(p.cargo)} · ${u(p.area)}</div>
                <div class="qr-box"><img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrUrl)}" alt="QR Code"></div>
                <div class="url"><i class="fas fa-link"></i> ${u(qrUrl)}</div>
                <div class="qr-actions">
                    <a href="https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(qrUrl)}" target="_blank" class="btn btn-primary"><i class="fas fa-download"></i> Descargar QR</a>
                    <button type="button" class="btn btn-outline" id="btnCopyQr"><i class="fas fa-copy"></i> Copiar enlace</button>
                    <a href="#trabajador=${encodeURIComponent(p.token_qr)}" class="btn btn-outline"><i class="fas fa-eye"></i> Ver mis reportes</a>
                </div>
            </div></div>
        `;
        document.getElementById('backQR').addEventListener('click', () => navigate('personal'));
        document.getElementById('btnCopyQr')?.addEventListener('click', async () => {
            const btn = document.getElementById('btnCopyQr');
            try {
                await navigator.clipboard.writeText(qrUrl);
                if (btn) btn.innerHTML = '<i class="fas fa-check"></i> ¡Copiado!';
                setTimeout(() => { if (btn) btn.innerHTML = '<i class="fas fa-copy"></i> Copiar enlace'; }, 2000);
            } catch (e) {
                prompt('Copia este enlace:', qrUrl);
            }
        });
    }

    // ========================================================
    // 5. INCIDENCIAS Y CONSULTAS
    // ========================================================
    function renderIncidencias(mc, db) {
        const f = state.filtrosIncidencias;
        const rows = [];
        db.reportes_guardia.forEach(r => {
            (r.incidencias_generales || []).forEach(inc => {
                if (f.tipo && inc.tipo !== f.tipo) return;
                if (f.gravedad && inc.gravedad !== f.gravedad) return;
                if (f.fecha_desde && r.fecha < f.fecha_desde) return;
                if (f.fecha_hasta && r.fecha > f.fecha_hasta) return;
                rows.push({ ...inc, fecha: r.fecha, turno: r.turno, supervisor: r.supervisor, reporte_id: r._id });
            });
        });
        rows.sort((a, b) => b.fecha.localeCompare(a.fecha));
        const tipos = ['Seguridad', 'Operacional', 'Ambiental', 'Mecánico', 'Personal', 'Otro'];
        const gravedades = ['Baja', 'Media', 'Alta', 'Crítica'];

        mc.innerHTML += `
            <div class="ph"><div>
                <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                <h1 style="margin-top:4px;"><i class="fas fa-exclamation-triangle"></i> Incidencias</h1>
                <p><i class="fas fa-database"></i> ${rows.length} registros</p>
            </div></div>
            <div class="card" style="margin-bottom:16px;"><div class="card-body" style="padding:12px 18px;">
                <form id="formFiltroInc" class="fbar">
                    <div class="fg"><label>Tipo</label><select name="tipo" class="fc"><option value="">Todos</option>${tipos.map(t => `<option value="${t}" ${f.tipo === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
                    <div class="fg"><label>Gravedad</label><select name="gravedad" class="fc"><option value="">Todas</option>${gravedades.map(g => `<option value="${g}" ${f.gravedad === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
                    <div class="fg"><label>Desde</label><input type="date" name="fecha_desde" class="fc" value="${u(f.fecha_desde || '')}"></div>
                    <div class="fg"><label>Hasta</label><input type="date" name="fecha_hasta" class="fc" value="${u(f.fecha_hasta || '')}"></div>
                    <div style="display:flex;gap:6px;align-items:flex-end;">
                        <button type="submit" class="btn btn-primary btn-sm">Filtrar</button>
                        <button type="button" id="btnLimpiarInc" class="btn btn-outline btn-sm">Limpiar</button>
                    </div>
                </form>
            </div></div>
            <div class="card"><div class="tbl-wrap"><table class="table-modern">
                <thead><tr><th>Fecha</th><th>Turno</th><th>Supervisor</th><th>Tipo</th><th>Descripción</th><th>Gravedad</th><th>Acción</th><th>Reporte</th></tr></thead>
                <tbody>
                    ${rows.length ? rows.map(i => `<tr>
                        <td>${formatDateOnly(i.fecha)}</td>
                        <td>${u(i.turno)}</td>
                        <td><strong>${u(i.supervisor)}</strong></td>
                        <td><span class="bdg ${i.tipo === 'Seguridad' ? 'bdg-red' : 'bdg-yellow'}">${u(i.tipo)}</span></td>
                        <td>${u((i.descripcion || '').slice(0, 50))}...</td>
                        <td><span class="bdg ${i.gravedad === 'Crítica' || i.gravedad === 'Alta' ? 'bdg-red' : 'bdg-yellow'}">${u(i.gravedad)}</span></td>
                        <td>${u((i.accion || '').slice(0, 30))}...</td>
                        <td><button class="btn btn-outline btn-sm" data-ver="${i.reporte_id}"><i class="fas fa-eye"></i></button></td>
                    </tr>`).join('') : `<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-3);">No hay incidencias registradas</td></tr>`}
                </tbody>
            </table></div></div>
        `;
        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));
        document.getElementById('formFiltroInc').addEventListener('submit', e => {
            e.preventDefault();
            state.filtrosIncidencias = Object.fromEntries(new FormData(e.target).entries());
            renderApp();
        });
        document.getElementById('btnLimpiarInc').addEventListener('click', () => { state.filtrosIncidencias = {}; renderApp(); });
        mc.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => navigate('reporte-ver', b.dataset.ver)));
        mc.querySelectorAll('[data-edit-rep]').forEach(b => b.addEventListener('click', () => navigate('reporte-editar', b.dataset.editRep)));
    }

    function renderConsultas(mc, db) {
        const f = state.filtrosConsultas;
        const resultados = [...db.reportes_guardia].filter(r => {
            if (f.fecha_desde && r.fecha < f.fecha_desde) return false;
            if (f.fecha_hasta && r.fecha > f.fecha_hasta) return false;
            if (f.turno && r.turno !== f.turno) return false;
            if (f.supervisor && !(r.supervisor || '').toLowerCase().includes(f.supervisor.toLowerCase())) return false;
            if (f.prioridad && r.prioridad !== f.prioridad) return false;
            if (f.estado && r.estado !== f.estado) return false;
            if (f.buscar_texto && !((r.descripcion || '').toLowerCase().includes(f.buscar_texto.toLowerCase()) || (r.observaciones || '').toLowerCase().includes(f.buscar_texto.toLowerCase()))) return false;
            return true;
        }).sort((a, b) => b.fecha.localeCompare(a.fecha));

        const prioStats = {};
        resultados.forEach(r => { const p = r.prioridad || 'Media'; prioStats[p] = (prioStats[p] || 0) + 1; });

        mc.innerHTML += `
            <div class="ph">
                <div>
                    <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                    <h1 style="margin-top:4px;"><i class="fas fa-search"></i> Consultas Avanzadas</h1>
                    <p><i class="fas fa-database"></i> ${resultados.length} resultados</p>
                </div>
                <button class="btn btn-outline" id="btnExpCon"><i class="fas fa-file-export"></i> Exportar CSV</button>
            </div>
            <div class="card" style="margin-bottom:16px;"><div class="card-body" style="padding:16px;">
                <form id="formCon">
                    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;">
                        <div class="fg"><label>Fecha Desde</label><input type="date" name="fecha_desde" class="fc" value="${u(f.fecha_desde || '')}"></div>
                        <div class="fg"><label>Fecha Hasta</label><input type="date" name="fecha_hasta" class="fc" value="${u(f.fecha_hasta || '')}"></div>
                        <div class="fg"><label>Turno</label><select name="turno" class="fc"><option value="">Todos</option>${['06:00-14:00','14:00-22:00','22:00-06:00'].map(t => `<option value="${t}" ${f.turno === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
                        <div class="fg"><label>Supervisor</label><input type="text" name="supervisor" class="fc" value="${u(f.supervisor || '')}" placeholder="Nombre..."></div>
                        <div class="fg"><label>Prioridad</label><select name="prioridad" class="fc"><option value="">Todas</option>${['Baja','Media','Alta','Crítica'].map(p => `<option value="${p}" ${f.prioridad === p ? 'selected' : ''}>${p}</option>`).join('')}</select></div>
                        <div class="fg"><label>Estado</label><select name="estado" class="fc"><option value="">Todos</option>${['Pendiente','Completado','Cancelado'].map(e => `<option value="${e}" ${f.estado === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
                        <div class="fg span2"><label>Buscar en Descripción</label><input type="text" name="buscar_texto" class="fc" value="${u(f.buscar_texto || '')}" placeholder="Palabra clave..."></div>
                    </div>
                    <div style="display:flex;gap:10px;margin-top:12px;">
                        <button type="submit" class="btn btn-primary"><i class="fas fa-search"></i> Buscar</button>
                        <button type="button" id="btnLimpCon" class="btn btn-outline"><i class="fas fa-undo"></i> Limpiar</button>
                    </div>
                </form>
            </div></div>
            <div class="stats" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:16px;">
                ${Object.entries(prioStats).map(([k, v]) => `<div class="stat ${k === 'Crítica' ? 'red' : k === 'Alta' ? 'orange' : 'yellow'}"><div class="stat-val">${v}</div><div class="stat-label">${u(k)}</div></div>`).join('')}
                <div class="stat blue"><div class="stat-val">${resultados.length}</div><div class="stat-label">Total Reportes</div></div>
            </div>
            <div class="card"><div class="tbl-wrap"><table class="table-modern">
                <thead><tr><th>Fecha</th><th>Turno</th><th>Supervisor</th><th>Área</th><th>Prioridad</th><th>Estado</th><th>Acción</th></tr></thead>
                <tbody>${resultados.length ? resultados.map(r => `<tr>
                    <td>${formatDateOnly(r.fecha)}</td><td>${u(r.turno)}</td><td><strong>${u(r.supervisor)}</strong></td><td>${u(r.area)}</td>
                    <td><span class="bdg ${prioridadBadgeClass(r.prioridad)}">${u(r.prioridad || 'Media')}</span></td>
                    <td><span class="bdg ${estadoBadgeClass(r.estado)}">${u(r.estado || 'Pendiente')}</span></td>
                    <td style="display:flex;gap:5px;">
                        <button class="btn btn-outline btn-sm btn-icon" data-ver="${r._id}" title="Ver"><i class="fas fa-eye"></i></button>
                        <button class="btn btn-outline btn-sm btn-icon" data-edit-rep="${r._id}" title="Editar"><i class="fas fa-edit"></i></button>
                    </td>
                </tr>`).join('') : `<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--text-3);">No hay resultados</td></tr>`}</tbody>
            </table></div></div>
        `;
        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));
        document.getElementById('btnExpCon').addEventListener('click', () => exportarCSV(resultados));
        document.getElementById('formCon').addEventListener('submit', e => {
            e.preventDefault();
            state.filtrosConsultas = Object.fromEntries(new FormData(e.target).entries());
            renderApp();
        });
        document.getElementById('btnLimpCon').addEventListener('click', () => { state.filtrosConsultas = {}; renderApp(); });
        mc.querySelectorAll('[data-ver]').forEach(b => b.addEventListener('click', () => navigate('reporte-ver', b.dataset.ver)));
        mc.querySelectorAll('[data-edit-rep]').forEach(b => b.addEventListener('click', () => navigate('reporte-editar', b.dataset.editRep)));
    }

    // ========================================================
    // 6. ESTADÍSTICAS MINSUR (6 GRÁFICAS + GALERÍA)
    // ========================================================
    function renderEstadisticas(mc, db) {
        const reportes = [...db.reportes_guardia].sort((a, b) => b.fecha.localeCompare(a.fecha));
        const personal = db.personal_mina.filter(p => p.activo);
        const totalInc = reportes.reduce((s, r) => s + (r.incidencias_generales?.length || 0), 0);
        const evidencias = [];
        const evPorTipo = {};
        let repConEv = 0;
        reportes.forEach(r => {
            if (r.imagenes && r.imagenes.length) {
                repConEv++;
                const tipo = r.incidencias_generales?.[0]?.tipo || 'Sin clasificar';
                r.imagenes.forEach(img => {
                    evPorTipo[tipo] = (evPorTipo[tipo] || 0) + 1;
                    evidencias.push({ img, tipo, fecha: r.fecha, supervisor: r.supervisor });
                });
            }
        });
        const pctEv = reportes.length ? ((repConEv / reportes.length) * 100).toFixed(1) : 0;
        const indFrec = reportes.length ? ((totalInc / reportes.length) * 100).toFixed(1) : 0;

        const incAll = reportes.flatMap(r => (r.incidencias_generales || []).map(i => ({ ...i, fecha: r.fecha, hora: r.hora || '08:00', supervisor: r.supervisor, area: r.area })));
        const gravVals = { Baja: 1, Media: 2, Alta: 3, Crítica: 4 };
        const gravProm = incAll.length ? (incAll.reduce((s, i) => s + (gravVals[i.gravedad] || 0), 0) / incAll.length).toFixed(2) : 0;

        const groupCount = (arr, fn) => Object.entries(arr.reduce((m, x) => { const k = fn(x) || '—'; m[k] = (m[k] || 0) + 1; return m; }, {})).sort((a, b) => b[1] - a[1]);
        const incTipo = groupCount(incAll, i => i.tipo);
        const incGrav = groupCount(incAll, i => i.gravedad);
        const repTurno = groupCount(reportes, r => r.turno);
        const incSup = groupCount(incAll, i => i.supervisor).slice(0, 5);
        const incArea = groupCount(incAll, i => i.area);

        const diasNom = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const diaCounts = [0, 0, 0, 0, 0, 0, 0];
        reportes.forEach(r => {
            const d = new Date(r.fecha + 'T12:00:00').getDay();
            const idx = d === 0 ? 6 : d - 1;
            diaCounts[idx]++;
        });
        const horaCounts = new Array(24).fill(0);
        incAll.forEach(i => {
            const h = parseInt((i.hora || '08').split(':')[0], 10);
            if (!isNaN(h) && h >= 0 && h < 24) horaCounts[h]++;
        });

        mc.innerHTML += `
            <div class="ph"><div>
                <a href="javascript:void(0)" data-nav="dashboard" style="font-size:13px;color:var(--text-2);"><i class="fas fa-arrow-left"></i> Dashboard</a>
                <h1 style="margin-top:4px;"><i class="fas fa-chart-bar"></i> Estadísticas MINSUR</h1>
                <p><i class="fas fa-database"></i> Análisis completo de datos de la mina San Rafael</p>
            </div></div>

            <div class="kpi-grid">
                <div class="kpi-card blue"><div class="kpi-icon"><i class="fas fa-clipboard-list"></i></div><div class="kpi-number">${reportes.length}</div><div class="kpi-label">Total Reportes</div><div class="kpi-bg"></div></div>
                <div class="kpi-card green"><div class="kpi-icon"><i class="fas fa-users"></i></div><div class="kpi-number">${personal.length}</div><div class="kpi-label">Personal Activo</div><div class="kpi-bg"></div></div>
                <div class="kpi-card purple"><div class="kpi-icon"><i class="fas fa-camera"></i></div><div class="kpi-number">${evidencias.length}</div><div class="kpi-label">Evidencias Subidas</div><div class="kpi-bg"></div></div>
                <div class="kpi-card red"><div class="kpi-icon"><i class="fas fa-exclamation-triangle"></i></div><div class="kpi-number">${totalInc}</div><div class="kpi-label">Total Incidencias</div><div class="kpi-bg"></div></div>
                <div class="kpi-card orange"><div class="kpi-icon"><i class="fas fa-percentage"></i></div><div class="kpi-number">${indFrec}%</div><div class="kpi-label">Índice Frecuencia</div><div class="kpi-bg"></div></div>
                <div class="kpi-card teal"><div class="kpi-icon"><i class="fas fa-star-half-alt"></i></div><div class="kpi-number">${gravProm}</div><div class="kpi-label">Gravedad Promedio</div><div class="kpi-bg"></div></div>
            </div>

            <div class="card" style="margin-bottom:20px;">
                <div class="card-hd"><span class="card-title"><i class="fas fa-images"></i> Galería de Evidencias (${evidencias.length})</span><span style="font-size:12px;color:var(--text-3);">${pctEv}% reportes con evidencia</span></div>
                <div class="card-body">
                    ${evidencias.length ? `<div class="evidencia-grid">${evidencias.map((ev, idx) => {
                        const src = evidenciaSrc(ev.img);
                        const isVid = /\.(mp4|webm|ogg|mov)$/i.test(ev.img);
                        return `<div class="evidencia-item" data-ev-idx="${idx}">
                            ${isVid ? `<video src="${src}" muted></video><div class="badge-archivos"><i class="fas fa-video"></i></div>` : `<img src="${src}"><div class="badge-archivos"><i class="fas fa-image"></i></div>`}
                            <div class="badge-tipo">${u(ev.tipo)}</div>
                        </div>`;
                    }).join('')}</div>` : '<div class="empty-state"><i class="fas fa-images"></i><p>No hay evidencias disponibles</p></div>'}
                </div>
            </div>

            <div class="two-col-grid">
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Supervisor</span></div><div class="card-body">
                    <ul class="top-list">${incSup.map(([k, v], i) => `<li><div class="rank normal">#${i + 1}</div><div class="info"><div class="name">${u(k)}</div></div><div class="badge-count blue">${v}</div></li>`).join('')}</ul>
                </div></div>
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Área</span></div><div class="card-body">
                    <ul class="top-list">${incArea.map(([k, v], i) => `<li><div class="rank normal">#${i + 1}</div><div class="info"><div class="name">${u(k)}</div></div><div class="badge-count blue">${v}</div></li>`).join('')}</ul>
                </div></div>
            </div>

            <div class="two-col-grid">
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Día de la Semana</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cDia"></canvas></div></div></div>
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Hora</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cHora"></canvas></div></div></div>
            </div>
            <div class="two-col-grid">
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Tipo</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cTipo"></canvas></div></div></div>
                <div class="card"><div class="card-hd"><span class="card-title">Incidencias por Gravedad</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cGrav"></canvas></div></div></div>
            </div>
            <div class="two-col-grid">
                <div class="card"><div class="card-hd"><span class="card-title">Reportes por Turno</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cTurno"></canvas></div></div></div>
                <div class="card"><div class="card-hd"><span class="card-title">Reportes por Año</span></div><div class="card-body"><div class="chart-wrap"><canvas id="cAnio"></canvas></div></div></div>
            </div>

            <div class="modal-evidencias" id="modalEv">
                <div class="modal-content">
                    <button class="close-modal" id="closeEv"><i class="fas fa-times"></i></button>
                    <div id="evBody"></div>
                    <div class="info-modal" id="evInfo"></div>
                </div>
            </div>
        `;

        mc.querySelector('[data-nav="dashboard"]')?.addEventListener('click', () => navigate('dashboard'));

        mc.querySelectorAll('[data-ev-idx]').forEach(el => el.addEventListener('click', () => {
            const ev = evidencias[parseInt(el.dataset.evIdx, 10)];
            const src = evidenciaSrc(ev.img);
            const isVid = /\.(mp4|webm|ogg|mov)$/i.test(ev.img);
            document.getElementById('evBody').innerHTML = isVid ? `<video src="${src}" controls autoplay></video>` : `<img src="${src}">`;
            document.getElementById('evInfo').innerHTML = `<strong>${u(ev.tipo)}</strong> · ${formatDateOnly(ev.fecha)} · ${u(ev.supervisor)}`;
            document.getElementById('modalEv').classList.add('active');
        }));
        document.getElementById('closeEv')?.addEventListener('click', () => {
            document.getElementById('modalEv').classList.remove('active');
            document.getElementById('evBody').innerHTML = '';
        });

        if (window.Chart) {
            const isDark = getTheme() === 'dark';
            const tickColor = isDark ? '#94a3b8' : '#475569';
            const gridColor = isDark ? 'rgba(148, 163, 184, 0.14)' : 'rgba(15, 23, 42, 0.06)';
            const legendColor = isDark ? '#e2e8f0' : '#334155';
            const repAnio = groupCount(reportes, r => (r.fecha || '').slice(0, 4)).sort((a, b) => a[0].localeCompare(b[0]));
            const mkBar = (id, labels, data, color) => state.charts.push(new Chart(document.getElementById(id), {
                type: 'bar', data: { labels, datasets: [{ data, backgroundColor: color, borderRadius: 6 }] },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        x: { ticks: { color: tickColor }, grid: { display: false } },
                        y: { beginAtZero: true, ticks: { stepSize: 1, color: tickColor }, grid: { color: gridColor } }
                    }
                }
            }));
            const mkPie = (id, labels, data, colors) => state.charts.push(new Chart(document.getElementById(id), {
                type: 'pie', data: { labels, datasets: [{ data, backgroundColor: colors, borderColor: isDark ? '#111827' : '#ffffff', borderWidth: 2 }] },
                options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: legendColor, padding: 12 } } } }
            }));
            mkBar('cDia', diasNom, diaCounts, 'rgba(124,58,237,0.75)');
            mkBar('cHora', Array.from({ length: 24 }, (_, i) => i + 'h'), horaCounts, 'rgba(220,38,38,0.65)');
            mkPie('cTipo', incTipo.map(x => x[0]), incTipo.map(x => x[1]), ['#1e40af', '#dc2626', '#ca8a04', '#16a34a', '#7c3aed']);
            mkPie('cGrav', incGrav.map(x => x[0]), incGrav.map(x => x[1]), ['#16a34a', '#ca8a04', '#ea580c', '#dc2626']);
            mkBar('cTurno', repTurno.map(x => x[0]), repTurno.map(x => x[1]), ['#1e40af', '#16a34a', '#dc2626']);
            mkBar('cAnio', repAnio.map(x => x[0]), repAnio.map(x => x[1]), '#1e40af');
        }
    }

    // ========================================================
    // 7. EMPLEADOS (SOLO ADMIN)
    // ========================================================
    function renderEmpleados(mc, db, user) {
        mc.innerHTML += `
            <div class="ph">
                <div><h1>${uiIcon('empleados')} Empleados</h1><p>Usuarios del sistema</p></div>
                <button class="btn btn-primary" id="btnNewEmp">${uiIcon('plus')} Nuevo Empleado</button>
            </div>
            <div class="card"><div class="tbl-wrap"><table>
                <thead><tr><th>Empleado</th><th>Usuario</th><th>Email</th><th>Teléfono</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr></thead>
                <tbody>
                    ${db.empleados.map(e => `<tr>
                        <td><div style="display:flex;align-items:center;gap:9px;">
                            <div style="width:32px;height:32px;border-radius:50%;background:var(--primary);color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:center;">${u(e.nombre.charAt(0).toUpperCase())}</div>
                            <strong>${u(e.nombre)}</strong>
                        </div></td>
                        <td><code style="font-size:12px;background:var(--bg);padding:2px 6px;border-radius:4px;">${u(e.usuario)}</code></td>
                        <td>${u(e.contacto?.email || '—')}</td>
                        <td>${u(e.contacto?.telefono || '—')}</td>
                        <td><span class="bdg bdg-blue">${u(e.rol)}</span></td>
                        <td><span class="bdg ${e.activo ? 'bdg-green' : 'bdg-gray'}">${e.activo ? 'Activo' : 'Inactivo'}</span></td>
                        <td style="display:flex;gap:4px;">
                            <button class="btn btn-ghost btn-sm" data-edit-emp="${e._id}" title="Editar"><i class="fas fa-edit"></i></button>
                            <button class="btn btn-ghost btn-sm" data-tog="${e._id}" title="${e.activo ? 'Desactivar' : 'Activar'}">${uiIcon(e.activo ? 'locked' : 'unlocked')}</button>
                        </td>
                    </tr>`).join('')}
                </tbody>
            </table></div></div>
            <div class="modal-ov" id="mEmp">
                <div class="modal">
                    <div class="modal-hd"><h3 id="mEmpTitle">Nuevo Empleado</h3><button class="modal-cl" onclick="closeModal('mEmp')">✕</button></div>
                    <form id="formEmp">
                        <input type="hidden" id="eId">
                        <div class="modal-bd"><div class="fgrid">
                            <div class="fg span2"><label>Nombre completo *</label><input type="text" id="eNom" class="fc" required></div>
                            <div class="fg"><label>Usuario *</label><input type="text" id="eUsu" class="fc" required></div>
                            <div class="fg"><label id="ePasLbl">Contraseña *</label><input type="password" id="ePas" class="fc" placeholder="Nueva contraseña..."></div>
                            <div class="fg"><label>Email</label><input type="email" id="eMail" class="fc"></div>
                            <div class="fg"><label>Teléfono</label><input type="text" id="eTel" class="fc"></div>
                            <div class="fg span2"><label>Rol *</label><select id="eRol" class="fc" required>
                                ${['Admin','Gerente','Jefe Guardia','Supervisor','Agente','Tecnico','Operador'].map(r => `<option value="${r}">${r}</option>`).join('')}
                            </select></div>
                        </div></div>
                        <div class="modal-ft">
                            <button type="button" class="btn btn-outline" onclick="closeModal('mEmp')">Cancelar</button>
                            <button type="submit" class="btn btn-primary">${uiIcon('save')} Guardar</button>
                        </div>
                    </form>
                </div>
            </div>
        `;

        document.getElementById('btnNewEmp')?.addEventListener('click', () => {
            document.getElementById('mEmpTitle').textContent = 'Nuevo Empleado';
            document.getElementById('eId').value = '';
            document.getElementById('eNom').value = '';
            document.getElementById('eUsu').value = '';
            document.getElementById('ePas').value = '';
            document.getElementById('ePas').required = true;
            document.getElementById('ePasLbl').textContent = 'Contraseña *';
            document.getElementById('eMail').value = '';
            document.getElementById('eTel').value = '';
            document.getElementById('eRol').value = 'Admin';
            openModal('mEmp');
        });

        mc.querySelectorAll('[data-edit-emp]').forEach(b => b.addEventListener('click', () => {
            const emp = db.empleados.find(x => x._id === b.dataset.editEmp);
            if (!emp) return;
            document.getElementById('mEmpTitle').textContent = 'Editar Empleado';
            document.getElementById('eId').value = emp._id;
            document.getElementById('eNom').value = emp.nombre || '';
            document.getElementById('eUsu').value = emp.usuario || '';
            document.getElementById('ePas').value = '';
            document.getElementById('ePas').required = false;
            document.getElementById('ePasLbl').textContent = 'Nueva Contraseña (opcional)';
            document.getElementById('eMail').value = emp.contacto?.email || '';
            document.getElementById('eTel').value = emp.contacto?.telefono || '';
            document.getElementById('eRol').value = emp.rol || 'Operador';
            openModal('mEmp');
        }));

        mc.querySelectorAll('[data-tog]').forEach(b => b.addEventListener('click', () => {
            if (user && b.dataset.tog === user._id) {
                showFlash('No puedes desactivar tu propia cuenta en sesión.', 'error');
                renderApp();
                return;
            }
            const d = loadData();
            const emp = d.empleados.find(x => x._id === b.dataset.tog);
            if (emp) emp.activo = !emp.activo;
            if (saveData(d)) showFlash('Estado actualizado.');
            renderApp();
        }));
        document.getElementById('formEmp').addEventListener('submit', e => {
            e.preventDefault();
            const d = loadData();
            const editEmpId = document.getElementById('eId').value;
            const usuVal = document.getElementById('eUsu').value.trim();
            const pas = document.getElementById('ePas').value.trim();
            const dupUsu = d.empleados.some(x => x.usuario.toLowerCase() === usuVal.toLowerCase() && x._id !== editEmpId);
            if (dupUsu) {
                closeModal('mEmp');
                showFlash(`El usuario "${usuVal}" ya existe.`, 'error');
                renderApp();
                return;
            }
            if (editEmpId) {
                const emp = d.empleados.find(x => x._id === editEmpId);
                if (emp) {
                    emp.nombre = document.getElementById('eNom').value.trim();
                    emp.usuario = usuVal;
                    if (pas) emp.password = pas;
                    emp.rol = document.getElementById('eRol').value;
                    emp.contacto = { email: document.getElementById('eMail').value.trim(), telefono: document.getElementById('eTel').value.trim() };
                }
                if (saveData(d)) showFlash('Empleado actualizado correctamente.');
            } else {
                d.empleados.push({
                    _id: genId('e'),
                    nombre: document.getElementById('eNom').value.trim(),
                    usuario: usuVal,
                    password: pas,
                    rol: document.getElementById('eRol').value,
                    activo: true,
                    contacto: { email: document.getElementById('eMail').value.trim(), telefono: document.getElementById('eTel').value.trim() }
                });
                if (saveData(d)) showFlash('Empleado registrado correctamente.');
            }
            closeModal('mEmp');
            renderApp();
        });
    }

    // ========================================================
    // 8. VISTA PÚBLICA TRABAJADOR (QR)
    // ========================================================
    function renderTrabajadorPublico(token) {
        document.body.className = '';
        const db = loadData();
        const t = db.personal_mina.find(p => p.token_qr === token);
        const goLogin = () => { window.location.hash = ''; renderApp(); };
        if (!t) {
            document.getElementById('app').innerHTML = `<div class="trab-wrap"><div class="card"><div class="card-body"><h2>${uiIcon('cross')} Acceso denegado</h2><p>Token QR no válido.</p><br><button type="button" id="btnQrLogin" class="btn btn-primary">Ir al Login</button></div></div></div>`;
            document.getElementById('btnQrLogin')?.addEventListener('click', goLogin);
            return;
        }
        const matchWorker = p => p.personal_id === t._id || p.nombre === t.nombre;
        const reps = db.reportes_guardia.filter(r => (r.personal || []).some(matchWorker)).sort((a, b) => b.fecha.localeCompare(a.fecha));
        const incs = reps.reduce((s, r) => s + (r.personal || []).filter(p => matchWorker(p) && p.incidencias && p.incidencias !== 'Ninguna').length, 0);

        document.getElementById('app').innerHTML = `
            <div class="trab-wrap">
                <div class="trab-header">
                    ${t.foto ? `<img src="${personalFotoSrc(t.foto)}" class="foto">` : `<div class="avatar">${u(t.nombre.charAt(0))}</div>`}
                    <div>
                        <h1 style="font-size:22px;">${u(t.nombre)}</h1>
                        <p style="opacity:.75;font-size:14px;">${u(t.cargo)} · ${u(t.area || 'Mina San Rafael')}</p>
                    </div>
                    <div style="margin-left:auto;"><button type="button" id="btnQrLogin" class="btn btn-outline" style="color:white;border-color:rgba(255,255,255,.3);">Iniciar sesión</button></div>
                </div>
                <div class="dash-grid">
                    <div class="dash-card blue"><div class="number">${reps.length}</div><div class="label">Total Reportes</div></div>
                    <div class="dash-card orange"><div class="number">${incs}</div><div class="label">Incidencias</div></div>
                    <div class="dash-card green"><div class="number">${reps[0] ? formatDateOnly(reps[0].fecha) : '—'}</div><div class="label">Último Reporte</div></div>
                </div>
                <div class="card"><div class="card-hd"><span class="card-title">Todos mis Reportes</span></div><div class="card-body">
                    ${reps.length ? reps.map(r => {
                        const dot = r.prioridad === 'Crítica' ? 'rojo' : r.prioridad === 'Alta' ? 'naranja' : r.prioridad === 'Baja' ? 'verde' : 'amarillo';
                        return `<div class="report-item"><div class="dot ${dot}"></div><div class="content"><div class="title">${formatDateOnly(r.fecha)} · ${u(r.turno)}</div><div class="meta">${u(r.supervisor)} · ${u((r.descripcion || '').slice(0, 80))}...</div></div><span class="bdg ${estadoBadgeClass(r.estado)}">${u(r.estado || 'Pendiente')}</span></div>`;
                    }).join('') : '<p style="color:var(--text-3);">Sin reportes aún.</p>'}
                </div></div>
            </div>
        `;
        document.getElementById('btnQrLogin')?.addEventListener('click', goLogin);
    }

    renderApp();
})();
