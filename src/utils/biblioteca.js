export const generos = ['Todos', 'Novela', 'Ciencia', 'Historia', 'Fantasía']

export function prestamosDeLibro(prestamos, id) {
  return prestamos.filter(item => item.libroId === id)
}

export function prestamosDeUsuario(prestamos, id) {
  return prestamos.filter(item => item.usuarioId === id)
}

export function cantidadDisponible(libro, prestamos) {
  return Math.max(0, libro.copias - prestamosDeLibro(prestamos, libro.id).length)
}

export function resumen(libros, usuarios, prestamos) {
  const copias = libros.reduce((total, item) => total + item.copias, 0)
  return { titulos: libros.length, socios: usuarios.length, prestados: prestamos.length, disponibles: Math.max(0, copias - prestamos.length) }
}

export function filtrarLibros(libros, genero, texto) {
  const buscar = texto.toLocaleLowerCase('es').trim()
  return libros.filter(libro => (genero === 'Todos' || libro.genero === genero)
    && (`${libro.titulo} ${libro.autor} ${libro.isbn}`.toLocaleLowerCase('es').includes(buscar)))
    .slice(0, 10)
}

export function mostrarFecha(fecha) {
  if (!fecha) return '—'
  const partes = fecha.split('-')
  if (partes.length !== 3) return fecha
  return `${partes[2]}/${partes[1]}/${partes[0]}`
}
