import { useDispatch, useSelector } from 'react-redux'
import EstadoDatos from '../components/EstadoDatos'
import TarjetaLibro from '../components/TarjetaLibro'
import { cambiarBusqueda, cambiarGenero, limpiarFiltros } from '../store/filtrosSlice'
import { filtrarLibros, generos } from '../utils/biblioteca'

function CatalogoDatos() {
  const dispatch = useDispatch()
  const { libros, prestamos } = useSelector(state => state.biblioteca)
  const { genero, busqueda } = useSelector(state => state.filtros)
  const visibles = filtrarLibros(libros, genero, busqueda)
  return (
    <>
      <div className="cabecera-pagina"><p className="sobretitulo">COLECCIÓN DE LA BIBLIOTECA</p><h1 className="titulo-pagina">Catálogo de libros</h1><p className="intro-pagina">Busca por título, autor o ISBN. También puedes revisar nuestros libros por género.</p></div>
      <section aria-label="Filtros del catálogo" className="panel-filtros">
        <div className="flex-1">
          <label className="mb-2 block text-sm font-semibold" htmlFor="buscar-libro">Buscar libros</label>
          <input id="buscar-libro" className="campo-texto" placeholder="Ej. La casa de las mareas" value={busqueda} onChange={event => dispatch(cambiarBusqueda(event.target.value))} />
        </div>
        <div className="w-full sm:w-64">
          <label className="mb-2 block text-sm font-semibold" htmlFor="genero">Género literario</label>
          <select id="genero" className="campo-texto" value={genero} onChange={event => dispatch(cambiarGenero(event.target.value))}>
            {generos.map(opcion => <option key={opcion} value={opcion}>{opcion === 'Todos' ? 'Todos los géneros' : opcion}</option>)}
          </select>
        </div>
      </section>
      <div className="mb-5 mt-7 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#756e65]" role="status">Mostrando <strong>{visibles.length}</strong> libros {genero !== 'Todos' ? `en ${genero}` : ''} (máximo 10)</p>
        {(genero !== 'Todos' || busqueda) && <button className="enlace-texto" onClick={() => dispatch(limpiarFiltros())}>Limpiar filtros</button>}
      </div>
      {visibles.length === 0 ? (
        <div className="estado-panel"><h2 className="font-serif text-2xl">No encontramos libros</h2><p className="my-3 text-sm">Prueba con otro nombre o cambia el género.</p><button className="boton-primario" onClick={() => dispatch(limpiarFiltros())}>Mostrar todos</button></div>
      ) : (
        <section aria-label="Resultados del catálogo" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibles.map(libro => <TarjetaLibro key={libro.id} libro={libro} prestamos={prestamos} />)}
        </section>
      )}
    </>
  )
}

export default function Catalogo() { return <EstadoDatos><CatalogoDatos /></EstadoDatos> }
