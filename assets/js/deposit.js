/**
 * Módulo de depósito - ALKEWALLET
 * Maneja la funcionalidad de depositar fondos
 */

// ============================================================================
// FUNCIONES BÁSICAS
// ============================================================================

// Obtener el saldo actual (desde localStorage, que se actualiza desde transacciones)
function obtenerSaldo() {
    const saldo = localStorage.getItem('saldo');
    return saldo ? parseFloat(saldo) : 0;
}

// Mostrar el saldo en la página
function mostrarSaldo() {
    // Recalcular y guardar el saldo desde transacciones
    calcularYGuardarSaldo();
    
    const saldo = obtenerSaldo();
    const saldoFormateado = formatearMoneda(saldo);
    
    const saldoElement = document.getElementById('available-balance');
    if (saldoElement) {
        saldoElement.textContent = saldoFormateado;
    }
}

// formatear moneda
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

// Agregar una nueva transacción y recalcular el saldo
function agregarTransaccion(transaccion) {
    const transacciones = obtenerTransacciones();
    
    const nuevaTransaccion = {
        id: 'TX-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
        type: transaccion.type,
        amount: parseFloat(transaccion.amount),
        date: new Date().toISOString(),
        concept: transaccion.concept || '',
        status: 'completed'
    };
    
    transacciones.unshift(nuevaTransaccion); // Agregar al inicio
    localStorage.setItem('alkeWallet_transactions', JSON.stringify(transacciones));
    
    // Recalcular y guardar el saldo después de agregar la transacción
    calcularYGuardarSaldo();
    
    // Actualizar visualización del saldo
    mostrarSaldo();
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-danger mt-3';
        errorDiv.textContent = mensaje;
        errorDiv.classList.remove('d-none');
    }
}

// Mostrar mensaje de éxito
function mostrarExito(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-success mt-3';
        errorDiv.textContent = mensaje;
        errorDiv.classList.remove('d-none');
    }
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
// MANEJO DEL FORMULARIO
// ============================================================================

// Esperar a que la página cargue completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Mostrar el saldo al cargar la página
    mostrarSaldo();
    
    // Obtener el formulario
    const formulario = document.getElementById('deposit-form');

    if (formulario) {
        // Escuchar el evento submit del formulario
        formulario.addEventListener('submit', function(e) {
            // Prevenir que el formulario se envíe normalmente
            e.preventDefault();
            
            // Obtener los valores de los campos
            const cantidadInput = formulario.querySelector('input[name="amount"]');
            const conceptoInput = formulario.querySelector('input[name="concept"]');
            
            // Guardar los valores en variables
            const cantidad = parseFloat(cantidadInput.value);
            const concepto = conceptoInput.value.trim();

            // ====================================================================
            // VALIDACIONES BÁSICAS
            // ====================================================================
            
            // Validar que la cantidad no esté vacía y sea mayor a 0
            if (!cantidad || cantidad <= 0) {
                mostrarError('Ingresa una cantidad válida mayor a $0');
                return;
            }
            
            // Validar que el concepto no esté vacío
            if (!concepto) {
                mostrarError('Ingresa un concepto para el depósito');
                return;
            }

            // ====================================================================
            // PROCESAR EL DEPÓSITO
            // ====================================================================
            
            // Agregar transacción al historial (esto recalcula y guarda el saldo automáticamente)
            agregarTransaccion({
                type: 'deposit',
                amount: cantidad,
                concept: concepto
            });
            
            // Mostrar mensaje de éxito
            mostrarExito('Depósito de ' + formatearMoneda(cantidad) + ' realizado exitosamente');
            
            // Limpiar el formulario
            formulario.reset();
        });
    }
    
    // Escuchar cambios en las transacciones para recalcular el saldo
    window.addEventListener('storage', function(e) {
        if (e.key === 'alkeWallet_transactions') {
            calcularYGuardarSaldo();
            mostrarSaldo();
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

