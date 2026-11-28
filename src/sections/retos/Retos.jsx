import { Link } from 'react-router'
import { motion } from 'motion/react'
import HeroRetos from '../../components/retos/HeroRetos.jsx'
import RetoCard from '../../components/retos/RetoCard.jsx'
import EstrellaFama from '../../components/retos/EstrellaFama.jsx'
import PerfilElevacion from '../../components/retos/PerfilElevacion.jsx'
import TextoLetras from '../../components/retos/TextoLetras.jsx'
import MarquesinaReto from '../../components/retos/MarquesinaReto.jsx'
import Aparecer from '@/components/Aparecer.jsx'
import { retos, stars, reglasGenerales, tiposEstrella, ESPACIOS_STARS } from '../../data/retos.js'

const contenedor = 'mx-auto max-w-[1440px] px-5 lg:px-[120px]'
const linkFlecha = 'text-xs leading-[1.4] uppercase tracking-[0.72px] underline transition-colors'

function Retos() {
  const activo = retos.find((r) => r.estado === 'activo')
  const vacias = Math.max(ESPACIOS_STARS - stars.length, 0)

  const columnas = [
    {
      titulo: 'Cómo funciona',
      contenido: (
        <p>
          Un día de juntada en el segmento, todos juntos. Después, unos días para que cualquiera intente bajar el
          tiempo del líder. Vale el tiempo de Strava.
        </p>
      ),
    },
    {
      titulo: 'Las estrellas',
      contenido: (
        <ul>
          {tiposEstrella.map((t) => (
            <li key={t.simbolo}>
              <span className="inline-block w-12 font-bold text-morado">{t.simbolo}</span>
              {t.texto.toLowerCase()}
            </li>
          ))}
          <li>
            <span className="inline-block w-12 font-bold text-morado">♛</span>Leyenda: KOM o QOM en un reto oficial
          </li>
        </ul>
      ),
    },
    {
      titulo: 'Kraps Stars',
      contenido: (
        <>
          <p>
            Quien gana un reto entra al salón de las estrellas de Kraps y se lleva un jersey del Drop 00. No se
            compra. Se gana.
          </p>
          <Link to="/kraps-stars" className={`mt-3 inline-block hover:text-morado ${linkFlecha}`}>
            Ver Kraps Stars →
          </Link>
        </>
      ),
    },
  ]

  return (
    <>
      <HeroRetos
        fondo={
          activo && (
            <div className="absolute inset-x-0 bottom-0 h-[70%] opacity-50">
              <PerfilElevacion puntos={activo.perfil} grosor={2} delay={0.5} duracion={2.4} />
            </div>
          )
        }
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-neon"
        >
          Kraps · Retos
        </motion.p>
        <TextoLetras
          lineas={[{ texto: 'RETOS' }]}
          delay={0.1}
          className="mt-6 text-[88px] leading-none font-bold tracking-[-3px] lg:mt-10 lg:text-[176px] lg:tracking-[-7px]"
        />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 max-w-[560px] text-base leading-[1.7] tracking-[0.08px] lg:mt-10"
        >
          Retos de ciclismo con tabla, premio y un lugar en la historia de Kraps. Cada reto tiene su juntada, unos
          días para intentarlo y una estrella para quien gane.
        </motion.p>
        {activo && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
            <Link
              to={`/retos/${activo.slug}`}
              className="mt-8 inline-flex items-center gap-3 bg-neon px-6 py-4 text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-ink transition-transform hover:-translate-y-0.5"
            >
              Ver reto activo: {activo.nombre} →
            </Link>
          </motion.div>
        )}
      </HeroRetos>

      {activo && <MarquesinaReto reto={activo} />}

      {/* Cómo funciona */}
      <section className="bg-fondo text-ink">
        <div className={`${contenedor} grid gap-8 pt-16 pb-16 lg:grid-cols-3 lg:gap-12 lg:pt-24 lg:pb-20`}>
          {columnas.map((col, i) => (
            <Aparecer key={col.titulo} delay={i * 0.1} className="flex flex-col gap-3 border-t-2 border-ink pt-4">
              <p className="text-[56px] leading-none font-bold tracking-[-2px] text-ink/10">0{i + 1}</p>
              <h2 className="text-2xl leading-[1.3] font-bold">{col.titulo}</h2>
              <div className="text-base leading-[1.7] tracking-[0.08px]">{col.contenido}</div>
            </Aparecer>
          ))}
        </div>
      </section>

      {/* Los retos */}
      <section className="bg-fondo text-ink">
        <div className={`${contenedor} pb-16 lg:pb-24`}>
          <Aparecer className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-[40px] leading-[1.1] font-bold tracking-[-1px] lg:text-[54px]">Los retos</h2>
            <p className="text-[13px] leading-[1.4]">Clic en un reto para ver su tabla</p>
          </Aparecer>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-8">
            {retos.map((reto, i) => (
              <Aparecer key={reto.slug} delay={i * 0.12}>
                <RetoCard reto={reto} />
              </Aparecer>
            ))}
          </div>
        </div>
      </section>

      {/* Kraps Stars — el Paseo de la Fama */}
      <section className="asfalto relative overflow-hidden text-ivory">
        <div className="linea-carretera absolute inset-x-0 top-0 opacity-80" />
        <div className={`${contenedor} pt-20 pb-20 lg:pt-28 lg:pb-28`}>
          <Aparecer className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-neon">El Paseo de la Fama</p>
              <h2 className="mt-3 text-[48px] leading-[0.95] font-bold tracking-[-1.5px] lg:text-[80px] lg:tracking-[-3px]">
                KRAPS <span className="text-neon">STARS</span>
              </h2>
              <p className="mt-3 text-base leading-[1.7] tracking-[0.08px] text-ivory/70">No se compra. Se gana.</p>
            </div>
            <Link to="/kraps-stars" className={`self-start hover:text-neon lg:self-auto ${linkFlecha}`}>
              Ver el salón completo →
            </Link>
          </Aparecer>

          {/* En móvil se desliza de lado, como caminar por el paseo */}
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:mt-12 lg:grid-cols-4">
            {stars.slice(0, ESPACIOS_STARS).map((s, i) => (
              <Aparecer key={s.numero} delay={i * 0.1} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <EstrellaFama star={s} />
              </Aparecer>
            ))}
            {Array.from({ length: vacias }, (_, i) => (
              <Aparecer key={`vacia-${i}`} delay={(stars.length + i) * 0.1} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <EstrellaFama numero={stars.length + i + 1} />
              </Aparecer>
            ))}
          </div>
        </div>
        <div className="linea-carretera absolute inset-x-0 bottom-0 opacity-80" />
      </section>

      {/* Reglas generales */}
      <section className="bg-fondo text-ink">
        <div className={`${contenedor} grid gap-8 pt-16 pb-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:pt-24 lg:pb-24`}>
          <Aparecer>
            <h2 className="text-[32px] leading-[1.15] font-bold tracking-[-0.5px] lg:text-[40px]">Reglas de todos los retos</h2>
          </Aparecer>
          <ol className="flex flex-col">
            {reglasGenerales.map((regla, i) => (
              <Aparecer key={i} delay={i * 0.05} className="flex gap-5 border-t border-ink/20 py-4 last:border-b">
                <span className="w-6 shrink-0 text-base font-bold text-morado">{i + 1}</span>
                <span className="text-base leading-[1.6] tracking-[0.08px]">{regla}</span>
              </Aparecer>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}

export default Retos
