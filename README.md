# 🏦 Alke Wallet - Proyecto Módulo 2

**Fundamentos del Desarrollo Front-End**

---

## 📋 Descripción del Proyecto

**Alke Wallet** es una aplicación de billetera digital desarrollada como proyecto de aprendizaje del Módulo 2 - Fundamentos del Desarrollo Front-End. Esta wallet permite a los usuarios gestionar sus activos financieros de manera segura y conveniente.

La aplicación permite:
- **Inicio de sesión** con credenciales seguras
- **Visualización de saldo** disponible y resumen financiero
- **Depósito de fondos**
- **Transferencia de dinero** a otros usuarios
- **Historial de transacciones** completo
- **Gestión de contactos** para transferencias rápidas

---

## 🛠️ Tecnologías Utilizadas

El proyecto está desarrollado utilizando las siguientes tecnologías:

- **HTML5** - Estructura semántica y accesible
- **CSS3** - Estilos modulares y diseño visual (unidades `rem`)
- **JavaScript (ES6+)** - Funcionalidades dinámicas y módulos
- **Bootstrap 5.3.0** - Framework CSS para diseño responsive
- **LocalStorage** - Almacenamiento local de datos
- **SessionStorage** - Gestión de sesiones de usuario

---

## 📁 Estructura del Proyecto

```
ABPModulo2/
│
├── 📄 index.html                    # Página principal (redirección a login)
│
├── 📂 pages/                        # Páginas de la aplicación
│   ├── login.html                   # Pantalla de inicio de sesión
│   ├── menu.html                    # Menú principal / Dashboard
│   ├── deposit.html                 # Pantalla de depósito de fondos
│   ├── sendmoney.html               # Pantalla de envío de dinero
│   └── transactions.html            # Historial de transacciones
│
├── 📂 assets/                       # Recursos estáticos
│   ├── 📂 css/
│   │   ├── styles.css               # Estilos generales compartidos
│   │   ├── login.css                # Estilos específicos de login
│   │   ├── menu.css                 # Estilos específicos del dashboard
│   │   ├── deposit.css              # Estilos específicos de depósito
│   │   ├── sendmoney.css            # Estilos específicos de envío
│   │   └── transactions.css         # Estilos específicos de transacciones
│   │
│   ├── 📂 img/
│   │   └── alkewallet_login.png     # Imagen decorativa del login
│   │
│   └── 📂 js/
│       ├── login.js                 # Módulo de autenticación
│       ├── main.js                  # JavaScript principal del dashboard
│       ├── deposit.js               # Módulo de depósito de fondos
│       ├── sendmoney.js             # Módulo de envío de dinero
│       └── transactions.js          # Módulo de historial de transacciones
│
└── 📄 README.md                     # Este archivo
```

---

## 🚀 Inicio Rápido

### Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (recomendado: Visual Studio Code)
- Servidor web local (opcional, puedes abrir los archivos HTML directamente)

### Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   cd entregables/ABPModulo2
   ```

2. **Abrir en el navegador**
   - Opción 1: Abrir `index.html` directamente en el navegador
   - Opción 2: Usar un servidor local:
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Con Node.js (http-server)
     npx http-server
     
     # Luego abrir: http://localhost:8000
     ```

### Credenciales de Demo

Para probar la aplicación, utiliza las siguientes credenciales:

- **Email**: `usuario@example.com`
- **Password**: `password123`

Estas credenciales se muestran en la página de login para facilitar las pruebas.

---

## 📱 Páginas y Funcionalidades

### 1. **Login** (`pages/login.html`)
- Pantalla de inicio de sesión con diseño de dos columnas
- Formulario de acceso seguro con validación
- Imagen decorativa en el lado derecho
- Credenciales de demo visibles
- Validación de email y contraseña
- Redirección automática al dashboard tras login exitoso

### 2. **Menú Principal / Dashboard** (`pages/menu.html`)
- Panel de control con resumen financiero
- Visualización de saldo disponible
- Total de ingresos y egresos
- Accesos rápidos a funciones principales:
  - Depósito de fondos
  - Envío de dinero
  - Historial de transacciones
- Navegación consistente con navbar y footer
- Cálculo automático de totales desde transacciones

### 3. **Depósito** (`pages/deposit.html`)
- Formulario para depositar fondos
- Validación de montos (mínimo $1)
- Actualización de saldo en tiempo real
- Registro de transacciones tipo `deposit`
- Formato de moneda en pesos chilenos (CLP)
- Inputs grandes y centrados para mejor UX

### 4. **Enviar Dinero** (`pages/sendmoney.html`)
- Formulario de transferencia
- Búsqueda de contactos con dropdown (datalist)
- Validación de destinatario y cantidad
- Gestión de contactos desde LocalStorage
- Validación de saldo suficiente
- Registro de transacciones tipo `transfer-sent`
- Formato de moneda en pesos chilenos (CLP)

### 5. **Transacciones** (`pages/transactions.html`)
- Historial completo de transacciones
- Lista de movimientos realizados con detalles
- Formato de fechas legible
- Diferenciación visual entre ingresos y egresos
- Mensaje cuando no hay transacciones
- Ordenamiento por fecha (más recientes primero)

---

## 💾 Almacenamiento de Datos

El proyecto utiliza **LocalStorage** y **SessionStorage** del navegador para almacenar datos:

### LocalStorage
- **`saldo`**: Saldo actual del usuario (número decimal)
- **`contactos`**: Array de objetos con email y nombre
- **`alkeWallet_transactions`**: Historial completo de transacciones
- **`usuarios`**: Base de datos de usuarios (para desarrollo)

### SessionStorage
- **`usuarioLogueado`**: Estado de sesión (true/false)
- **`usuarioEmail`**: Email del usuario actual
- **`usuarioNombre`**: Nombre del usuario actual

### Estructura de Datos en LocalStorage

```javascript
// Saldo
localStorage.setItem('saldo', '1000');

// Contactos
localStorage.setItem('contactos', JSON.stringify([
    { email: 'juan@example.com', nombre: 'Juan Pérez' },
    { email: 'maria@example.com', nombre: 'María González' }
]));

// Transacciones
localStorage.setItem('alkeWallet_transactions', JSON.stringify([
    {
        id: 'TX-001',
        tipo: 'deposit',
        cantidad: 500,
        fecha: '2024-01-15T10:30:00Z',
        concepto: 'Depósito inicial'
    },
    {
        id: 'TX-002',
        tipo: 'transfer-sent',
        cantidad: 200,
        fecha: '2024-01-16T14:20:00Z',
        concepto: 'Transferencia a Juan',
        recipient: 'juan@example.com'
    }
]));

// Usuarios (mock data)
localStorage.setItem('usuarios', JSON.stringify([
    {
        email: 'usuario@example.com',
        password: 'password123',
        nombre: 'Usuario Demo'
    }
]));
```

---

## 🎨 Arquitectura de Estilos CSS

El proyecto utiliza una **arquitectura modular de CSS** con separación clara de responsabilidades:

### Separación de Responsabilidades

- **Bootstrap 5.3.0**: Maneja **únicamente** la responsividad y el layout
- **CSS Personalizado**: Maneja **únicamente** los estilos visuales

### Archivos CSS

#### `assets/css/styles.css` (Estilos Generales)
- Variables CSS globales (paleta de colores)
- Reset CSS básico
- Estilos base del body y tipografía
- Estilos compartidos de componentes (cards, formularios)
- Contenedores unificados para todas las páginas
- Utilidades generales

**Variables CSS disponibles:**
```css
:root {
    --color-navy: #0c2c55;        /* Color principal oscuro */
    --color-blue: #296374;        /* Color secundario */
    --color-sea: #629fad;         /* Color terciario */
    --color-background: #F3F4F4;  /* Color de fondo */
    --color-white: #ffffff;       /* Color blanco */
}
```

#### Archivos CSS Específicos por Módulo

- **`login.css`**: Estilos del formulario de login, layout de dos columnas, imagen decorativa
- **`menu.css`**: Estilos del dashboard, cards de resumen, acciones rápidas
- **`deposit.css`**: Estilos del formulario de depósito, inputs grandes
- **`sendmoney.css`**: Estilos del formulario de envío, datalist de contactos
- **`transactions.css`**: Estilos de la lista de transacciones, items de historial

### Características de Diseño

- **Unidades `rem`**: Todos los valores de tamaño y espaciado usan `rem` para mejor accesibilidad
- **Color de fondo**: `#F3F4F4` aplicado consistentemente en todas las páginas
- **Tipografía**: Google Fonts (DM Sans para general, IBM Plex Sans para login)
- **Contenedores unificados**: Dimensiones consistentes para transiciones suaves entre páginas
- **Inputs sin spinners**: Los botones de incremento/decremento están ocultos en inputs `type="number"`

---

## 🔧 Archivos JavaScript

El proyecto utiliza una **arquitectura modular de JavaScript**, donde cada página tiene su propio módulo:

### `assets/js/login.js`
Módulo de autenticación. Incluye:
- Validación de email y contraseña
- Verificación de credenciales contra LocalStorage
- Gestión de sesión (SessionStorage)
- Redirección al dashboard
- Inicialización de datos mock si no existen
- Funciones: `validarEmail()`, `mostrarError()`, `mostrarExito()`, `obtenerUsuarios()`, `guardarSesion()`

### `assets/js/main.js`
JavaScript principal del dashboard. Contiene:
- Verificación de sesión activa
- Carga y actualización de saldo
- Cálculo de totales (ingresos y egresos)
- Formateo de moneda en CLP
- Funciones: `verificarSesion()`, `mostrarSaldo()`, `calcularTotales()`, `formatearMoneda()`

### `assets/js/deposit.js`
Módulo de depósito de fondos. Incluye:
- Validación de montos
- Actualización de saldo en LocalStorage
- Registro de transacciones tipo `deposit`
- Formateo de moneda
- Funciones: `obtenerSaldo()`, `actualizarSaldo()`, `agregarTransaccion()`, `formatearMoneda()`

### `assets/js/sendmoney.js`
Módulo de envío de dinero. Incluye:
- Carga de contactos en datalist
- Validación de destinatario y cantidad
- Verificación de saldo suficiente
- Procesamiento de transferencias
- Registro de transacciones tipo `transfer-sent`
- Actualización de saldo
- Funciones: `cargarContactosEnDropdown()`, `obtenerSaldo()`, `actualizarSaldo()`, `agregarTransaccion()`, `formatearMoneda()`

### `assets/js/transactions.js`
Módulo de historial de transacciones. Incluye:
- Carga de transacciones desde LocalStorage
- Renderizado de lista de transacciones
- Formateo de fechas y montos
- Diferenciación visual entre ingresos y egresos
- Funciones: `obtenerTransacciones()`, `renderizarTransacciones()`, `formatearMoneda()`, `formatearFecha()`, `obtenerSimbolo()`

### Nota sobre Funciones Duplicadas

Cada módulo mantiene sus propias funciones utilitarias (como `formatearMoneda()`, `obtenerSaldo()`, etc.) para mantener la independencia de módulos y facilitar el mantenimiento.

---

## 📚 Desarrollo por Fases

El proyecto se desarrolla progresivamente a través de 7 lecciones:

### **Lección 1: Arquitectura Web**
- Estructura de archivos y carpetas
- Flujo de navegación entre pantallas
- Documentación base del proyecto

### **Lección 2: HTML Semántico**
- Estructura HTML semántica
- Formularios accesibles
- Elementos semánticos (header, nav, main, section, footer)
- Atributos ARIA para accesibilidad

### **Lección 3: CSS y Responsividad**
- Estilos CSS personalizados modulares
- Diseño responsive con Bootstrap
- Paleta de colores para fintech
- Unidades `rem` para accesibilidad
- Variables CSS globales

### **Lección 4: Bootstrap**
- Integración de Bootstrap 5.3.0
- Componentes Bootstrap (formularios, cards, navegación)
- Grid system responsive
- Separación: Bootstrap para layout, CSS para estilos

### **Lección 5: JavaScript**
- Funcionalidades dinámicas modulares
- Validación de formularios
- Manejo de eventos
- LocalStorage y SessionStorage
- Gestión de saldo y transacciones
- Formateo de moneda y fechas

### **Lección 6: jQuery**
- (Opcional) Integración de jQuery
- Manipulación del DOM
- Efectos y animaciones

### **Lección 7: Git y GitHub**
- Control de versiones
- Git workflow
- Colaboración en equipo

---

## ✅ Características Implementadas

### Funcionalidades Core
- [x] Estructura HTML semántica y accesible
- [x] Diseño responsive con Bootstrap (solo layout)
- [x] Estilos modulares por página
- [x] Formulario de login con validación
- [x] Dashboard con resumen financiero
- [x] Visualización de saldo en tiempo real
- [x] Depósito de fondos con validación
- [x] Envío de dinero con búsqueda de contactos
- [x] Historial de transacciones completo
- [x] Gestión de contactos
- [x] Almacenamiento en LocalStorage y SessionStorage
- [x] Validación de formularios en tiempo real

### Mejoras de UX/UI
- [x] Búsqueda de contactos con dropdown (datalist)
- [x] Mensajes de error y éxito
- [x] Validación en tiempo real
- [x] Formato de moneda en CLP
- [x] Formato de fechas legible
- [x] Feedback visual al usuario
- [x] Inputs grandes y centrados
- [x] Spinners ocultos en inputs number
- [x] Contenedores unificados para transiciones suaves
- [x] Navbar y footer consistentes en todas las páginas
- [x] Diseño de login con dos columnas e imagen decorativa

### Arquitectura y Código
- [x] CSS modularizado por página
- [x] JavaScript modularizado por funcionalidad
- [x] Variables CSS centralizadas
- [x] Separación de responsabilidades (Bootstrap vs CSS)
- [x] Unidades `rem` para accesibilidad
- [x] Comentarios descriptivos en código
- [x] Nombres de variables y funciones descriptivos

---

## 🔐 Datos Mockeados

El proyecto incluye datos de ejemplo para desarrollo y pruebas:

### Usuario de Demo
- **Email**: `usuario@example.com`
- **Password**: `password123`
- **Nombre**: Usuario Demo

### Datos Iniciales
- **Saldo inicial**: $1,000 CLP
- **Contactos mockeados**:
  - Juan Pérez (juan@example.com)
  - María González (maria@example.com)
  - Carlos Rodríguez (carlos@example.com)

Estos datos se inicializan automáticamente al cargar la aplicación si no existen en LocalStorage.

---

## 📝 Notas de Desarrollo

### Buenas Prácticas Aplicadas

- ✅ Código semántico y accesible (HTML5, ARIA)
- ✅ Separación de responsabilidades (HTML, CSS, JS)
- ✅ CSS modularizado por página
- ✅ JavaScript modularizado por funcionalidad
- ✅ Comentarios descriptivos en el código
- ✅ Nombres de variables y funciones descriptivos
- ✅ Manejo de errores básico
- ✅ Validación de formularios
- ✅ Unidades `rem` para mejor accesibilidad
- ✅ Variables CSS para consistencia
- ✅ Bootstrap solo para responsividad
- ✅ CSS solo para estilos visuales

### Decisiones de Arquitectura

- **CSS Modular**: Cada página tiene su propio archivo CSS para facilitar mantenimiento
- **JS Modular**: Cada funcionalidad tiene su propio módulo JavaScript
- **Sin utils.js**: Las funciones utilitarias permanecen en sus respectivos módulos para mantener independencia
- **Bootstrap para Layout**: Bootstrap maneja únicamente la responsividad y el grid system
- **CSS para Estilos**: Todo el estilo visual está en archivos CSS personalizados
- **Sin Media Queries**: La responsividad se maneja completamente con Bootstrap

---

## 📞 Información del Proyecto

- **Proyecto**: Alke Wallet
- **Módulo**: Módulo 2 - Fundamentos del Desarrollo Front-End
- **Curso**: JavaScript Talento Digital
- **Tipo**: Proyecto de Aprendizaje (ABP)

---

## 📄 Licencia

Este es un proyecto educativo desarrollado como parte del curso JavaScript Talento Digital.

---

## 👨‍💻 Autor

**Daniel Godoy R.**

Desarrollado como parte del programa de formación **Talento Digital**.

---

**Última actualización**: 2026
