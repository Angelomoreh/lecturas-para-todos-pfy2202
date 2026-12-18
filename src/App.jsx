import { useEffect } from 'react'
import { Provider, useDispatch } from 'react-redux'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { cargarBiblioteca } from './store/bibliotecaSlice'
import { crearStore } from './store'
import Marco from './components/Marco'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import DetalleLibro from './pages/DetalleLibro'
import Usuarios from './pages/Usuarios'
import NoEncontrado from './pages/NoEncontrado'

function Rutas() {
  const dispatch = useDispatch()
  useEffect(() => { dispatch(cargarBiblioteca()) }, [dispatch])

  return (
    <Routes>
      <Route path="/" element={<Marco />}>
        <Route index element={<Inicio />} />
        <Route path="catalogo" element={<Catalogo />} />
        <Route path="libros/:id" element={<DetalleLibro />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default function App({ store = crearStore() }) {
  return <Provider store={store}><HashRouter><Rutas /></HashRouter></Provider>
}
