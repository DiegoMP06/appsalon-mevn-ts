# Backend - AppSalon API

API REST construida con Express para el sistema de citas de salones de belleza.

## Stack Tecnológico

- **Express 5** - Framework web
- **TypeScript 6** - Lenguaje
- **MongoDB** - Base de datos
- **Mongoose 9** - ODM
- **JWT** - Autenticación
- **Nodemailer** - Envío de emails
- **Pino** - Logging

## Estructura

```
src/
├── config/         # Configuraciones (DB, logger, nodemailer)
├── controllers/   # Lógica de negocio
├── data/         # Seed data
├── emails/       # Servicios de email
├── middleware/   # Middlewares Express
├── models/       # Modelos Mongoose
├── routes/       # Definición de rutas
├── types/       # Tipos TypeScript
└── utils/      # Utilidades
```

## Comandos

```bash
# Desarrollo con hot-reload
pnpm dev

# Build producción
pnpm build

# Seed de servicios
pnpm run seed:import
```

## Endpoints

### Auth
| Method | Path | Descripción |
|--------|------|-------------|
| POST | `/api/auth/register` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión |
| GET | `/api/auth/verify/:token` | Verificar cuenta |
| POST | `/api/auth/forgot-password` | Solicitar recuperación |
| POST | `/api/auth/reset-password/:token` | Nueva contraseña |

### Services
| Method | Path | Descripción |
|--------|------|-------------|
| GET | `/api/services` | Listar servicios |

### Appointments
| Method | Path | Descripción |
|--------|------|-------------|
| GET | `/api/appointments` | Mis citas |
| POST | `/api/appointments` | Crear cita |
| DELETE | `/api/appointments/:id` | Cancelar cita |
| PUT | `/api/appointments/:id` | Editar cita |
| GET | `/api/appointments/all` | Admin: todas las |

### Users
| Method | Path | Descripción |
|--------|------|-------------|
| GET | `/api/users` | Admin: listar usuarios |