import { Link, useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'
import EstadoDatos from '../components/EstadoDatos'
import Portada from '../components/Portada'
import { cantidadDisponible, mostrarFecha, prestamosDeLibro } from '../utils/biblioteca'

function DetalleDatos() {
  const { id } = useParams()
  const { libros, usuarios, prestamos } = useSelector(state => state.biblioteca)
  const libro = libros.find(item => item.id === id)
  if (!libro) {
    return <div className="estado-panel"><h1 className="titulo-seccion">Libro no encontrado</h1><p className="mb-5 mt-3">Este libro no aparece en nuestro catálogo.</p><Link to="/catalogo" className="boton-primario">Volver al catálogo</Link></div>
  }
  const prestamosLibro = prestamosDeLibro(prestamos, libro.id)
  const disponibles = cantidadDisponible(libro, prestamos)
  return (
    <>
      <Link className="enlace-texto" to="/catalogo">← Volver al catálogo</Link>
      <div className="mt-7 grid gap-8 lg:grid-cols-[300px_1fr]">
        <div className="max-w-[300px]"><Portada libro={libro} grande /></div>
        <div>
          <span className="etiqueta">{libro.genero}</span>
          <h1 className="mt-4 font-serif text-4xl leading-tight sm:text-5xl">{libro.titulo}</h1>
          <p className="mt-3 text-lg text-[#76685d]">{libro.autor}</p>
          <div className="mt-6 flex flex-wrap gap-2"><span className="pill-verde">{disponibles} copias disponibles</span><span className="pill-gris">{prestamosLibro.length} copias prestadas</span></div>
          <p className="mt-7 max-w-2xl leading-8 text-[#5c5b57]">{libro.sinopsis}</p>
          <dl className="mt-7 grid gap-4 border-t border-[#ded7cc] pt-5 text-sm sm:grid-cols-3">
            <div><dt className="text-[#938679]">ISBN</dt><dd className="mt-1 font-semibold">{libro.isbn}</dd></div>
            <div><dt className="text-[#938679]">Año</dt><dd className="mt-1 font-semibold">{libro.anio}</dd></div>
            <div><dt className="text-[#938679]">Total de copias</dt><dd className="mt-1 font-semibold">{libro.copias}</dd></div>
          </dl>
        </div>
      </div>
      <section className="mt-12" aria-label="Préstamos actuales del libro">
        <div className="mb-5"><p className="sobretitulo">REGISTRO DE PRÉSTAMOS</p><h2 className="titulo-seccion">Usuarios con este libro</h2></div>
        {prestamosLibro.length === 0 ? <div className="panel-blanco p-6 text-sm">No hay préstamos activos de este título.</div> : (
          <div className="panel-blanco overflow-x-auto">
            <table className="tabla-datos"><thead><tr><th>Usuario</th><th>Fecha de préstamo</th><th>Devolución programada</th></tr></thead>
              <tbody>{prestamosLibro.map(prestamo => {
                const usuario = usuarios.find(item => item.id === prestamo.usuarioId)
                return <tr key={prestamo.id}><td className="font-semibold">{usuario?.nombre || 'Usuario no encontrado'}</td><td>{mostrarFecha(prestamo.fechaPrestamo)}</td><td>{mostrarFecha(prestamo.fechaDevolucion)}</td></tr>
              })}</tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}

export default function DetalleLibro() { return <EstadoDatos><DetalleDatos /></EstadoDatos> }
