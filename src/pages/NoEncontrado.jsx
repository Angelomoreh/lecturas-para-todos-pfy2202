import { Link } from 'react-router-dom'
export default function NoEncontrado() {
  return <div className="estado-panel"><h1 className="titulo-seccion">Esta página no existe</h1><p className="mb-5 mt-2">La dirección ingresada no se encuentra en la biblioteca.</p><Link to="/" className="boton-primario">Ir al inicio</Link></div>
}
