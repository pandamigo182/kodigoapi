# TODO List for Kodigo API React Project

## Paso 1: Crear estructura de carpetas
- [x] Crear carpetas: src/components, src/pages, src/services, src/context, src/hooks, src/utils

## Paso 2: Configurar contexto de autenticación
- [x] Crear src/context/AuthContext.jsx
- [x] Crear src/hooks/useAuth.js

## Paso 3: Configurar servicios de API
- [x] Crear src/services/api.js (axios instance)
- [x] Crear src/services/authService.js (login, register)
- [x] Crear src/services/bootcampService.js (get bootcamps)

## Paso 4: Crear páginas
- [x] Crear src/pages/LandingPage.jsx
- [x] Crear src/pages/RegisterPage.jsx
- [x] Crear src/pages/LoginPage.jsx
- [x] Crear src/pages/DashboardPage.jsx

## Paso 5: Crear componentes reutilizables
- [x] Crear src/components/Navbar.jsx
- [x] Crear src/components/Footer.jsx
- [x] Crear src/components/ProtectedRoute.jsx
- [x] Crear src/components/BootcampCard.jsx

## Paso 6: Configurar enrutamiento
- [x] Actualizar src/App.jsx con BrowserRouter y rutas
- [x] Actualizar src/main.jsx para incluir AuthProvider

## Paso 7: Implementar formularios con react-hook-form
- [x] Formulario de registro en RegisterPage
- [x] Formulario de login en LoginPage

## Paso 8: Manejo de errores y estados
- [x] Agregar manejo de errores en servicios
- [x] Agregar estados de carga en componentes

## Paso 9: Estilos básicos
- [x] Actualizar src/App.css con estilos básicos
- [x] Agregar estilos para páginas y componentes

## Paso 10: Pruebas y deploy
- [x] Probar aplicación localmente (npm run dev)
- [ ] Construir para producción (npm run build)
- [ ] Subir a GitHub
- [ ] Deploy en Vercel/Netlify
