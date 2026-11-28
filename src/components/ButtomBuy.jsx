import { Link } from 'react-router'

const estilos =
  'group relative flex w-full items-center justify-center overflow-hidden bg-ink px-10 py-[22px] text-xs leading-none font-bold uppercase tracking-[1.2px] text-ivory'

// Relleno morado que barre de izquierda a derecha al pasar el mouse
function Contenido({ children }) {
  return (
    <>
      <span className="absolute inset-0 origin-left scale-x-0 bg-morado transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
      <span className="relative flex items-center gap-2">
        {children}
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </>
  )
}

// to = ruta interna · href = link externo (WhatsApp) · disabled = no clicable
function ButtomBuy({ to, href, disabled, children = 'Comprar' }) {
  if (disabled) {
    return <button disabled className={`${estilos} cursor-not-allowed opacity-40`}>{children}</button>
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={estilos}>
        <Contenido>{children}</Contenido>
      </a>
    )
  }
  return (
    <Link to={to} className={estilos}>
      <Contenido>{children}</Contenido>
    </Link>
  )
}

export default ButtomBuy
