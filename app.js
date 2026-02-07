'use strict';

// ===============================
// CLASE API
// ===============================
class MercadoAPI {
    constructor() {
        this.baseURL = 'https://api.coingecko.com/api/v3';
    }

    async obtenerTopActivos() {
        const res = await fetch(
            `${this.baseURL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false`
        );

        if (res.status === 429) {
            throw new Error('LIMIT_REQUESTS');
        }

        if (!res.ok) {
            throw new Error('API_ERROR');
        }

        return res.json();
    }
}

// ===============================
// CLASE UI
// ===============================
class UI {
    constructor() {
        this.tabla = document.getElementById('market-body');
        this.loader = document.getElementById('loader');
        this.formatter = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        });
    }

    mostrarLoader(estado) {
        this.loader.classList.toggle('hidden', !estado);
    }

    renderizar(datos) {
    this.tabla.innerHTML = '';

        if (!datos || datos.length === 0) {
            return;
        }


        datos.forEach(asset => {
            const {
                name,
                current_price,
                price_change_percentage_24h,
                image,
                market_cap
            } = asset;

            const row = document.createElement('tr');
            const claseCambio =
                price_change_percentage_24h >= 0
                    ? 'price-up'
                    : 'price-down';

            row.innerHTML = `
                <td>
                    <img 
                        src="${image}" 
                        width="25"
                        style="vertical-align: middle; margin-right:10px;"
                    >
                    <strong>${name}</strong>
                </td>
                <td>${this.formatter.format(current_price)}</td>
                <td class="${claseCambio}">
                    ${price_change_percentage_24h.toFixed(2)}%
                </td>
                <td>${this.formatter.format(market_cap)}</td>
            `;

            this.tabla.appendChild(row);
        });
    }
}

// ===============================
// INSTANCIAS
// ===============================
const api = new MercadoAPI();
const ui = new UI();

// ===============================
// REFERENCIAS DOM
// ===============================
const btnToggle = document.getElementById('btnToggle');
const sidebar = document.getElementById('sidebar');
const btnActualizar = document.getElementById('btnActualizar');
const inputFiltro = document.getElementById('filtroMercado');
const btnClearFiltro = document.getElementById('btnClearFiltro');

// ===============================
// UTILIDAD VISUAL
// ===============================
const actualizarVisibilidadClear = () => {
    btnClearFiltro.style.display = inputFiltro.value ? 'block' : 'none';
};

// ===============================
// ESTADO GLOBAL
// ===============================
let mercadoCache = [];

// ===============================
// STORAGE HELPERS
// ===============================
const setEstado = (key, value) => sessionStorage.setItem(key, value);
const getEstado = (key) => sessionStorage.getItem(key);

// ===============================
// SIDEBAR TOGGLE
// ===============================
btnToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('show');
    setEstado(
        'sidebar',
        sidebar.classList.contains('show') ? 'open' : 'closed'
    );
});

document.addEventListener('click', (e) => {
    if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains('show') &&
        !sidebar.contains(e.target) &&
        !btnToggle.contains(e.target)
    ) {
        sidebar.classList.remove('show');
        setEstado('sidebar', 'closed');
    }
});

// ===============================
// FILTRO DE MERCADO
// ===============================
const aplicarFiltro = () => {
    const filtro = inputFiltro.value.toLowerCase().trim();

    if (!filtro) {
        ui.renderizar(mercadoCache);
        return;
    }

    const filtrados = mercadoCache.filter(coin =>
        coin.name.toLowerCase().includes(filtro)
    );

    ui.renderizar(filtrados);
};

inputFiltro.addEventListener('input', (e) => {
    setEstado('filtroMercado', e.target.value);
    actualizarVisibilidadClear();
    aplicarFiltro();
});

btnClearFiltro.addEventListener('click', () => {
    inputFiltro.value = '';
    sessionStorage.removeItem('filtroMercado');
    actualizarVisibilidadClear();
    ui.renderizar(mercadoCache);
});

const filtroGuardado = getEstado('filtroMercado');

if (filtroGuardado) {
    inputFiltro.value = filtroGuardado;
    actualizarVisibilidadClear();
}

// ===============================
// CARGA DE DATOS (CON MANEJO DE ERRORES)
// ===============================
const actualizarApp = async () => {
    ui.mostrarLoader(true);

    try {
        const data = await api.obtenerTopActivos();
        mercadoCache = data;
        aplicarFiltro();
    } catch (error) {
        if (error.message === 'LIMIT_REQUESTS') {
            alert('Demasiadas peticiones 😵‍💫\nEspera un momento y vuelve a intentar.');
        } else {
            alert('Error al conectar con la API');
        }
    } finally {
        ui.mostrarLoader(false);
    }
};

// ===============================
// RESTAURAR ESTADO AL CARGAR
// ===============================
document.addEventListener('DOMContentLoaded', () => {
    // Restaurar estado del sidebar
    if (
        window.innerWidth <= 768 &&
        getEstado('sidebar') === 'open'
    ) {
        sidebar.classList.add('show');
    }

    //MOSTRAR TABLA VACÍA AL INICIO
    ui.renderizar([]);
});

// ===============================
// BOTÓN ACTUALIZAR
// ===============================
btnActualizar.addEventListener('click', actualizarApp);
