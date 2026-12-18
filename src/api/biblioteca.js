// Las rutas usan el prefijo de Vite para funcionar también en un subdirectorio.
const prefijo = () => (typeof window !== 'undefined' && window.__BIB_BASE_URL__) || '/'

async function leerJSON(respuesta) {
  if (!respuesta.ok) throw new Error('No fue posible conectar con la biblioteca.')
  return respuesta.json()
}

export async function obtenerLibros() {
  const datos = await leerJSON(await fetch(`${prefijo()}api/libros`))
  if (!Array.isArray(datos)) throw new Error('El catálogo recibido no es válido.')
  return datos
}

export async function obtenerUsuarios() {
  const datos = await leerJSON(await fetch(`${prefijo()}api/usuarios`))
  if (!Array.isArray(datos)) throw new Error('La lista de usuarios no es válida.')
  return datos
}

export async function obtenerPrestamos() {
  const respuesta = await leerJSON(await fetch(`${prefijo()}graphql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: `query PrestamosActivos {
        prestamosActivos { id libroId usuarioId fechaPrestamo fechaDevolucion }
      }`,
    }),
  }))
  if (respuesta.errors?.length) throw new Error(respuesta.errors[0].message || 'Error en préstamos.')
  if (!Array.isArray(respuesta.data?.prestamosActivos)) throw new Error('Los préstamos recibidos no son válidos.')
  return respuesta.data.prestamosActivos
}
