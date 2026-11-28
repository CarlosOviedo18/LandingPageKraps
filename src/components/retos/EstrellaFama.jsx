import { Link } from 'react-router'
import Inclinacion from '@/components/Inclinacion.jsx'
import logoIvory from '../../assets/logo-marca-ivory.svg'
import { buscarReto, pad } from '../../data/retos.js'
import { cn } from '@/lib/utils'

function puntosEstrella(cx, cy, R, r) {
  return Array.from({ length: 10 }, (_, i) => {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5
    const rad = i % 2 === 0 ? R : r
    return `${(cx + rad * Math.cos(ang)).toFixed(2)},${(cy + rad * Math.sin(ang)).toFixed(2)}`
  }).join(' ')
}

const BORDE = puntosEstrella(100, 104, 96, 38)
const CENTRO = puntosEstrella(100, 104, 86, 34)

/** La estrella del Paseo de la Fama: borde, nombre grabado y emblema (la bici de Kraps). */
function Estrella({ nombre, leyenda, vacia }) {
  const largo = nombre && nombre.length > 12

  return (
    <svg
      viewBox="0 -30 200 222"
      className="block w-full overflow-visible"
      style={leyenda ? { animation: 'brillo-leyenda 2.6s ease-in-out infinite' } : undefined}
      aria-hidden="true"
    >
      {leyenda && (
        <g className="fill-neon">
          <polygon points="74,-4 80,-26 92,-12 100,-30 108,-12 120,-26 126,-4" />
          <rect x="74" y="-4" width="52" height="7" />
        </g>
      )}

      {vacia ? (
        <polygon points={BORDE} fill="none" stroke="rgb(252 250 241 / 0.3)" strokeWidth="1.5" strokeDasharray="5 4" />
      ) : (
        <>
          <polygon points={BORDE} className="fill-ivory" />
          <polygon points={CENTRO} className={leyenda ? 'fill-neon' : 'fill-morado'} />
          <text
            x="100"
            y="90"
            textAnchor="middle"
            fontSize="13"
            fontWeight="700"
            letterSpacing="0.6"
            className={leyenda ? 'fill-ink' : 'fill-ivory'}
            {...(largo ? { textLength: 118, lengthAdjust: 'spacingAndGlyphs' } : {})}
          >
            {nombre?.toUpperCase()}
          </text>
        </>
      )}

      {/* Emblema: como la cámara o el micrófono de Hollywood, pero con la bici */}
      <circle
        cx="100"
        cy="119"
        r="15"
        className={vacia ? '' : 'fill-ink'}
        fill={vacia ? 'none' : undefined}
        stroke={vacia ? 'rgb(252 250 241 / 0.3)' : '#FCFAF1'}
        strokeWidth="1.5"
        strokeDasharray={vacia ? '3 3' : undefined}
      />
      {vacia ? (
        <text x="100" y="124" textAnchor="middle" fontSize="14" fontWeight="700" fill="rgb(252 250 241 / 0.4)">
          ?
        </text>
      ) : (
        <image href={logoIvory} x="88" y="110" width="24" height="18" />
      )}
    </svg>
  )
}

/**
 * Una baldosa del Paseo de la Fama.
 * star: { numero, reto, nombre, tiempo, instagram, kom } — si no hay star, es un lugar libre.
 */
function EstrellaFama({ star, numero, className }) {
  if (!star) {
    return (
      <div className={cn('flex h-full flex-col border border-dashed border-ivory/20 bg-white/[0.02] p-5 text-ivory/50', className)}>
        <p className="text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]">★ {pad(numero ?? 1)}</p>
        <div className="mx-auto my-6 w-[78%]">
          <Estrella vacia />
        </div>
        <div className="mt-auto border-t border-dashed border-ivory/20 pt-4">
          <h3 className="text-lg leading-[1.3] font-bold">Lugar libre</h3>
          <p className="mt-1 text-[12px] leading-[1.5]">Ganalo en el próximo reto.</p>
        </div>
      </div>
    )
  }

  const reto = buscarReto(star.reto)
  const leyenda = star.kom

  return (
    <Link to={`/retos/${star.reto}`} className={cn('group block h-full', className)}>
      <Inclinacion className="h-full">
        <div
          className={cn(
            'relative flex h-full flex-col border bg-gradient-to-b from-[#232323] to-[#151515] p-5 text-ivory shadow-[inset_0_0_0_6px_#101010] transition-colors',
            leyenda ? 'border-neon/70' : 'border-ivory/15 group-hover:border-morado',
          )}
        >
          <div className={cn('flex items-center justify-between text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]', leyenda && 'text-neon')}>
            <span>{leyenda ? `★ ${pad(star.numero)} · Leyenda` : `★ ${pad(star.numero)}`}</span>
            <span>{'★'.repeat(reto?.estrellas ?? 1)}</span>
          </div>

          {leyenda && (
            <span className="absolute top-12 right-4 flex size-12 rotate-[-14deg] items-center justify-center rounded-full border-2 border-neon text-[11px] font-bold tracking-[0.5px] text-neon">
              KOM
            </span>
          )}

          <div className="mx-auto my-6 w-[78%] transition-transform duration-500 group-hover:scale-[1.04]">
            <Estrella nombre={star.nombre} leyenda={leyenda} />
          </div>

          <div className="mt-auto border-t border-ivory/15 pt-4">
            <h3 className="text-lg leading-[1.3] font-bold">{reto?.nombre}</h3>
            <p className="mt-1 text-[12px] leading-[1.5] text-ivory/60">
              {leyenda ? 'KOM del segmento' : 'Ganador del reto'} · {star.tiempo} · {star.instagram}
            </p>
          </div>
        </div>
      </Inclinacion>
    </Link>
  )
}

export default EstrellaFama
