# Prompts — IGR

Registro de los prompts utilizados durante el desarrollo del proyecto.

## Prompt 1:

Agent: Claude Code - Sonnet 4.6

### Request:

Quiero preparar este proyecto para poder ejecutar tests unitarios desde consola usando el comando pnpm test. Recuerda que el código está escrito en Typescript. La mejor opción es utilizar ts-jest.

Basándote en estas dos guias:

- https://jestjs.io/docs/getting-started
- https://medium.com/@angelygranados/c%C3%B3mo-empezar-a-hacer-unit-testing-con-jest-gu%C3%ADa-b%C3%A1sica-ca6d9654672

¿Me informas de los pasos a realizar? Si me falta algún fichero para que funcione el sistema de tests crealo. Creame un README.md con todo lo necesario para instalar dependencias y ejecutar los tests unitarios.

### Response:

Se ha generado un fichero **REAME.md** con los requisitos previos y los pasos para arrancar los tests unitarios. También se ha añadido el fichero **jest.config.js** para las configuraciones de jest.

</br>

## Prompt 2:

Agent: Claude Code - Sonnet 4.6

### Request:

Como experto Product Owner analiza el codigo de la carpeta backend y añade un fichero CLAUDE.md en la raíz del proyecto con la descripción de las funcionalidades principales de dicho backend y el stack tecnológico.

### Response:

Se ha generado un fichero **CLAUDE.md** con las funcionalidades principales para el proyecto, el stack tecnológico y la arquitectura.

</br>

## Prompt 3:

Agent: Claude Code - Sonnet 4.6

### Request:

Quiero seguir TDD en el desarrollo. Añade en CLAUDE.md las reglas del ciclo Red-Green-Refactor. Estas son las reglas concretas que debes guardar en CLAUDE.md para los siguientes prompts:

- Sigue siempre el ciclo TDD: Red → Green → Refactor
- Escribe el test más simple que falle primero
- Implementa solo el código mínimo para pasar el test (puedes hardcodear — Fake It)
- Nunca modifiques tests existentes sin aprobación explícita
- Un test a la vez, commits frecuentes

### Response:

Se ha añadido en CLAUDE.md el apartado: Reglas de desarrollo — TDD (Red → Green → Refactor)

</br>

## Prompt 4:

Agent: Claude Code - Sonnet 4.6

### Request:

Añade en CLAUDE.md que se quiere utilizar la técnica Fake It, cuyos pasos son los siguientes:

1. Tú escribes el test (defines el comportamiento esperado). Puedes pedir ayuda a la IA para redactarlo, pero la revisión es tuya.

2. Pides a la IA la implementación mínima (el "Fake It"). La IA generará código con valores hardcodeados — exactamente el patrón que buscas.

3. Añades un segundo test para forzar la generalización (Triangulation). La IA ya no puede hardcodear; se ve forzada a derivar una estructura real.

4. Refactorizas hacia producción manteniendo todos los tests verdes.

### Response:

Se ha añadido en CLAUDE.md el apartado: Técnica "Fake It" (con Triangulación)

</br>

## Prompt 5:

Agent: Claude Code - Sonnet 4.6

### Request:

Como experto Analista de Software y Product Owner generame las historias de usuario de 'Alta de candidatos'.

### Response:

Se ha añadido el fichero "docs/user-stories-candidate-registration.md" con las historias de usuario de Alta de Candidatos.

</br>

## Prompt 6:

Agent: Claude Code - Sonnet 4.6

### Request:

Como experto en testing con Node.js usando Jest. Dada la siguiente historia de usuario: 'US-01 — Register candidate's basic data', escribe tests unitarios que garanticen que los criterios de aceptación se cumplen. Utiliza buenas prácticas de testing: describe/it con nombres descriptivos, mocks solo cuando sean estrictamente necesarios. Añade todos los casos límite que consideres. Añade comentarios para aclarar a qué criterio de aceptación se refiere cada test. Contexto del proyecto: CLAUDE.md

Los tests unitarios se deben añadir a este fichero: backend\src\tests\tests-IGR.test.ts

### Response:

Se han creado los tests unitarios para la historia de usuario 'US-01 — Register candidate's basic data' y se han lanzado con el comando:

- cd backend
- pnpm test

US-01 — Register candidate basic data (validateCandidateData) Happy path  
 √ acepta un candidato con first name, last name y email válidos (2 ms)  
 √ acepta un candidato con todos los campos opcionales válidos (phone y address) (1 ms)  
 First name  
 √ rechaza un candidato sin first name (12 ms)  
 √ rechaza un first name vacío (1 ms)  
 √ rechaza un first name demasiado corto (menos de 2 caracteres) (1 ms)  
 √ rechaza un first name demasiado largo (más de 100 caracteres) (1 ms)  
 √ rechaza un first name con números o símbolos (1 ms)  
 √ acepta un first name con acentos y ñ  
 √ acepta un first name en el límite inferior de longitud (2 caracteres)  
 √ acepta un first name en el límite superior de longitud (100 caracteres) (1 ms)  
 Last name  
 √ rechaza un candidato sin last name  
 √ rechaza un last name demasiado corto (menos de 2 caracteres) (1 ms)  
 √ rechaza un last name con caracteres no permitidos (1 ms) √ acepta un last name con acentos y ñ (1 ms)  
 Email  
 √ rechaza un candidato sin email (2 ms)  
 √ rechaza un email vacío (1 ms)  
 √ rechaza un email con formato inválido: "plainaddress" (1 ms)  
 √ rechaza un email con formato inválido: "missing-at.example.com" (1 ms)  
 √ rechaza un email con formato inválido: "missing-domain@" (1 ms)  
 √ rechaza un email con formato inválido: "@missing-local.com" (1 ms)  
 √ rechaza un email con formato inválido: "spaces in@email.com"  
 √ rechaza un email con formato inválido: "no-tld@example" (1 ms)  
 √ acepta un email con formato válido: "ana.garcia@example.com"  
 √ acepta un email con formato válido: "a@b.co"  
 √ acepta un email con formato válido: "first.last+tag@sub.domain.org"  
 Phone (optional)  
 √ acepta un candidato sin phone (1 ms)  
 √ acepta un phone con formato español válido: "612345678"  
 √ acepta un phone con formato español válido: "712345678"  
 √ acepta un phone con formato español válido: "912345678"  
 √ rechaza un phone con formato inválido: "512345678" (1 ms)  
 √ rechaza un phone con formato inválido: "61234567" (1 ms)  
 √ rechaza un phone con formato inválido: "6123456789" (1 ms)  
 √ rechaza un phone con formato inválido: "+34612345678" (1 ms)  
 √ rechaza un phone con formato inválido: "61234567a"  
 Address (optional)  
 √ acepta un candidato sin address (1 ms)  
 √ acepta una address en el límite de longitud (100 caracteres) √ rechaza una address demasiado larga (más de 100 caracteres) (1 ms) Error reporting √ lanza un Error (no un valor cualquiera) cuando un dato es inválido √ valida el first name antes que el email (orden de validación determinista) (1 ms)

Test Suites: 1 passed, 1 total Tests: 39 passed, 39 total Snapshots: 0 total Time: 2.397 s, estimated 4 s

</br>
