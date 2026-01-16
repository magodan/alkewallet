/**
 * Módulo de transacciones - ALKEWALLET
 * Maneja la visualización del historial de transacciones
 */

// ============================================================================
// FUNCIONES BÁSICAS
// ============================================================================

// Obtener transacciones
function obtenerTransacciones() {
    const transacciones = localStorage.getItem('alkeWallet_transactions');
    return transacciones ? JSON.parse(transacciones) : [];
}

// Formatear cantidad como moneda
function formatearMoneda(cantidad) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'clp'
    }).format(cantidad);
}

// Formatear fecha
function formatearFecha(fechaISO) {
    const fecha = new Date(fechaISO);
    return new Intl.DateTimeFormat('es-CL', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(fecha);
}

// Obtener el tipo de transacción en español
function obtenerTipoTransaccion(tipo) {
    const tipos = {
        'deposit': 'Depósito',
        'transfer-sent': 'Enviado',
        'transfer-received': 'Recibido',
        'withdrawal': 'Retiro'
    };
    return tipos[tipo] || tipo;
}

// Obtener la clase CSS según el tipo de transacción
function obtenerClaseTipo(tipo) {
    const clases = {
        'deposit': 'text-success',
        'transfer-sent': 'text-danger',
        'transfer-received': 'text-success',
        'withdrawal': 'text-danger'
    };
    return clases[tipo] || '';
}

// Obtener el símbolo según el tipo de transacción
function obtenerSimbolo(tipo) {
    if (tipo === 'deposit' || tipo === 'transfer-received') {
        return '+ ';
    }
    return '- ';
}

// Renderizar transacciones
function renderizarTransacciones() {
    const transacciones = obtenerTransacciones();
    const container = document.getElementById('transactions-container');
    const noTransactions = document.getElementById('no-transactions');
    
    if (!container) {
        return;
    }
    
    // Limpiar el contenedor
    container.innerHTML = '';
    
    // Si no hay transacciones, mostrar mensaje
    if (transacciones.length === 0) {
        if (noTransactions) {
            noTransactions.classList.remove('d-none');
            container.appendChild(noTransactions);
        }
        return;
    }
    
    // Ocultar mensaje de no transacciones
    if (noTransactions) {
        noTransactions.classList.add('d-none');
    }
    
    // Crear lista de transacciones
    const lista = document.createElement('div');
    lista.className = 'list-group';
    
    transacciones.forEach(function(transaccion) {
        const item = document.createElement('div');
        item.className = 'list-group-item list-group-item-action';
        
        const tipo = transaccion.type || 'unknown';
        const monto = parseFloat(transaccion.amount || 0);
        let concepto = transaccion.concept.charAt(0).toUpperCase() + transaccion.concept.slice(1).toLowerCase() || 'Sin concepto';
        const fecha = transaccion.date ? formatearFecha(transaccion.date) : 'Fecha no disponible';
        
        // Si es una transferencia enviada, mostrar el destinatario
        if (tipo === 'transfer-sent' && transaccion.recipient) {
            concepto = concepto + ' → ' + transaccion.recipient;
            concepto = concepto.charAt(0).toUpperCase() + concepto.slice(1).toLowerCase();

        }
        
        item.innerHTML = `
            <div class="d-flex w-100 justify-content-between align-items-center">
                <div class="flex-grow-1">
                    <h5 class="mb-1">${obtenerTipoTransaccion(tipo)}</h5>
                    <p class="mb-1">${concepto}</p>
                    <small class="text-muted">${fecha}</small>
                </div>
                <div class="text-end">
                    <span class="h5 mb-0 ${obtenerClaseTipo(tipo)}">
                        ${obtenerSimbolo(tipo)}${formatearMoneda(monto)}
                    </span>
                </div>
            </div>
        `;
        
        lista.appendChild(item);
    });
    
    container.appendChild(lista);
}

// Cerrar sesión
function cerrarSesion() {
    // Limpiar sessionStorage
    sessionStorage.removeItem('usuarioLogueado');
    sessionStorage.removeItem('usuarioEmail');
    sessionStorage.removeItem('usuarioNombre');
    
    // Redirigir al login
    window.location.href = 'login.html';
}


// ============================================================================
// INICIALIZACIÓN
// ============================================================================

// Esperar a que la página cargue completamente
document.addEventListener('DOMContentLoaded', function() {
    // Renderizar transacciones al cargar la página
    renderizarTransacciones();
    
    // Escuchar cambios en localStorage para actualizar la lista
    window.addEventListener('storage', function(e) {
        if (e.key === 'alkeWallet_transactions') {
            renderizarTransacciones();
        }
    });
    
    // Botón de cerrar sesión
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            cerrarSesion();
        });
    }
});

