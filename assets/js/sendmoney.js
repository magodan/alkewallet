/**
 * Módulo de envío de dinero - ALKEWALLET
 * Maneja la funcionalidad de transferir dinero a otros usuarios
 */

// ============================================================================
// DATOS MOCKEADOS
// ============================================================================

// Inicializar contactos mockeados
if (!localStorage.getItem('contactos')) {
    const contactos = [
        { email: 'juan@example.com', nombre: 'Juan Pérez' },
        { email: 'maria@example.com', nombre: 'María González' },
        { email: 'carlos@example.com', nombre: 'Carlos Rodríguez' }
    ];
    localStorage.setItem('contactos', JSON.stringify(contactos));
}

// ============================================================================
// FUNCIONES BÁSICAS
// ============================================================================

// Obtener los contactos guardados
function obtenerContactos() {
    const contactos = localStorage.getItem('contactos');
    return contactos ? JSON.parse(contactos) : [];
}

// Cargar contactos en el dropdown (datalist)
function cargarContactosEnDropdown() {
    const contactos = obtenerContactos();
    const datalist = document.getElementById('contactos-list');
    
    if (datalist) {
        // Limpiar el datalist primero
        datalist.innerHTML = '';
        
        // Agregar cada contacto como opción
        contactos.forEach(function(contacto) {
            const opcion = document.createElement('option');
            opcion.value = contacto.email;
            opcion.textContent = contacto.nombre + ' (' + contacto.email + ')';
            datalist.appendChild(opcion);
        });
    }
}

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
    
    // Actualizar saldo en la página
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
// Mostrar mensaje de error
function mostrarError(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-danger mt-3';
        errorDiv.innerHTML = '<p>' + mensaje + '</p>';
        errorDiv.classList.remove('d-none');
    }
}

// Mostrar mensaje de éxito
function mostrarExito(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-success mt-3';
        errorDiv.innerHTML = '<p>' + mensaje + '</p>';
        errorDiv.classList.remove('d-none');
    }
}

// Validar email básico
function validarEmail(email) {
    return email.includes('@') && email.includes('.');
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
        status: 'completed',
        recipient: transaccion.recipient || ''
    };
    
    transacciones.unshift(nuevaTransaccion); // Agregar al inicio
    localStorage.setItem('alkeWallet_transactions', JSON.stringify(transacciones));
    
    // Recalcular y guardar el saldo después de agregar la transacción
    calcularYGuardarSaldo();
    
    // Actualizar visualización del saldo
    mostrarSaldo();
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
    
    // Recalcular y guardar el saldo al cargar
    calcularYGuardarSaldo();
    
    // Mostrar el saldo al cargar la página
    mostrarSaldo();
    
    // Cargar contactos en el dropdown
    cargarContactosEnDropdown();
    
    // Obtener el formulario
    const formulario = document.getElementById('send-money-form');

    if (formulario) {
        // Escuchar el evento submit del formulario
        formulario.addEventListener('submit', function(e) {
            // Prevenir que el formulario se envíe normalmente
            e.preventDefault();
            
            // Obtener los valores de los campos
            const destinatarioInput = formulario.querySelector('input[name="contact-search"]');
            const cantidadInput = formulario.querySelector('input[name="amount"]');
            const conceptoInput = formulario.querySelector('input[name="concept"]');
            
            // Guardar los valores en variables
            let destinatario = destinatarioInput.value.trim();
            const cantidad = parseFloat(cantidadInput.value);
            const concepto = conceptoInput.value.trim();

            // Extraer solo el email si viene con formato "Nombre (email@example.com)"
            if (destinatario.includes('(') && destinatario.includes(')')) {
                const inicio = destinatario.indexOf('(') + 1;
                const fin = destinatario.indexOf(')');
                destinatario = destinatario.substring(inicio, fin);
            }

            // ====================================================================
            // VALIDACIONES BÁSICAS
            // ====================================================================
            
            // Validar que el destinatario no esté vacío
            if (!destinatario) {
                mostrarError('Ingresa un correo del destinatario');
                return;
            }
            
            // Validar formato de email básico
            if (!validarEmail(destinatario)) {
                mostrarError('Ingresa un correo electrónico válido');
                return;
            }
            
            // Validar que la cantidad no esté vacía y sea mayor a 0
            if (!cantidad || cantidad <= 0) {
                mostrarError('Ingresa una cantidad válida mayor a $0');
                return;
            }
            
            // Validar que haya saldo suficiente (el saldo se calcula desde transacciones)
            const saldoActual = obtenerSaldo();
            if (cantidad > saldoActual) {
                mostrarError('No tienes saldo suficiente. Saldo disponible: ' + formatearMoneda(saldoActual));
                return;
            }

            // Validar que el concepto no esté vacío
            if (!concepto) {
                mostrarError('Ingresa un concepto para la transferencia');
                return;
            }

            // ====================================================================
            // PROCESAR LA TRANSFERENCIA
            // ====================================================================
            
            // Agregar transacción al historial (esto recalcula y guarda el saldo automáticamente)
            agregarTransaccion({
                type: 'transfer-sent',
                amount: cantidad,
                concept: concepto,
                recipient: destinatario
            });
            
            // Mostrar mensaje de éxito
            mostrarExito('Transferencia de ' + formatearMoneda(cantidad) + ' enviada exitosamente a ' + destinatario);
            
            // Limpiar el formulario
            formulario.reset();
            
            // Recargar contactos por si se agregó uno nuevo
            cargarContactosEnDropdown();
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

