import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import EstadoDatos from '../components/EstadoDatos'
import TarjetaLibro from '../components/TarjetaLibro'
import { resumen } from '../utils/biblioteca'

function InicioDatos() {
  const { libros, usuarios, prestamos } = useSelector(state => state.biblioteca)
  const datos = resumen(libros, usuarios, prestamos)
  return (
    <>
      <section className="hero-biblioteca">
        <div className="relative z-10 max-w-[600px]">
          <p className="mb-4 text-xs font-bold tracking-[.2em] text-[#d7b3a0]">UN ESPACIO PARA LEER Y COMPARTIR</p>
          <h1 className="font-serif text-4xl leading-tight sm:text-5xl">Cada libro tiene una historia. <em className="text-[#efd5c4]">Encuentra la tuya.</em></h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#e8e8e4] sm:text-base">Revisa nuestro catálogo, conoce los libros disponibles y consulta los préstamos de la biblioteca.</p>
          <Link className="boton-claro mt-7 inline-flex" to="/catalogo">Explorar catálogo <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="libros-decoracion" aria-hidden="true"><i /><i /><i /><i /><i /></div>
      </section>
      <section aria-label="Resumen de biblioteca" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Títulos en catálogo', datos.titulos, '01'],
          ['Copias disponibles', datos.disponibles, '02'],
          ['Préstamos activos', datos.prestados, '03'],
          ['Usuarios registrados', datos.socios, '04'],
        ].map(([nombre, numero, orden]) => (
          <div className="tarjeta-dato" key={nombre}>
            <span className="text-xs text-[#b08066]">{orden} / biblioteca</span>
            <p className="mt-3 font-serif text-4xl">{numero}</p>
            <p className="mt-1 text-sm text-[#706b64]">{nombre}</p>
          </div>
        ))}
      </section>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-3">
        <div><p className="sobretitulo">PARA EMPEZAR</p><h2 className="titulo-seccion">Algunos libros del catálogo</h2></div>
        <Link to="/catalogo" className="enlace-texto">Ver todos los libros →</Link>
      </div>
      <section aria-label="Libros destacados" className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {libros.slice(0, 4).map(libro => <TarjetaLibro key={libro.id} libro={libro} prestamos={prestamos} />)}
      </section>
      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl bg-[#e7ded0] p-6 sm:flex-row sm:items-center sm:p-8">
        <div><h2 className="font-serif text-2xl">¿Quién tiene cada libro?</h2><p className="mt-1 text-sm text-[#635e56]">Consulta los préstamos actuales y sus fechas programadas de devolución.</p></div>
        <Link className="boton-primario" to="/usuarios">Ver usuarios y préstamos</Link>
      </section>
    </>
  )
}

export default function Inicio() { return <EstadoDatos><InicioDatos /></EstadoDatos> }
