import { useId } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

const W = 1000
const H = 300

/**
 * Perfil de elevación del segmento (como en Strava), dibujado de izquierda a derecha al entrar en pantalla.
 * puntos: altitudes en metros, a distancias iguales.
 */
function PerfilElevacion({ puntos, className, color = '#B7FF5A', relleno = true, grosor = 2.5, delay = 0, duracion = 1.8 }) {
  const id = useId().replace(/:/g, '')
  const min = Math.min(...puntos)
  const max = Math.max(...puntos)
  const rango = max - min || 1
  const margen = 16

  const coords = puntos.map((p, i) => [
    (i / (puntos.length - 1)) * W,
    H - margen - ((p - min) / rango) * (H - margen * 2),
  ])
  const linea = coords.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
  const area = `${linea} L${W},${H} L0,${H} Z`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={cn('block h-full w-full', className)} aria-hidden="true">
      <defs>
        <linearGradient id={`relleno-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
        {/* El "lápiz": un rectángulo que crece y va descubriendo el perfil */}
        <clipPath id={`dibujo-${id}`}>
          <motion.rect
            x="0"
            y="0"
            height={H}
            initial={{ width: 0 }}
            whileInView={{ width: W }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: duracion, delay, ease: [0.65, 0, 0.35, 1] }}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#dibujo-${id})`}>
        {relleno && <path d={area} fill={`url(#relleno-${id})`} />}
        <path
          d={linea}
          fill="none"
          stroke={color}
          strokeWidth={grosor}
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  )
}

export default PerfilElevacion
