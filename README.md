# Tareas API (Backend)

API REST de gestión de tareas con categorías. Node.js + Express + MongoDB (Mongoose).
Arquitectura en capas: `routes → controllers → services → repositories`.

## Stack
Express, Mongoose, bcrypt, jsonwebtoken, nodemailer, zod (validación), cors, dotenv.

## Estructura
```
src/
  routes/        # definición de endpoints + middlewares
  controllers/   # manejo de request/response
  services/      # lógica de negocio
  repositories/  # acceso a BD
  models/        # esquemas Mongoose
  middlewares/   # auth JWT, validate, errorHandler, asyncHandler
  validators/    # esquemas zod
  utils/         # AppError, mailer (nodemailer)
```

## Instalación local
```bash
npm install
cp .env.example .env   # completar variables
npm run dev            # http://localhost:4000
```
Sin `SMTP_HOST`, el link de verificación se imprime en la consola del servidor.

## Variables de entorno
| Variable | Descripción |
|---|---|
| PORT | Puerto (default 4000) |
| MONGO_URI | Cadena de conexión MongoDB |
| JWT_SECRET | Secreto para firmar JWT |
| JWT_EXPIRES_IN | Expiración del token (ej. `1d`) |
| FRONTEND_URL | URL del frontend (se usa en el link del mail) |
| CORS_ORIGINS | Orígenes permitidos, separados por coma |
| SMTP_HOST / SMTP_PORT / SMTP_USER / SMTP_PASS | Config SMTP para nodemailer |
| MAIL_FROM | Remitente |

## Seguridad
- Contraseñas hasheadas con bcrypt (10 rounds).
- JWT Bearer con expiración. Todas las rutas de tareas/categorías requieren token.
- Cada usuario sólo accede a sus propios recursos.
- Verificación de email: al registrarse se envía un link con token aleatorio (se guarda su hash SHA-256, vence en 24 h). Sin verificar no se puede iniciar sesión.

## Endpoints
Base: `/api`. Rutas protegidas: header `Authorization: Bearer <token>`.
Errores: `{ "message": "...", "errors": [{ "field", "message" }] }`.

### Auth
| Método | Ruta | Auth | Body / Query | Respuesta |
|---|---|---|---|---|
| POST | /auth/register | No | `{ name, email, password(min 8) }` | 201 `{ message }` |
| GET | /auth/verify-email?token=... | No | query `token` | 200 `{ message }` / 400 |
| POST | /auth/login | No | `{ email, password }` | 200 `{ token, user }` / 401 / 403 (no verificado) |
| GET | /auth/me | Sí | — | 200 `{ id, name, email }` |

### Categorías
| Método | Ruta | Body | Respuesta |
|---|---|---|---|
| GET | /categories | — | 200 `[Category]` |
| GET | /categories/:id | — | 200 / 404 |
| POST | /categories | `{ name, color? (#rrggbb) }` | 201 |
| PUT | /categories/:id | `{ name?, color? }` | 200 / 404 |
| DELETE | /categories/:id | — | 204 (las tareas quedan sin categoría) |

### Tareas
| Método | Ruta | Body / Query | Respuesta |
|---|---|---|---|
| GET | /tasks | query opcional: `status`, `category`, `q` | 200 `[Task]` (con `category` populada) |
| GET | /tasks/:id | — | 200 / 404 |
| POST | /tasks | `{ title, description?, status? (pending\|in_progress\|done), dueDate? (YYYY-MM-DD), category? (id) }` | 201 |
| PUT | /tasks/:id | mismos campos, todos opcionales | 200 / 404 |
| DELETE | /tasks/:id | — | 204 |

### Otros
`GET /api/health` → `{ ok: true }`

## Modelo de datos
- **User**: name, email (único), password (hash), isVerified, verifyTokenHash, verifyTokenExpires
- **Category**: name, color, user (ref User) — único por (user, name)
- **Task**: title, description, status, dueDate, category (ref Category → populate), user (ref User)

## Postman
Importar `postman_collection.json`. Variables: `baseUrl` y `token` (el request de Login guarda el token automáticamente).

## Deploy (Render + MongoDB Atlas)
1. Crear cluster gratuito en MongoDB Atlas, usuario y permitir acceso de red `0.0.0.0/0`; copiar la URI.
2. En Render: New → Web Service → repo del backend. Build: `npm install`. Start: `npm start`.
3. Cargar las variables de entorno (`FRONTEND_URL` y `CORS_ORIGINS` = URL del frontend desplegado).
4. Probar `https://TU-API.onrender.com/api/health`.

Nota SMTP: algunos hosting gratuitos bloquean puertos SMTP; si pasa, usar un proveedor que ofrezca el puerto 2525 (Brevo, Mailtrap) o probar otro hosting.
