import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import EstadoDatos from '../components/EstadoDatos'
import { mostrarFecha, prestamosDeUsuario } from '../utils/biblioteca'

function UsuariosDatos() {
  const { libros, usuarios, prestamos } = useSelector(state => state.biblioteca)
  const [texto, setTexto] = useState('')
  const visibles = usuarios.filter(item => `${item.nombre} ${item.correo}`.toLocaleLowerCase('es').includes(texto.toLocaleLowerCase('es').trim()))
  return (
    <>
      <div className="cabecera-pagina"><p className="sobretitulo">MOVIMIENTO DE LA BIBLIOTECA</p><h1 className="titulo-pagina">Usuarios y préstamos</h1><p className="intro-pagina">Aquí se muestran los usuarios registrados y los libros que tienen prestados actualmente.</p></div>
      <section className="panel-filtros mb-8" aria-label="Buscar usuarios">
        <div className="w-full sm:max-w-md"><label htmlFor="buscar-usuario" className="mb-2 block text-sm font-semibold">Buscar usuario</label><input id="buscar-usuario" className="campo-texto" placeholder="Nombre o correo" value={texto} onChange={event => setTexto(event.target.value)} /></div>
        <div className="self-end text-sm text-[#736e66]">{visibles.length} usuarios encontrados</div>
      </section>
      {visibles.length === 0 ? <div className="estado-panel">No encontramos usuarios con ese nombre.</div> : (
        <section className="space-y-4" aria-label="Lista de usuarios">
          {visibles.map(usuario => {
            const librosUsuario = prestamosDeUsuario(prestamos, usuario.id)
            return (
              <article key={usuario.id} data-testid="tarjeta-usuario" className="panel-blanco overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eee8df] p-5 sm:p-6">
                  <div className="flex items-center gap-4"><div className="avatar-usuario" aria-hidden="true">{usuario.nombre.split(' ').map(parte => parte[0]).slice(0, 2).join('')}</div><div><h2 className="font-serif text-xl">{usuario.nombre}</h2><p className="text-sm text-[#767067]">{usuario.correo}</p><p className="mt-1 text-xs text-[#998b7e]">Socio desde {usuario.socioDesde}</p></div></div>
                  <span className="pill-gris">{librosUsuario.length} {librosUsuario.length === 1 ? 'préstamo activo' : 'préstamos activos'}</span>
                </div>
                <div className="p-5 sm:p-6">
                  {librosUsuario.length === 0 ? <p className="text-sm text-[#746c62]">Este usuario no tiene libros prestados actualmente.</p> : (
                    <ul className="space-y-3">{librosUsuario.map(prestamo => {
                      const libro = libros.find(item => item.id === prestamo.libroId)
                      return (
                        <li key={prestamo.id} className="flex flex-wrap justify-between gap-3 border-b border-dashed border-[#e8e1d7] pb-3 last:border-0 last:pb-0">
                          <div><Link className="font-semibold text-tinta underline-offset-4 hover:underline" to={`/libros/${prestamo.libroId}`}>{libro?.titulo || 'Libro no encontrado'}</Link><p className="mt-1 text-xs text-[#7d766d]">{libro?.autor} · ISBN {libro?.isbn}</p></div>
                          <div className="text-sm text-[#635e58] sm:text-right"><p>Prestado: {mostrarFecha(prestamo.fechaPrestamo)}</p><p>Devolución: {mostrarFecha(prestamo.fechaDevolucion)}</p></div>
                        </li>
                      )
                    })}</ul>
                  )}
                </div>
              </article>
            )
          })}
        </section>
      )}
    </>
  )
}

export default function Usuarios() { return <EstadoDatos><UsuariosDatos /></EstadoDatos> }
