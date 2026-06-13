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
