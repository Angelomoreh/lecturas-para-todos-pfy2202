import { Link } from 'react-router-dom'
import { cantidadDisponible, prestamosDeLibro } from '../utils/biblioteca'
import Portada from './Portada'

export default function TarjetaLibro({ libro, prestamos }) {
  const prestados = prestamosDeLibro(prestamos, libro.id).length
  const disponibles = cantidadDisponible(libro, prestamos)
  return (
    <article className="tarjeta-libro" data-testid="tarjeta-libro">
      <Link className="block" to={`/libros/${libro.id}`} aria-label={`Ver detalle de ${libro.titulo}`}>
        <Portada libro={libro} />
      </Link>
      <div className="p-4 sm:p-5">
        <span className="etiqueta">{libro.genero}</span>
        <h3 className="mt-3 min-h-[3.2rem] font-serif text-xl leading-snug">{libro.titulo}</h3>
        <p className="mb-4 text-sm text-[#6d6b66]">{libro.autor}</p>
        <p className="text-xs text-[#8c8075]">ISBN: {libro.isbn}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <span className="pill-verde">{disponibles} disponibles</span>
          <span className="pill-gris">{prestados} prestados</span>
        </div>
        <Link className="enlace-texto mt-5 inline-block" to={`/libros/${libro.id}`}>Ver información →</Link>
      </div>
    </article>
  )
}
