# AppSalon - Sistema de Citas para Salones de Belleza

## 1. Definición Estratégica

### Resumen Ejecutivo
**AppSalon** es una aplicación full-stack para la gestión de citas en salones de belleza que conecta a clientes con servicios de estética. Permite a los usuarios agenda citas, mientras que los administradores gestionan el flujo de clientes y servicios.

### Propuesta de Valor
Automatiza el proceso de agendamiento de citas para salones de belleza, eliminando llamadas telefónicas y conflictos de horarios, mientras proporciona a los administradores una visión clara de la ocupación del negocio.

### Objetivos del Proyecto
- Registrar usuarios y verificar cuentas por email
- Visualizar catálogo de servicios disponibles con precios
- Agendar citas seleccionando fecha, hora y servicios
- Cancelar y editar citas programadas
- Panel administrativo para gestionar todas las citas
- Notificaciones por email de confirmación de citas

---

## 2. Arquitectura y Stack Tecnológico

### Justificación del Stack
| Tecnología | Justificación |
|------------|---------------|
| **Vue 3** | Reactividad nativa, Composition API ideal para lógica compleja |
| **Vite** | Hot-reload instantáneo, build ultra-rápido |
| **Pinia** | State management moderno y tipado seguro para Vue 3 |
| **TypeScript** | Tipado estático para mayor mantenibilidad |
| **Express** | Minimalismo, middleware flexible, curva de aprendizaje suave |
| **MongoDB** | Esquemas flexibles para servicios que varían frecuentemente |
| **Mongoose** | Modelado de datos robusto con validaciones integradas |

### Ficha Técnica

#### Frontend
- **Framework**: Vue 3.5+
- **Build Tool**: Vite 8+
- **Lenguaje**: TypeScript 6+
- **State Management**: Pinia 3+
- **Routing**: Vue Router 5+
- **Formularios**: FormKit 2+
- **Validación**: Zod 4+
- **Estilos**: TailwindCSS 4+
- **Notificaciones**: Vue Sonner 2+
- **Testing**: Vitest + Playwright

#### Backend
- **Framework**: Express 5+
- **Lenguaje**: TypeScript 6+
- **Base de Datos**: MongoDB (Atlas)
- **ODM**: Mongoose 9+
- **Autenticación**: JWT (jsonwebtoken)
- **Email**: Nodemailer + Mailtrap
- **Logging**: Pino
- **Runtime**: Node 20+

### Modelo de Estado y Flujo

```
[Cliente]
    │ Auth (JWT) ──► [Pinia Store: user]
    │ Citas    ──► [Pinia Store: appointments]
    │ Servicios──► [Pinia Store: services]
    ▼
[API REST] ◄──► [MongoDB]
```

---

## 3. Alcance Funcional

### Módulos del Sistema

#### Módulo de Autenticación
- Registro de usuarios con validación deemail
- Inicio de sesión con JWT
- Confirmación de cuenta por email
- Recuperación de contraseña

#### Módulo de Servicios
- Catálogo de servicios con precios
- Visualización con formulario de selección

#### Módulo de Citas
- Creación de citas (fecha, hora, servicios)
- Cancelación de citas
- Listado de citas propias
- Panel administrativo de todas las citas

### Funcionalidades Detalladas

- [x] Registro y login de usuarios
- [x] Verificación de cuenta por token
- [x] Renovación de contraseña
- [x] Catálogo de servicios dinámicos
- [x] Selección múltiple de servicios
- [x] Agendamiento de cita con fecha/hora
- [x] Cancelación de citas
- [x] Panel admin: ver todas las citas
- [x] Envío de email de confirmación
- [x] Formateo de moneda (MXN)

### Lógica de Negocio

- Las citas no pueden agendarse en el pasado
- Un usuario solo puede ver sus propias citas
- Administrador puede ver todas las citas
- El `userId` se extrae del token JWT
- El total de la cita se calcula desde el frontend (suma de precios de servicios)

---

## 4. Persistencia y Diseño de Datos

### Modelo Entidad-Relación

```
┌��────────────┐       ┌──────────────────┐       ┌─────────────┐
│    User    │       │   Appointment    │       │  Service   │
├─────────────┤       ├──────────────────┤       ├─────────────┤
│ _id        │◄──── │ _id              │       │ _id        │
│ name       │      │ user ────────────►│       │ name       │
│ email      │      │ services []      │◄─────│ price      │
│ password   │      │ date            │       └─────────────┘
│ token      │      │ time            │
│ verified  │      │ amount          │
│ admin     │      └──────────────────┘
└─────────────┘
```

### Diccionario de Datos

#### User
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | ID único |
| `name` | String | Nombre completo |
| `email` | String | Email único |
| `password` | String | Hash bcrypt |
| `token` | String | Token verificación |
| `verified` | Boolean | Cuenta verificada |
| `admin` | Boolean | Rol administrador |

#### Service
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | ID único |
| `name` | String | Nombre del servicio |
| `price` | Number | Precio en MXN |

#### Appointment
| Campo | Tipo | Descripción |
|-------|------|-------------|
| `_id` | ObjectId | ID único |
| `user` | ObjectId | FK a User |
| `services` | ObjectId[] | FK a Services |
| `date` | Date | Fecha de cita |
| `time` | String | Hora de cita |
| `amount` | Number | Total calculado |

### Flujo de Datos

```
1. Usuario selecciona servicios
2. Frontend calcula total (suma prices)
3. Envía POST /appointments con {date, time, services[], amount}
4. Backend valida datos con express-validator
5. Crea documento en MongoDB
6. Envía email de confirmación
7. Retorna cita creada
```

---

## 5. Infraestructura y Operaciones

### Servicios Externos

| Servicio | Propósito | URL |
|----------|-----------|-----|
| MongoDB Atlas | Base de datos | cloud.mongodb.com |
| Mailtrap | Servidor SMTP | mailtrap.io |
| render.com | Hosting Backend | render.com |
| Vercel/Netlify | Hosting Frontend | - |

### Estrategia de Despliegue

- **Backend**: Render (Node.js) - Requiere variables de entorno
- **Frontend**: Vercel o Netlify - Configurar `VITE_API_URL`
- **MongoDB**: Atlas Cluster Free Tier

---

## 6. Guía de Implementación

### Prerrequisitos

- Node.js 20+
- pnpm 10+
- MongoDB Atlas (cuenta gratuita)
- Mailtrap (cuenta gratuita para testing)

### Proceso de Instalación

```bash
# Clonar repositorio
git clone <repo-url>
cd app-salon

# Instalar dependencias
cd backend && pnpm install
cd ../frontend && pnpm install
```

### Configuración de Entorno

**Backend (.env)**:
```env
MONGO_URI=mongodb+srv://...
FRONTEND_URL=http://localhost:5173
EMAIL_HOST=sandbox.smtp.mailtrap.io
EMAIL_PORT=2525
EMAIL_USER=tu_user
EMAIL_PASS=tu_pass
JWT_SECRET=tu_secret
```

**Frontend (.env.local)**:
```env
VITE_API_URL=http://localhost:4000
```

### Inicialización de Datos

```bash
# Backend - seed de servicios
cd backend
pnpm run seed:import
```

---

## 7. Anatomía del Proyecto

```
app-salon/
├── frontend/               # SPA Vue 3
│   ├── src/
│   │   ├── api/          # Integraciones API
│   │   ├── components/  # Componentes reutilizables
│   │   ├── helpers/      # Utilities
│   │   ├── lib/         # Configuraciones
│   │   ├── routers/     # Rutas
│   │   ├���─ schemas/     # Zod schemas
│   │   ├── stores/     # Pinia stores
│   │   ├── types/      # Tipos TS
│   │   └── views/      # Vistas por módulo
│   └── public/
├── backend/              # API REST Express
│   ├── src/
│   │   ├── config/     # Configuraciones
│   │   ├── controllers# Lógica de negocio
│   │   ├── data/       # Seed data
│   │   ├── emails/     # Plantillas email
│   │   ├── middleware # Middlewares Express
│   │   ├── models/    # Modelos Mongoose
│   │   ├── routes/    # Rutas Express
│   │   ├── types/     # Tipos TS
│   │   └── utils/     # Utilities
│   └── dist/          # Compilación
```

---

## 8. Análisis Post-Desarrollo

### Conceptos Técnicos Implementados

- **JWT**: Autenticación sin estado (stateless)
- **bcrypt**: Hashing de contraseñas
- **MVC**: Separación控制器-modelo-ruta
- **Zod**: Validación de formularios tipada
- **Pinia**: Reactive state management
- **TailwindCSS**: Utility-first CSS

### Retos y Soluciones

1. **Validación de tipos en plantillas Vue**
   - Solución: Usar defineProps<> con tipos de Zod inferidos

2. **Configuración de email en desarrollo**
   - Solución: Mailtrap para testing sin emails reales

3. **Cross-Origin requests**
   - Solución: CORS configurado en Express

---

## Licencia

ISC