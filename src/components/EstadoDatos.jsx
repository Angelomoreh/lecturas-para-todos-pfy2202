import { useDispatch, useSelector } from 'react-redux'
import { cargarBiblioteca } from '../store/bibliotecaSlice'

export default function EstadoDatos({ children }) {
  const { estado, error } = useSelector(state => state.biblioteca)
  const dispatch = useDispatch()
  if (estado === 'sin-cargar' || estado === 'cargando') {
    return <div role="status" className="estado-panel">Buscando información de la biblioteca…</div>
  }
  if (estado === 'error') {
    return (
      <div role="alert" className="estado-panel">
        <p className="font-semibold">No pudimos cargar los datos de la biblioteca.</p>
        <p className="mt-2 text-sm">{error}</p>
        <button className="boton-primario mt-5" onClick={() => dispatch(cargarBiblioteca())}>Intentar otra vez</button>
      </div>
    )
  }
  return children
}
