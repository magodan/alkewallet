/**
 * Módulo de autenticación - ALKEWALLET
 * Maneja el login con datos mockeados
 */

// ============================================================================
// DATOS MOCKEADOS - Usuarios de ejemplo
// ============================================================================

// Inicializar usuarios mockeados si no existen
if (!localStorage.getItem('usuarios')) {
    const usuarios = [
        {
            email: 'usuario@example.com',
            password: 'password123',
            nombre: 'Usuario Demo'
        },
        {
            email: 'admin@alkewallet.com',
            password: 'admin123',
            nombre: 'Administrador'
        },
        {
            email: 'test@example.com',
            password: 'test1234',
            nombre: 'Usuario Test'
        }
    ];
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

// ============================================================================
// FUNCIONES BÁSICAS
// ============================================================================

// Obtener usuarios guardados
function obtenerUsuarios() {
    const usuarios = localStorage.getItem('usuarios');
    return usuarios ? JSON.parse(usuarios) : [];
}

// Validar formato de email básico
function validarEmail(email) {
    return email.includes('@') && email.includes('.');
}

// Mostrar mensaje de error
function mostrarError(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-danger mt-3';
        errorDiv.innerHTML = '<p>' + mensaje + '</p>';
        errorDiv.classList.remove('d-none');
        errorDiv.setAttribute('role', 'alert');

        // Ocultar después de 5 segundos
        setTimeout(function() {
            errorDiv.classList.add('d-none');
        }, 5000);
    }
}

// Mostrar mensaje de éxito
function mostrarExito(mensaje) {
    const errorDiv = document.getElementById('form-error');
    if (errorDiv) {
        errorDiv.className = 'alert alert-success mt-3';
        errorDiv.innerHTML = '<p>' + mensaje + '</p>';
        errorDiv.classList.remove('d-none');
        errorDiv.setAttribute('role', 'alert');
    }
}

// Guardar sesión del usuario
function guardarSesion(usuario) {
    // Guardar en sessionStorage (se borra al cerrar el navegador)
    sessionStorage.setItem('usuarioLogueado', 'true');
    sessionStorage.setItem('usuarioEmail', usuario.email);
    sessionStorage.setItem('usuarioNombre', usuario.nombre);
}

// ============================================================================
// MANEJO DEL FORMULARIO DE LOGIN
// ============================================================================

// Esperar a que la página cargue completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener el formulario
    const formulario = document.getElementById('login-form');
    
    if (formulario) {
        // Escuchar el evento submit del formulario
        formulario.addEventListener('submit', function(e) {
            // Prevenir que el formulario se envíe normalmente
            e.preventDefault();
            
            // Obtener los valores de los campos
            const emailInput = formulario.querySelector('input[name="email"]');
            const passwordInput = formulario.querySelector('input[name="password"]');
            
            // Guardar los valores en variables
            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // ====================================================================
            // VALIDACIONES BÁSICAS
            // ====================================================================
            
            // Validar que el email no esté vacío
            if (!email) {
                mostrarError('Ingresa tu correo electrónico');
                emailInput.focus();
                return;
            }
            
            // Validar formato de email
            if (!validarEmail(email)) {
                mostrarError('Ingresa un correo electrónico válido');
                emailInput.focus();
                return;
            }
            
            // Validar que la contraseña no esté vacía
            if (!password) {
                mostrarError('Ingresa tu contraseña');
                passwordInput.focus();
                return;
            }
            
            // Validar longitud mínima de contraseña
            if (password.length < 6) {
                mostrarError('La contraseña debe tener al menos 6 caracteres');
                passwordInput.focus();
                return;
            }

            // ====================================================================
            // VERIFICAR CREDENCIALES
            // ====================================================================
            
            // Obtener lista de usuarios
            const usuarios = obtenerUsuarios();
            
            // Buscar usuario que coincida con email y password
            const usuarioEncontrado = usuarios.find(function(usuario) {
                return usuario.email === email && usuario.password === password;
            });

            // Verificar si se encontró el usuario
            if (usuarioEncontrado) {
                // Guardar sesión
                guardarSesion(usuarioEncontrado);
                
                // Mostrar mensaje de éxito
                mostrarExito('¡Bienvenido ' + usuarioEncontrado.nombre + '!');
                
                // Deshabilitar botón durante la redirección
                const submitButton = formulario.querySelector('button[type="submit"]');
                const originalText = submitButton.textContent;
                submitButton.disabled = true;
                submitButton.textContent = 'Iniciando sesión...';
                
                // Redirigir al menú principal después de 1 segundo
                setTimeout(function() {
                    window.location.href = 'menu.html';
                }, 1000);
                
            } else {
                // Credenciales incorrectas
                mostrarError('Email o contraseña incorrectos. Intenta nuevamente.');
                passwordInput.value = '';
                passwordInput.focus();
            }
        });
    }
});
