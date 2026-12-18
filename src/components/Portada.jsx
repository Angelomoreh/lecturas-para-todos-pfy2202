export default function Portada({ libro, grande = false }) {
  return (
    <div className={`portada portada-${libro.tono} ${grande ? 'portada-grande' : ''}`} aria-hidden="true">
      <div className="portada-sello">LPT · EDICIÓN</div>
      <div className="portada-deco"><span /><span /><span /></div>
      <div className="portada-titulo">{libro.titulo}</div>
      <div className="portada-autor">{libro.autor}</div>
      <div className="portada-pie">LECTURAS PARA TODOS</div>
    </div>
  )
}
