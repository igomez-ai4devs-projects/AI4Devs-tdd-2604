# CLAUDE.md — Descripción funcional del Backend

## Visión de producto

Este backend es el núcleo de un **sistema de seguimiento de candidatos (ATS — Applicant Tracking System)** llamado **LTI**. Su propósito es permitir que un equipo de reclutamiento **registre y gestione candidatos** junto con toda la información relevante de su perfil profesional: datos personales, formación académica, experiencia laboral y currículum (CV).

## Reglas de desarrollo — TDD (Red → Green → Refactor)

> **Estas reglas son de obligado cumplimiento en todos los prompts y desarrollos sobre este proyecto.**

El desarrollo sigue **Test-Driven Development** mediante el ciclo **Red → Green → Refactor**:

1. 🔴 **Red** — escribe el **test más simple que falle** primero.
2. 🟢 **Green** — implementa **solo el código mínimo** necesario para que el test pase (se permite hardcodear el valor — técnica *Fake It*).
3. ♻️ **Refactor** — mejora el código sin cambiar su comportamiento, manteniendo los tests en verde.

Reglas concretas:

- **Sigue siempre** el ciclo TDD: Red → Green → Refactor.
- Escribe **el test más simple que falle** primero.
- Implementa **solo el código mínimo** para pasar el test (puedes hardcodear — *Fake It*).
- **Nunca modifiques tests existentes** sin aprobación explícita.
- **Un test a la vez**, con **commits frecuentes**.

### Técnica "Fake It" (con Triangulación)

Para desarrollar bajo TDD se utiliza la técnica **Fake It** siguiendo estos pasos:

1. **Escribir el test** — el desarrollador define el comportamiento esperado. Se puede pedir ayuda a la IA para redactarlo, pero **la revisión es del desarrollador**.
2. **Implementación mínima (el "Fake It")** — se pide a la IA la implementación mínima. La IA generará código con **valores hardcodeados**, exactamente el patrón buscado.
3. **Segundo test para forzar la generalización (Triangulation)** — al añadir un segundo test, la IA ya **no puede hardcodear** y se ve forzada a **derivar una estructura real**.
4. **Refactorizar hacia producción** manteniendo **todos los tests en verde**.

## Stack tecnológico

- **Lenguaje:** TypeScript
- **Framework web:** Express
- **ORM / Base de datos:** Prisma sobre PostgreSQL
- **Gestión de ficheros:** Multer (subida de CVs)
- **Testing:** Jest + ts-jest
- **CORS** habilitado para el frontend (`http://localhost:3000`)
- El servidor escucha en `http://localhost:3010`

## Arquitectura (capas)

El código sigue una separación por responsabilidades en `backend/src`:

| Capa | Carpeta | Responsabilidad |
|------|---------|-----------------|
| **Presentación** | `presentation/controllers` | Controladores HTTP: reciben la petición y devuelven la respuesta |
| **Rutas** | `routes` | Define los endpoints y los conecta con los controladores |
| **Aplicación** | `application/services`, `application/validator.ts` | Lógica de negocio y validación de datos |
| **Dominio** | `domain/models` | Modelos del negocio (Candidate, Education, WorkExperience, Resume) y su persistencia |

## Funcionalidades principales

### 1. Alta de candidatos
- **Endpoint:** `POST /candidates`
- Permite registrar un nuevo candidato con sus datos personales (nombre, apellidos, email, teléfono, dirección).
- De forma opcional, en la misma operación se pueden adjuntar:
  - **Formación académica** (múltiples registros): institución, título, fechas de inicio y fin.
  - **Experiencia laboral** (múltiples registros): empresa, puesto, descripción, fechas.
  - **CV** asociado: ruta del fichero y tipo.
- Toda la información se guarda de forma transaccional asociada al candidato creado.

### 2. Validación de datos
La capa de validación (`validator.ts`) garantiza la calidad de los datos antes de persistirlos:
- **Nombre/apellidos:** entre 2 y 100 caracteres, solo letras (incluye acentos y ñ).
- **Email:** formato válido y **único** en la base de datos.
- **Teléfono:** formato español (empieza por 6, 7 o 9 y 9 dígitos), opcional.
- **Dirección:** máximo 100 caracteres, opcional.
- **Formación y experiencia:** validación de campos obligatorios, longitudes y formato de fechas (`YYYY-MM-DD`).
- **CV:** debe incluir `filePath` y `fileType` válidos.

### 3. Subida de ficheros (CV)
- **Endpoint:** `POST /upload`
- Permite subir el currículum del candidato.
- **Formatos admitidos:** PDF y DOCX.
- **Tamaño máximo:** 10 MB.
- Devuelve la ruta y el tipo del fichero almacenado, datos que luego se asocian al candidato.

### 4. Gestión de errores
- Errores de validación → respuesta `400` con mensaje descriptivo.
- Email duplicado → mensaje específico de email ya existente.
- Errores de conexión con la base de datos → mensaje claro indicando que la BD no está disponible.
- Errores inesperados → respuesta `500`.

## Modelo de datos

El dominio se compone de cuatro entidades relacionadas:

- **Candidate** (candidato) — entidad central.
  - tiene N **Education** (formación académica)
  - tiene N **WorkExperience** (experiencia laboral)
  - tiene N **Resume** (currículums)

El email del candidato es único, evitando duplicados en el sistema.

## Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Health check (`Hola LTI!`) |
| `POST` | `/candidates` | Crear un nuevo candidato con su información asociada |
| `POST` | `/upload` | Subir un fichero de CV (PDF/DOCX) |

## Testing

Los tests unitarios se ejecutan con Jest + ts-jest. Desde la carpeta `backend`:

```powershell
pnpm test
```

La configuración está en `backend/jest.config.js` y los tests viven en `backend/src` (`*.test.ts` / `*.spec.ts`).
