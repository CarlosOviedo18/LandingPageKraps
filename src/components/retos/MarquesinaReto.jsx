import { Fragment } from 'react'
import { Marquee } from '@/components/ui/marquee'
import { useCuentaRegresiva } from '../../hooks/useCuentaRegresiva.js'
import { pad } from '../../data/retos.js'

/** Cinta neón que corre con el estado del reto y la cuenta regresiva del cierre (Magic UI Marquee). */
function MarquesinaReto({ reto }) {
  const t = useCuentaRegresiva(reto.cierreFecha)

  let cierre = `Cierra ${reto.cierre}`
  if (reto.cierreFecha) {
    cierre = t.terminado ? 'Reto cerrado' : `Cierra en ${t.dias}d ${pad(t.horas)}h ${pad(t.min)}m ${pad(t.seg)}s`
  }

  const items = [
    `Reto ${pad(reto.numero)} · ${reto.estado === 'activo' ? 'Activo' : 'Cerrado'}`,
    reto.nombre,
    cierre,
    `${reto.distancia} · ${reto.desnivel} · ${reto.pendiente}`,
    'No se compra. Se gana.',
  ]

  return (
    <div className="border-y border-ink bg-neon text-ink">
      <Marquee className="py-3 [--duration:35s] [--gap:2rem]" pauseOnHover>
        {items.map((item, i) => (
          <Fragment key={i}>
            <span className="text-xs leading-[1.4] font-bold whitespace-nowrap uppercase tracking-[0.72px] tabular-nums">{item}</span>
            <span className="text-xs">★</span>
          </Fragment>
        ))}
      </Marquee>
    </div>
  )
}

export default MarquesinaReto
