describe('Lecturas para Todos - recorridos de la biblioteca', () => {
  beforeEach(() => { cy.visit('/') })

  it('01 - abre inicio y muestra los datos de la biblioteca', () => {
    cy.contains('Cada libro tiene una historia.').should('be.visible')
    cy.contains('Títulos en catálogo').should('be.visible')
    cy.contains('Préstamos activos').should('be.visible')
  })

  it('02 - navega al catálogo REST y muestra un máximo de diez títulos', () => {
    cy.contains('Explorar catálogo').click()
    cy.contains('h1', 'Catálogo de libros').should('be.visible')
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 10)
  })

  it('03 - filtra por género y verifica las cantidades de copias', () => {
    cy.contains('nav a', 'Libros').click()
    cy.get('#genero').select('Fantasía')
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 4)
    cy.contains('El bosque de papel').should('be.visible')
    cy.get('[data-testid="tarjeta-libro"]').first().contains('disponibles').should('be.visible')
    cy.contains('Limpiar filtros').click()
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 10)
  })

  it('04 - busca un libro y revisa sus préstamos provenientes de GraphQL', () => {
    cy.contains('nav a', 'Libros').click()
    cy.get('#buscar-libro').type('casa de las mareas')
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 1)
    cy.contains('Ver información').click()
    cy.contains('h1', 'La casa de las mareas').should('be.visible')
    cy.contains('3 copias disponibles').should('be.visible')
    cy.contains('Daniela Muñoz').should('be.visible')
    cy.contains('24/12/2026').should('be.visible')
  })

  it('05 - muestra un libro sin préstamos activos', () => {
    cy.visit('/#/libros/l4')
    cy.contains('h1', 'Cartas desde el sur').should('be.visible')
    cy.contains('No hay préstamos activos').should('be.visible')
    cy.contains('Volver al catálogo').click()
    cy.contains('h1', 'Catálogo de libros').should('be.visible')
  })

  it('06 - consulta los usuarios y filtra por nombre', () => {
    cy.contains('nav a', 'Usuarios y préstamos').click()
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 9)
    cy.get('#buscar-usuario').type('Daniela')
    cy.get('[data-testid="tarjeta-usuario"]').should('have.length', 1)
    cy.contains('El bosque de papel').should('be.visible')
  })

  it('07 - muestra mensajes claros cuando no hay coincidencias', () => {
    cy.contains('nav a', 'Libros').click()
    cy.get('#buscar-libro').type('nada que encontrar')
    cy.contains('No encontramos libros').should('be.visible')
    cy.contains('Mostrar todos').click()
    cy.get('[data-testid="tarjeta-libro"]').should('have.length', 10)
    cy.contains('nav a', 'Usuarios y préstamos').click()
    cy.get('#buscar-usuario').type('nombre inexistente')
    cy.contains('No encontramos usuarios con ese nombre.').should('be.visible')
  })

  it('08 - maneja una dirección que no existe', () => {
    cy.visit('/#/ruta-desconocida')
    cy.contains('Esta página no existe').should('be.visible')
    cy.contains('Ir al inicio').click()
    cy.contains('Títulos en catálogo').should('be.visible')
  })
})
