# Backend — LTI ATS

API en **TypeScript + Express + Prisma**.

## Requisitos previos

- [Node.js](https://nodejs.org/) 18 o superior
- [pnpm](https://pnpm.io/) (`npm i -g pnpm`)
- Una base de datos PostgreSQL (puedes levantarla con el `docker-compose.yml` de la raíz)

## 1. Clonar el repositorio

```powershell
git clone <url-del-repositorio>
cd AI4Devs-tdd-2604/backend
```

## 2. Instalar dependencias

```powershell
pnpm install
```

## 3. Configurar variables de entorno

Copia el `.env` de ejemplo (en la raíz del proyecto) y ajusta la cadena de conexión a tu base de datos PostgreSQL (`DATABASE_URL`).

## 4. Preparar la base de datos (Prisma)

```powershell
pnpm prisma:generate   # genera el cliente de Prisma
```

> Si necesitas crear el esquema en la base de datos, usa `npx prisma migrate dev`.

## 5. Arrancar el backend

```powershell
pnpm dev      # modo desarrollo con recarga automática (ts-node-dev)
```

Para producción:

```powershell
pnpm build    # compila TypeScript a dist/
pnpm start    # arranca dist/index.js
```

El servidor queda disponible en `http://localhost:3010` (o el puerto configurado).

## 6. Ejecutar los tests unitarios

Los tests usan **Jest** con **ts-jest** (configuración en `jest.config.js`). Se reconocen los ficheros `*.test.ts` y `*.spec.ts` dentro de `src/`.

```powershell
pnpm test
```

## Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `pnpm dev` | Arranca en desarrollo con recarga automática |
| `pnpm build` | Compila TypeScript a `dist/` |
| `pnpm start` | Arranca la versión compilada |
| `pnpm test` | Ejecuta los tests unitarios con Jest |
| `pnpm prisma:generate` | Genera el cliente de Prisma |
