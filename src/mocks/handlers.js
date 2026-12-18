import { graphql, http, HttpResponse, delay } from 'msw'
import { libros, usuarios, prestamos } from '../data/biblioteca'

// REST entrega el catálogo y los socios.
export const handlers = [
  http.get('*/api/libros', async () => {
    await delay(110)
    return HttpResponse.json(libros)
  }),
  http.get('*/api/usuarios', async () => {
    await delay(100)
    return HttpResponse.json(usuarios)
  }),
  // GraphQL entrega el historial de préstamos que sigue vigente.
  graphql.query('PrestamosActivos', async () => {
    await delay(120)
    return HttpResponse.json({ data: { prestamosActivos: prestamos } })
  }),
]
