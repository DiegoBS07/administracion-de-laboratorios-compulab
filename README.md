# Administracion de laboratorios CompuLab

Requisitos: Node.js 24 o superior (y Docker para levantar los contenedores).

1. Instalar: `npm ci` dentro de `backend/` y dentro de `frontend/`
2. Correr las pruebas: `npm test` dentro de cada carpeta (`npm run verificar` agrega la verificación de tipos)
3. Levantar todo con Docker: copiar `.env.example` como `.env` y ejecutar `docker compose up --build`
4. Abrir `http://localhost:8080` y elegir en el selector de demostración a Ana (estudiante), Marta (coordinación de laboratorio), Carlos (soporte) o Diego (asistente)
5. Sin Docker: `npm run dev` en `backend/` (API en el puerto 2000, datos en memoria) y en `frontend/` (`http://localhost:5173`)
6. Opcional, pruebas contra PostgreSQL: definir `APP_DB_PRUEBAS=postgres://usuario:clave@localhost:5432/base` antes de `npm test` en `backend/`