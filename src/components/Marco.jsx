import { NavLink, Outlet } from 'react-router-dom'

const enlace = ({ isActive }) => `nav-link ${isActive ? 'nav-activo' : ''}`

export default function Marco() {
  return (
    <div className="min-h-screen bg-papel text-tinta">
      <div className="barra-superior">Biblioteca comunitaria · Catálogo en línea</div>
      <header className="border-b border-[#e8e1d6] bg-[#fcfaf6]">
        <div className="contenedor flex flex-wrap items-center justify-between gap-4 py-5">
          <NavLink to="/" className="flex items-center gap-3" aria-label="Lecturas para Todos, ir al inicio">
            <span className="logo-libro" aria-hidden="true">L</span>
            <span className="leading-tight">
              <strong className="block font-serif text-xl tracking-tight sm:text-2xl">Lecturas para Todos</strong>
              <small className="block text-xs tracking-[.12em] text-[#8b796a]">BIBLIOTECA</small>
            </span>
          </NavLink>
          <nav aria-label="Navegación principal" className="flex items-center gap-1 sm:gap-2">
            <NavLink to="/" end className={enlace}>Inicio</NavLink>
            <NavLink to="/catalogo" className={enlace}>Libros</NavLink>
            <NavLink to="/usuarios" className={enlace}>Usuarios y préstamos</NavLink>
          </nav>
        </div>
      </header>
      <main className="contenedor min-h-[70vh] py-9 sm:py-12"><Outlet /></main>
      <footer className="mt-10 border-t border-[#ded5c9] bg-[#f0e9de]">
        <div className="contenedor flex flex-wrap justify-between gap-3 py-8 text-sm text-[#695c52]">
          <span>Lecturas para Todos · Biblioteca comunitaria</span>
          <span>Información de ejemplo para consulta de préstamos</span>
        </div>
      </footer>
    </div>
  )
}
