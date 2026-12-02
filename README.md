# Tareas API

API REST para la gestión de tareas organizadas por categorías, con registro de usuarios, verificación de correo electrónico y autenticación mediante JWT.

- **API desplegada:** https://tareas-backend-lc64.onrender.com/api/health
- **Frontend desplegado:** https://tareas-frontend-ebon.vercel.app
- **Repositorio del frontend:** https://github.com/benjavaldez2812-oss/tareas-frontend

## Tecnologías

Node.js, Express, MongoDB (Mongoose), bcrypt, jsonwebtoken, nodemailer, zod, cors y dotenv.

## Arquitectura

El proyecto sigue una arquitectura en capas:

```
src/
├── routes/         Definición de endpoints y middlewares aplicados
├── controllers/    Manejo de request y response
├── services/       Lógica de negocio
├── repositories/   Acceso a la base de datos
├── models/         Esquemas de Mongoose
├── middlewares/    Autenticación JWT, validación, manejo de errores
├── validators/     Esquemas de validación (zod)
└── utils/          Error personalizado y envío de correos (nodemailer)
```

## Seguridad

- Contraseñas almacenadas con hash bcrypt.
- Autenticación con JWT (Bearer token) y expiración configurable.
- Verificación de correo: al registrarse se envía por correo (nodemailer) un enlace de activación con un token aleatorio de un solo uso. Se almacena únicamente su hash SHA-256 y vence a las 24 horas. Las cuentas sin verificar no pueden iniciar sesión.
- Cada usuario accede únicamente a sus propias tareas y categorías.
- Validación de entrada en los endpoints de escritura y manejo centralizado de errores.
- CORS restringido a los orígenes configurados.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor |
| `MONGO_URI` | Cadena de conexión a MongoDB |
| `JWT_SECRET` | Secreto de firma de los tokens |
| `JWT_EXPIRES_IN` | Duración del token (por ejemplo `1d`) |
| `FRONTEND_URL` | URL del frontend, usada en el enlace de verificación |
| `CORS_ORIGINS` | Orígenes permitidos, separados por coma |
| `SMTP_HOST` | Servidor SMTP |
| `SMTP_PORT` | Puerto SMTP |
| `SMTP_USER` | Usuario SMTP |
| `SMTP_PASS` | Contraseña SMTP |
| `MAIL_FROM` | Remitente de los correos |

Se incluye un archivo `.env.example` como referencia.

## Ejecución en desarrollo

```bash
npm install
npm run dev
```

## Modelo de datos

- **User:** name, email (único), password (hash), isVerified.
- **Category:** name, color, user (referencia a User). Único por usuario y nombre.
- **Task:** title, description, status, dueDate, category (referencia a Category, con populate), user (referencia a User).

## Endpoints

Prefijo base: `/api`. Los endpoints protegidos requieren el header `Authorization: Bearer <token>`.

Formato de error: `{ "message": "...", "errors": [{ "field": "...", "message": "..." }] }`

### Autenticación

| Método | Ruta | Protegido | Body / Query | Respuestas |
|---|---|---|---|---|
| POST | `/auth/register` | No | `{ name, email, password }` (contraseña mínima de 8 caracteres) | 201, 400, 409 |
| GET | `/auth/verify-email?token=` | No | query `token` | 200, 400 |
| POST | `/auth/login` | No | `{ email, password }` | 200 `{ token, user }`, 401, 403 (cuenta sin verificar) |
| GET | `/auth/me` | Sí | — | 200, 401 |

### Categorías

| Método | Ruta | Protegido | Body | Respuestas |
|---|---|---|---|---|
| GET | `/categories` | Sí | — | 200 |
| GET | `/categories/:id` | Sí | — | 200, 404 |
| POST | `/categories` | Sí | `{ name, color? }` (color en formato `#rrggbb`) | 201, 400 |
| PUT | `/categories/:id` | Sí | `{ name?, color? }` | 200, 404 |
| DELETE | `/categories/:id` | Sí | — | 204, 404 |

Al eliminar una categoría, las tareas asociadas quedan sin categoría.

### Tareas

| Método | Ruta | Protegido | Body / Query | Respuestas |
|---|---|---|---|---|
| GET | `/tasks` | Sí | query opcional: `status`, `category`, `q` | 200 |
| GET | `/tasks/:id` | Sí | — | 200, 404 |
| POST | `/tasks` | Sí | `{ title, description?, status?, dueDate?, category? }` | 201, 400 |
| PUT | `/tasks/:id` | Sí | mismos campos, todos opcionales | 200, 404 |
| DELETE | `/tasks/:id` | Sí | — | 204, 404 |

Valores válidos de `status`: `pending`, `in_progress`, `done`. El campo `dueDate` usa el formato `YYYY-MM-DD`.

### Otros

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/health` | Estado del servicio |

## Documentación Postman

El archivo `postman_collection.json` contiene todos los endpoints. Define las variables `baseUrl`, `token`, `categoryId` y `taskId`; la solicitud de login guarda el token automáticamente.

## Despliegue

- **Base de datos:** MongoDB Atlas.
- **Backend:** Render.
- **Envío de correos:** nodemailer mediante SMTP.