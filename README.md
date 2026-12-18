# Lecturas para Todos

**Desarrollo Frontend II – EFT Semana 9**  
Angelo Silva

## Sobre el proyecto

Lecturas para Todos es una página para consultar el catálogo de una biblioteca y los préstamos que tiene registrados. La idea es reunir la información de los libros y de los usuarios en un mismo lugar, sin tener que buscar en diferentes listados.

La aplicación es de consulta. No tiene inicio de sesión y no permite agregar, modificar ni eliminar información.

## Qué se puede consultar

- Catálogo de libros con título, autor, género e ISBN.
- Búsqueda por título, autor o ISBN, y filtro por género.
- Máximo de diez libros por listado.
- Cantidad de copias prestadas y disponibles.
- Detalle de cada libro, con los usuarios que lo tienen prestado.
- Listado de usuarios con fechas de préstamo y devolución programada.

Los libros, usuarios y préstamos son datos de ejemplo creados para el proyecto.

## Tecnologías

La interfaz está desarrollada con React, JavaScript, HTML y Tailwind CSS. React Router organiza las páginas y Redux mantiene los datos y filtros. La información llega a través de servicios simulados: REST para libros y usuarios, y GraphQL para préstamos. Los servicios se simulan con MSW.

También se incluyen pruebas de componentes con Jest y React Testing Library, y recorridos de usuario con Cypress.

## Estructura

- `src/pages`: páginas del inicio, catálogo, detalle de libros y usuarios.
- `src/components`: elementos compartidos de la interfaz.
- `src/store`: datos y filtros que se mantienen en Redux.
- `src/api`: consultas REST y GraphQL.
- `src/mocks` y `src/data`: respuestas y registros de ejemplo.
- `tests`: pruebas de componentes y de la lógica del sistema.
- `cypress/e2e`: recorridos completos por la aplicación.
- `evidencias`: capturas de funcionamiento y pruebas.

## Ejecución y pruebas

| Proceso | Comando |
| --- | --- |
| Instalación de dependencias | `npm install` |
| Aplicación local | `npm run dev` |
| Pruebas unitarias y cobertura | `npm run test:coverage` |
| Pruebas de navegación y cobertura E2E | `npm run cy:run` |
| Informe de cobertura E2E | `npm run cy:report` |
| Revisión de código | `npm run lint` |
| Compilación | `npm run build` |

La cobertura unitaria se genera en `coverage` y los resultados E2E se recogen en `.nyc_output` y `coverage-e2e` al ejecutarse las pruebas correspondientes.
