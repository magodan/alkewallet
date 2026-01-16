/**
 * JavaScript principal - ALKEWALLET
 * Funcionalidades del dashboard y navegación
 */

// ============================================================================
// FUNCIONES BÁSICAS
// ============================================================================

// Obtener el saldo actual
function obtenerSaldo() {
    const saldo = localStorage.getItem('saldo');
    return saldo ? parseFloat(saldo) : 0;
}

// Formatear cantidad como moneda
function formatearMoneda(cantidad) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP'
    }).format(cantidad);
}

// Obtener transacciones
function obtenerTransacciones() {
    const transacciones = localStorage.getItem('alkeWallet_transactions');
    return transacciones ? JSON.parse(transacciones) : [];
}

// Calcular el saldo desde las transacciones
function calcularSaldoDesdeTransacciones() {
    const transacciones = obtenerTransacciones();
    let saldo = 0;
    
    transacciones.forEach(function(transaccion) {
        if (transaccion.type === 'deposit' || transaccion.type === 'transfer-received') {
            saldo += parseFloat(transaccion.amount || 0);
        } else if (transaccion.type === 'transfer-sent' || transaccion.type === 'withdrawal') {
            saldo -= parseFloat(transaccion.amount || 0);
        }
    });
    
    return saldo;
}

// Calcular y guardar el saldo en localStorage
function calcularYGuardarSaldo() {
    const saldoCalculado = calcularSaldoDesdeTransacciones();
    localStorage.setItem('saldo', saldoCalculado.toFixed(2));
    return saldoCalculado;
}

// Calcular totales de ingresos y egresos
function calcularTotales() {
    const transacciones = obtenerTransacciones();
    let totalIngresos = 0;
    let totalEgresos = 0;

    transacciones.forEach(function(transaccion) {
        if (transaccion.type === 'deposit' || transaccion.type === 'transfer-received') {
            totalIngresos += parseFloat(transaccion.amount || 0);
        } else if (transaccion.type === 'transfer-sent' || transaccion.type === 'withdrawal') {
            totalEgresos += parseFloat(transaccion.amount || 0);
        }
    });

    return {
        ingresos: totalIngresos,
        egresos: totalEgresos
    };
}

// Actualizar el saldo en el dashboard
function actualizarSaldoDisplay() {
    // Recalcular y guardar el saldo desde transacciones
    calcularYGuardarSaldo();
    
    const saldo = obtenerSaldo();
    const saldoElement = document.getElementById('saldoDisplay');
    
    if (saldoElement) {
        saldoElement.textContent = formatearMoneda(saldo);
    }
}

// Actualizar totales de ingresos y egresos
function actualizarTotales() {
    const totales = calcularTotales();
    
    const ingresosElement = document.getElementById('total-income');
    const egresosElement = document.getElementById('total-expenses');
    
    if (ingresosElement) {
        ingresosElement.textContent = formatearMoneda(totales.ingresos);
    }
    
    if (egresosElement) {
        egresosElement.textContent = formatearMoneda(totales.egresos);
    }
}

// Verificar si el usuario está logueado
function verificarSesion() {
    const usuarioLogueado = sessionStorage.getItem('usuarioLogueado');
    
    if (!usuarioLogueado || usuarioLogueado !== 'true') {
        // Si no hay sesión, redirigir al login
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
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
    
    // Verificar sesión antes de mostrar contenido
    if (!verificarSesion()) {
        return;
    }
    
    // Recalcular y guardar el saldo desde transacciones al cargar
    calcularYGuardarSaldo();
    
    // Actualizar saldo y totales
    actualizarSaldoDisplay();
    actualizarTotales();
    
    // Escuchar cambios en las transacciones para recalcular el saldo
    window.addEventListener('storage', function(e) {
        if (e.key === 'alkeWallet_transactions') {
            calcularYGuardarSaldo();
            actualizarSaldoDisplay();
            actualizarTotales();
        }
        if (e.key === 'saldo') {
            actualizarSaldoDisplay();
            actualizarTotales();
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
