import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../src/App'
import { crearStore } from '../src/store'
import { cambiarBusqueda, cambiarGenero, limpiarFiltros } from '../src/store/filtrosSlice'
import { cargarBiblioteca } from '../src/store/bibliotecaSlice'
import { obtenerLibros, obtenerPrestamos, obtenerUsuarios } from '../src/api/biblioteca'
import { libros, prestamos, usuarios } from '../src/data/biblioteca'
import { cantidadDisponible, filtrarLibros, mostrarFecha, prestamosDeLibro, prestamosDeUsuario, resumen } from '../src/utils/biblioteca'

const respuesta = (data, status = 200) => ({ ok: status < 400, status, json: async () => data })

function mockServicios(url, options = {}) {
  if (String(url).includes('/api/libros')) return Promise.resolve(respuesta(libros))
  if (String(url).includes('/api/usuarios')) return Promise.resolve(respuesta(usuarios))
  if (String(url).includes('/graphql')) {
    if (options.method !== 'POST') throw new Error('GraphQL requiere POST')
    return Promise.resolve(respuesta({ data: { prestamosActivos: prestamos } }))
  }
  return Promise.reject(new Error('Ruta no configurada'))
}

beforeEach(() => {
  window.location.hash = '#/'
  window.__BIB_BASE_URL__ = '/'
  global.fetch = jest.fn(mockServicios)
})

afterEach(() => { jest.restoreAllMocks() })

function abrir(ruta = '/') {
  window.location.hash = `#${ruta}`
  return render(<App store={crearStore()} />)
}

async function esperarDatos() {
  await screen.findByText('Títulos en catálogo')
}

describe('Servicios REST y GraphQL', () => {
  test('REST obtiene los libros por su ruta', async () => {
    const datos = await obtenerLibros()
    expect(datos).toHaveLength(17)
    expect(fetch).toHaveBeenCalledWith('/api/libros')
  })

  test('REST obtiene usuarios y usa el prefijo de despliegue', async () => {
    window.__BIB_BASE_URL__ = '/mi-biblioteca/'
    expect(await obtenerUsuarios()).toHaveLength(9)
    expect(fetch).toHaveBeenCalledWith('/mi-biblioteca/api/usuarios')
  })

  test('REST informa errores HTTP en libros', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({ mensaje: 'Error' }, 503))
    await expect(obtenerLibros()).rejects.toThrow('conectar')
  })

  test('REST valida el formato de la lista de libros', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({ libros: [] }))
    await expect(obtenerLibros()).rejects.toThrow('catálogo')
  })

  test('REST valida el formato de usuarios', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({ usuario: {} }))
    await expect(obtenerUsuarios()).rejects.toThrow('usuarios')
  })

  test('GraphQL consulta préstamos activos mediante POST', async () => {
    const datos = await obtenerPrestamos()
    expect(datos).toHaveLength(13)
    const [ruta, opciones] = fetch.mock.calls[0]
    expect(ruta).toBe('/graphql')
    expect(opciones.headers['Content-Type']).toBe('application/json')
    expect(JSON.parse(opciones.body).query).toContain('query PrestamosActivos')
  })

  test('GraphQL informa errores de comunicación', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({}, 500))
    await expect(obtenerPrestamos()).rejects.toThrow('conectar')
  })

  test('GraphQL detecta errores enviados por la API', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({ errors: [{ message: 'Sin préstamos' }] }))
    await expect(obtenerPrestamos()).rejects.toThrow('Sin préstamos')
  })

  test('GraphQL detecta una respuesta incompleta', async () => {
    global.fetch = jest.fn().mockResolvedValue(respuesta({ data: {} }))
    await expect(obtenerPrestamos()).rejects.toThrow('préstamos')
  })
})

describe('Cálculos y estado', () => {
  test('calcula libros, copias prestadas y disponibles', () => {
    const datos = resumen(libros, usuarios, prestamos)
    expect(datos.titulos).toBe(17)
    expect(datos.socios).toBe(9)
    expect(datos.prestados).toBe(13)
    expect(datos.disponibles).toBe(libros.reduce((acum, item) => acum + item.copias, 0) - 13)
  })

  test('calcula copias y usuarios relacionados con cada libro', () => {
    expect(prestamosDeLibro(prestamos, 'l1')).toHaveLength(2)
    expect(cantidadDisponible(libros[0], prestamos)).toBe(3)
    expect(prestamosDeUsuario(prestamos, 'u1')).toHaveLength(2)
    expect(cantidadDisponible({ id: 'l1', copias: 0 }, prestamos)).toBe(0)
  })

  test('filtra por género, ISBN y limita resultados a 10', () => {
    expect(filtrarLibros(libros, 'Todos', '')).toHaveLength(10)
    expect(filtrarLibros(libros, 'Fantasía', '')).toHaveLength(4)
    expect(filtrarLibros(libros, 'Todos', '9789561110014')[0].titulo).toBe('El bosque de papel')
    expect(filtrarLibros(libros, 'Historia', 'sin coincidencia')).toHaveLength(0)
  })

  test('muestra fechas para los préstamos', () => {
    expect(mostrarFecha('2026-12-03')).toBe('03/12/2026')
    expect(mostrarFecha('')).toBe('—')
    expect(mostrarFecha('2026')).toBe('2026')
  })

  test('Redux conserva los filtros y los puede limpiar', () => {
    const store = crearStore()
    store.dispatch(cambiarGenero('Ciencia'))
    store.dispatch(cambiarBusqueda('universo'))
    expect(store.getState().filtros).toEqual({ genero: 'Ciencia', busqueda: 'universo' })
    store.dispatch(limpiarFiltros())
    expect(store.getState().filtros).toEqual({ genero: 'Todos', busqueda: '' })
  })

  test('Redux carga datos de REST y GraphQL', async () => {
    const store = crearStore()
    await store.dispatch(cargarBiblioteca())
    expect(store.getState().biblioteca.estado).toBe('listo')
    expect(store.getState().biblioteca.libros).toHaveLength(17)
  })

  test('Redux presenta un error cuando fallan los servicios', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('Sin conexión'))
    const store = crearStore()
    await store.dispatch(cargarBiblioteca())
    expect(store.getState().biblioteca.estado).toBe('error')
    expect(store.getState().biblioteca.error).toBe('Sin conexión')
  })
})

describe('Pantallas de la biblioteca', () => {
  test('inicio muestra el resumen y los libros destacados', async () => {
    abrir()
    await esperarDatos()
    expect(screen.getByRole('heading', { name: /Cada libro tiene una historia/ })).toBeInTheDocument()
    expect(screen.getByText('Préstamos activos')).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Libros destacados' })).getAllByTestId('tarjeta-libro')).toHaveLength(4)
  })

  test('navega desde inicio a catálogo', async () => {
    const user = userEvent.setup()
    abrir()
    await esperarDatos()
    await user.click(screen.getByRole('link', { name: /Explorar catálogo/ }))
    expect(await screen.findByRole('heading', { name: 'Catálogo de libros' })).toBeInTheDocument()
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(10)
  })

  test('catálogo filtra por género y vuelve a todos', async () => {
    const user = userEvent.setup()
    abrir('/catalogo')
    await screen.findByRole('heading', { name: 'Catálogo de libros' })
    await user.selectOptions(screen.getByLabelText('Género literario'), 'Fantasía')
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(4)
    expect(
  screen.getByRole('heading', { name: 'El bosque de papel' })
).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }))
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(10)
  })

  test('catálogo busca por título y ofrece limpiar una búsqueda sin resultados', async () => {
    const user = userEvent.setup()
    abrir('/catalogo')
    await screen.findByRole('heading', { name: 'Catálogo de libros' })
    await user.type(screen.getByLabelText('Buscar libros'), 'no existe esta obra')
    expect(screen.getByText('No encontramos libros')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Mostrar todos' }))
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(10)
  })

  test('catálogo busca por nombre de autor', async () => {
    abrir('/catalogo')
    await screen.findByRole('heading', { name: 'Catálogo de libros' })
    fireEvent.change(screen.getByLabelText('Buscar libros'), { target: { value: 'montes' } })
    expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(1)
  })

  test('detalle muestra libro, copias y personas que lo tienen prestado', async () => {
    abrir('/libros/l1')
    expect(await screen.findByRole('heading', { name: 'La casa de las mareas' })).toBeInTheDocument()
    expect(screen.getByText('3 copias disponibles')).toBeInTheDocument()
    expect(screen.getByText('2 copias prestadas')).toBeInTheDocument()
    expect(screen.getByText('Daniela Muñoz')).toBeInTheDocument()
    expect(screen.getByText('Felipe Herrera')).toBeInTheDocument()
    expect(screen.getByText('24/12/2026')).toBeInTheDocument()
  })

  test('detalle muestra ausencia de préstamos cuando el libro está disponible', async () => {
    abrir('/libros/l4')
    expect(await screen.findByRole('heading', { name: 'Cartas desde el sur' })).toBeInTheDocument()
    expect(screen.getByText('No hay préstamos activos de este título.')).toBeInTheDocument()
  })

  test('detalle de un libro inexistente permite regresar', async () => {
    abrir('/libros/no-existe')
    expect(await screen.findByText('Libro no encontrado')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toHaveAttribute('href', '#/catalogo')
  })

  test('usuarios muestra préstamos y fechas, incluidos los usuarios sin préstamos', async () => {
    abrir('/usuarios')
    expect(await screen.findByRole('heading', { name: 'Usuarios y préstamos' })).toBeInTheDocument()
    expect(screen.getAllByTestId('tarjeta-usuario')).toHaveLength(9)
    expect(screen.getAllByText('El bosque de papel')).toHaveLength(2)
    expect(screen.getByText('Este usuario no tiene libros prestados actualmente.')).toBeInTheDocument()
  })

  test('usuarios busca por correo y muestra estado vacío', async () => {
    const user = userEvent.setup()
    abrir('/usuarios')
    await screen.findByRole('heading', { name: 'Usuarios y préstamos' })
    await user.type(screen.getByLabelText('Buscar usuario'), 'daniela.munoz')
    expect(screen.getAllByTestId('tarjeta-usuario')).toHaveLength(1)
    await user.clear(screen.getByLabelText('Buscar usuario'))
    await user.type(screen.getByLabelText('Buscar usuario'), 'nadie existe')
    expect(screen.getByText('No encontramos usuarios con ese nombre.')).toBeInTheDocument()
  })

  test('una ruta inexistente muestra una página de ayuda', () => {
    abrir('/algo-que-no-existe')
    expect(screen.getByText('Esta página no existe')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '#/')
  })

  test('si falla la conexión se puede intentar nuevamente', async () => {
    global.fetch = jest.fn().mockRejectedValueOnce(new Error('Sin conexión')).mockImplementation(mockServicios)
    const user = userEvent.setup()
    abrir()
    expect(await screen.findByText('No pudimos cargar los datos de la biblioteca.')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Intentar otra vez' }))
    await waitFor(() => expect(screen.getByText('Títulos en catálogo')).toBeInTheDocument())
  })
})
