import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import HeroRetos from '../../components/retos/HeroRetos.jsx'
import EstrellaFama from '../../components/retos/EstrellaFama.jsx'
import TextoLetras from '../../components/retos/TextoLetras.jsx'
import Aparecer from '@/components/Aparecer.jsx'
import { stars, tiposEstrella, ESPACIOS_STARS } from '../../data/retos.js'
import { cn } from '@/lib/utils'

const contenedor = 'mx-auto max-w-[1440px] px-5 lg:px-[120px]'

// Estrellitas de fondo en el hero (posiciones fijas para que no salten)
const DESTELLOS = [
  [8, 22, 10], [18, 70, 6], [30, 38, 8], [44, 82, 5], [58, 18, 7], [66, 60, 11],
  [74, 30, 6], [82, 76, 9], [90, 44, 7], [95, 14, 5], [52, 50, 5], [12, 90, 7],
]

const PASOS = [
  { simbolo: '★', titulo: 'Gana un reto', texto: 'El mejor tiempo al cierre se lleva su estrella en el Paseo y un jersey del Drop 00.' },
  { simbolo: '♛', titulo: 'Rompe el KOM', texto: 'Si además bate el récord del segmento (KOM o QOM), su estrella se vuelve Leyenda.' },
  { simbolo: '∞', titulo: 'Queda para siempre', texto: 'Las estrellas no se venden ni se borran. Quedan aquí, en la historia de Kraps.' },
]

function KrapsStars() {
  const [filtro, setFiltro] = useState('todas')
  const totalLeyendas = stars.filter((s) => s.kom).length

  const visibles = filtro === 'leyendas' ? stars.filter((s) => s.kom) : stars
  const vacias = filtro === 'todas' ? Math.max(ESPACIOS_STARS - stars.length, 0) : 0

  const pestañas = [
    { id: 'todas', label: `Todas (${stars.length})` },
    { id: 'leyendas', label: `♛ Leyendas (${totalLeyendas})` },
  ]

  return (
    <>
      <HeroRetos
        volver
        asfalto
        fondo={DESTELLOS.map(([x, y, t], i) => (
          <motion.span
            key={i}
            className="absolute text-neon"
            style={{ left: `${x}%`, top: `${y}%`, fontSize: t * 2 }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.7, 0.25, 0.7], scale: 1 }}
            transition={{ delay: 0.6 + i * 0.08, duration: 3, repeat: Infinity, repeatType: 'mirror' }}
          >
            ★
          </motion.span>
        ))}
      >
        <TextoLetras
          lineas={[{ texto: 'KRAPS' }, { texto: 'STARS', className: 'text-neon' }]}
          className="text-[88px] leading-[0.92] font-bold tracking-[-3px] lg:text-[176px] lg:tracking-[-7px]"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 max-w-[560px] text-base leading-[1.7] tracking-[0.08px] text-ivory/80"
        >
          El Paseo de la Fama de Kraps. Cada estrella ganó un reto y se llevó un jersey del Drop 00. No se compra. Se
          gana.
        </motion.p>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex flex-wrap gap-2"
        >
          {tiposEstrella.map((t) => (
            <li key={t.simbolo} className="border border-ivory/25 px-3 py-1.5 text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]">
              {t.simbolo} {t.texto}
            </li>
          ))}
          <li className="border border-neon bg-neon/10 px-3 py-1.5 text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-neon">
            ♛ Leyenda · KOM o QOM
          </li>
        </motion.ul>
      </HeroRetos>

      {/* El salón */}
      <section className="asfalto relative text-ivory">
        <div className="linea-carretera absolute inset-x-0 top-0 opacity-80" />
        <div className={`${contenedor} pt-16 pb-20 lg:pt-20 lg:pb-28`}>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[40px] leading-[1.1] font-bold tracking-[-1px] lg:text-[54px]">El salón</h2>
              <p className="mt-2 text-[13px] leading-[1.4] text-ivory/60">Clic en una estrella para ver su reto</p>
            </div>

            {/* Filtro */}
            <div className="flex self-start border border-ivory/20 p-1 lg:self-auto">
              {pestañas.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setFiltro(p.id)}
                  className={cn(
                    'relative cursor-pointer px-4 py-2 text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] transition-colors',
                    filtro === p.id ? 'text-ink' : 'text-ivory/70 hover:text-ivory',
                  )}
                >
                  {filtro === p.id && (
                    <motion.span layoutId="filtro-salon" className="absolute inset-0 bg-neon" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{p.label}</span>
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibles.map((s) => (
                <motion.div
                  key={`star-${s.numero}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}
                >
                  <EstrellaFama star={s} />
                </motion.div>
              ))}
              {Array.from({ length: vacias }, (_, i) => (
                <motion.div
                  key={`vacia-${i}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: 0.05 * i }}
                >
                  <EstrellaFama numero={stars.length + i + 1} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {visibles.length === 0 && (
            <p className="mt-6 text-base text-ivory/60">Todavía no hay leyendas. ¿Vas a ser la primera?</p>
          )}
        </div>
        <div className="linea-carretera absolute inset-x-0 bottom-0 opacity-80" />
      </section>

      {/* Cómo se gana una estrella */}
      <section className="bg-fondo text-ink">
        <div className={`${contenedor} pt-16 pb-16 lg:pt-24 lg:pb-24`}>
          <Aparecer>
            <h2 className="text-[32px] leading-[1.15] font-bold tracking-[-0.5px] lg:text-[40px]">Cómo se gana una estrella</h2>
          </Aparecer>
          <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
            {PASOS.map((p, i) => (
              <Aparecer key={p.titulo} delay={i * 0.1} className="flex flex-col gap-3 border-t-2 border-ink pt-5">
                <span className="text-[40px] leading-none text-morado">{p.simbolo}</span>
                <h3 className="text-2xl leading-[1.3] font-bold">{p.titulo}</h3>
                <p className="text-base leading-[1.7] tracking-[0.08px]">{p.texto}</p>
              </Aparecer>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default KrapsStars
