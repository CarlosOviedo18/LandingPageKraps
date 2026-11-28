import { useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import confetti from 'canvas-confetti'
import Tiempo from './Tiempo.jsx'
import { pad } from '../../data/retos.js'
import { cn } from '@/lib/utils'

// Orden visual del podio: 2 · 1 · 3. "sube" = orden en que aparecen (3 → 2 → 1)
const ESCALONES = [
  { puesto: 2, alto: 'h-[120px] lg:h-[170px]', color: 'bg-ivory text-ink', sube: 1 },
  { puesto: 1, alto: 'h-[170px] lg:h-[240px]', color: 'bg-neon text-ink', sube: 2 },
  { puesto: 3, alto: 'h-[90px] lg:h-[120px]', color: 'bg-lila text-ink', sube: 0 },
]
const PASO = 0.35

function iniciales(usuario) {
  const limpio = (usuario ?? '').replace('@', '').trim()
  return (limpio.slice(0, 2) || '?').toUpperCase()
}

function Podio({ top5 }) {
  const reducido = useReducedMotion()
  const refPrimero = useRef(null)

  const celebrar = () => {
    if (reducido || !refPrimero.current) return
    const r = refPrimero.current.getBoundingClientRect()
    confetti({
      particleCount: 90,
      spread: 75,
      startVelocity: 38,
      origin: { x: (r.left + r.width / 2) / window.innerWidth, y: r.top / window.innerHeight },
      colors: ['#B7FF5A', '#7A5CCB', '#FCFAF1', '#B8AAD0'],
      disableForReducedMotion: true,
    })
  }

  return (
    <div>
      {/* Podio 2 · 1 · 3 */}
      <div className="grid grid-cols-3 items-end gap-2 lg:gap-3">
        {ESCALONES.map(({ puesto, alto, color, sube }) => {
          const fila = top5[puesto - 1]
          const primero = puesto === 1
          const retraso = sube * PASO

          return (
            <div key={puesto} className="flex flex-col items-center">
              {/* Corredor */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: retraso + 0.45, duration: 0.5 }}
                className="mb-4 flex flex-col items-center text-center text-ivory"
              >
                {primero && <span className="mb-1 text-xl text-neon lg:text-2xl">★</span>}
                <span
                  className={cn(
                    'flex items-center justify-center rounded-full font-bold',
                    primero
                      ? 'size-16 bg-neon text-xl text-ink ring-4 ring-neon/30 lg:size-20 lg:text-2xl'
                      : 'size-12 bg-white/10 text-base lg:size-14 lg:text-lg',
                  )}
                >
                  {iniciales(fila?.usuario)}
                </span>
                <span className="mt-2 max-w-full truncate text-sm leading-[1.3] font-bold lg:text-lg">
                  {fila?.usuario ?? 'Libre'}
                </span>
                <Tiempo
                  valor={fila?.tiempo}
                  delay={(retraso + 0.6) * 1000}
                  className={cn('text-lg leading-[1.2] font-bold tabular-nums lg:text-2xl', primero && 'text-neon')}
                />
              </motion.div>

              {/* Escalón */}
              <motion.div
                ref={primero ? refPrimero : undefined}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ delay: retraso, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                onAnimationComplete={primero ? celebrar : undefined}
                style={{ originY: 1 }}
                className={cn('flex w-full items-start justify-center pt-3', alto, color)}
              >
                <span className="text-[44px] leading-none font-bold tracking-[-1.5px] lg:text-[80px] lg:tracking-[-3px]">
                  {puesto}
                </span>
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* 4 y 5 */}
      <ol className="mt-3 flex flex-col gap-2">
        {[3, 4].map((i, k) => {
          const fila = top5[i]
          return (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.3 + k * 0.12 }}
              className="flex items-center gap-5 border border-ivory/15 bg-white/[0.03] px-4 py-3 text-ivory"
            >
              <span className="w-8 text-xl font-bold text-ivory/50">{pad(i + 1)}</span>
              <span className="flex-1 truncate text-lg font-bold">{fila?.usuario ?? 'Libre'}</span>
              <Tiempo valor={fila?.tiempo} className="text-lg font-bold tabular-nums" />
            </motion.li>
          )
        })}
      </ol>
    </div>
  )
}

export default Podio
