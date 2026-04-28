# Frontend - AppSalon

Interfaz de usuario construida con Vue 3 para el sistema de citas de salones de belleza.

## Stack Tecnológico

- **Vue 3.5** - Framework progresivo
- **Vite 8** - Build tool
- **TypeScript 6** - Lenguaje
- **Pinia 3** - State management
- **Vue Router 5** - Routing
- **FormKit 2** - Formularios
- **Zod 4** - Validación
- **TailwindCSS 4** - Estilos
- **Vue Sonner 2** - Notificaciones

## Estructura

```
src/
├── api/           # Clientes API
├── components/    # Componentes reutilizables
├── helpers/       # Utilidades (formato fecha, moneda)
├── lib/          # Configuraciones
├── router/       # Definición de rutas
├── schemas/       # Schemas Zod
├── stores/       # Pinia stores (user, appointments, services)
├── types/        # Tipos TypeScript
└── views/       # Vistas por módulo
    ├── admin/
    ├── appointments/
    └── auth/
```

## Comandos

```bash
# Desarrollo
pnpm dev

# Build producción
pnpm build

# Type-check
pnpm type-check

# Tests unitarios
pnpm test:unit

# Tests E2E
pnpm test:e2e

# Linting
pnpm lint
```

## Rutas

| Path | Componente | Descripción |
|------|-------------|-------------|
| `/` | Home | Redirección a servicios |
| `/login` | LoginView | Inicio de sesión |
| `/register` | RegisterView | Registro |
| `/forgot-password` | ForgotPasswordView | Recuperar contraseña |
| `/Services` | ServicesView | Catálogo de servicios |
| `/appointment` | AppointmentView | Nueva cita |
| `/appointment/edit/:id` | EditAppointmentLayout | Editar cita |
| `/my-appointments` | MyAppointmentsView | Mis citas |
| `/admin` | AppointmentsView | Admin: todas las citas |