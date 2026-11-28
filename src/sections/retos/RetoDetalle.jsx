import { Link, Navigate, useParams } from 'react-router'
import { motion } from 'motion/react'
import HeroRetos from '../../components/retos/HeroRetos.jsx'
import EstrellaFama from '../../components/retos/EstrellaFama.jsx'
import PerfilElevacion from '../../components/retos/PerfilElevacion.jsx'
import TextoLetras from '../../components/retos/TextoLetras.jsx'
import MarquesinaReto from '../../components/retos/MarquesinaReto.jsx'
import Podio from '../../components/retos/Podio.jsx'
import Aparecer from '@/components/Aparecer.jsx'
import { buscarReto, stars, pad } from '../../data/retos.js'

const contenedor = 'mx-auto max-w-[1440px] px-5 lg:px-[120px]'
const linkFlecha = 'text-xs leading-[1.4] uppercase tracking-[0.72px] underline transition-colors'

function RetoDetalle() {
  const { slug } = useParams()
  const reto = buscarReto(slug)

  // Si el reto no existe o aún no se anuncia, vuelve a la lista
  if (!reto || reto.estado === 'proximo') return <Navigate to="/retos" replace />

  const estrella = stars.find((s) => s.reto === reto.slug)
  const datos = [
    { label: 'Juntada', valor: reto.juntada },
    { label: 'Cierre', valor: reto.cierre },
    { label: 'Segmento', valor: reto.segmento },
    { label: 'Premio', valor: reto.premio },
  ]
  const perfil = [
    { label: 'Distancia', valor: reto.distancia },
    { label: 'Desnivel', valor: reto.desnivel },
    { label: 'Pendiente media', valor: reto.pendiente },
  ]

  return (
    <>
      <HeroRetos
        volver
        fondo={
          <div className="absolute inset-x-0 bottom-0 h-[62%] opacity-60">
            <PerfilElevacion puntos={reto.perfil} grosor={2} delay={0.6} duracion={2.4} />
          </div>
        }
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-wrap items-center gap-3 text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-neon"
        >
          <span className="flex items-center gap-2 bg-neon px-2.5 py-1 text-ink">
            {reto.estado === 'activo' && <span className="size-2 animate-pulse rounded-full bg-ink" />}
            {reto.estado === 'activo' ? 'Activo' : 'Cerrado'}
          </span>
          <span>
            Reto {pad(reto.numero)} · {'★'.repeat(reto.estrellas)} {reto.categoria}
          </span>
        </motion.div>

        <TextoLetras
          lineas={[{ texto: reto.nombre.toUpperCase() }]}
          delay={0.1}
          paso={0.035}
          className="mt-6 max-w-[900px] text-[56px] leading-[0.95] font-bold tracking-[-1.5px] lg:text-[136px] lg:tracking-[-5px]"
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 text-2xl leading-[1.3] font-bold lg:mt-8 lg:text-[32px]"
        >
          {reto.ruta}
        </motion.p>

        {/* Datos del perfil */}
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-x-10 gap-y-4"
        >
          {perfil.map((d) => (
            <div key={d.label}>
              <dt className="text-[11px] leading-[1.4] uppercase tracking-[0.66px] text-ivory/60">{d.label}</dt>
              <dd className="text-[28px] leading-[1.1] font-bold tabular-nums lg:text-[40px]">{d.valor}</dd>
            </div>
          ))}
        </motion.dl>
      </HeroRetos>

      <MarquesinaReto reto={reto} />

      {/* Datos del reto */}
      <section className="bg-fondo text-ink">
        <dl className={`${contenedor} grid grid-cols-2 gap-x-6 gap-y-6 pt-12 pb-12 lg:grid-cols-4 lg:gap-x-8 lg:pt-14 lg:pb-14`}>
          {datos.map((d, i) => (
            <Aparecer key={d.label} delay={i * 0.08} className="flex flex-col gap-2 border-t-2 border-ink pt-4">
              <dt className="text-[11px] leading-[1.4] uppercase tracking-[0.66px]">{d.label}</dt>
              <dd className="text-base leading-[1.4] font-bold">{d.valor}</dd>
            </Aparecer>
          ))}
        </dl>
      </section>

      {/* Podio + estrella */}
      <section className="asfalto relative text-ivory">
        <div className="linea-carretera absolute inset-x-0 top-0 opacity-80" />
        <div className={`${contenedor} flex flex-col gap-16 pt-20 pb-20 lg:flex-row lg:gap-20 lg:pt-24 lg:pb-24`}>
          <div className="flex-1">
            <Aparecer className="mb-10 flex flex-col gap-1 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-neon">Tabla del reto</p>
                <h2 className="mt-2 text-[40px] leading-[1.1] font-bold tracking-[-1px] lg:text-[54px]">Top 5</h2>
              </div>
              <p className="text-[12px] leading-[1.4] text-ivory/60">Al cerrar, queda como resultado final</p>
            </Aparecer>

            <Podio top5={reto.top5} />

            <p className="mt-4 text-[12px] leading-[1.5] text-ivory/60">
              Vale el tiempo del segmento en Strava. El líder de la juntada tiene 4 días para defenderlo.
            </p>
          </div>

          <aside className="w-full sm:max-w-[300px]">
            <Aparecer>
              <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-neon">
                {estrella?.kom ? 'Leyenda de este reto' : 'La estrella de este reto'}
              </p>
              <h2 className="mt-2 mb-6 text-2xl leading-[1.3] font-bold">
                {estrella ? 'Su lugar en el Paseo' : 'Todavía sin dueño'}
              </h2>
              <EstrellaFama star={estrella} numero={reto.numero} />
              <Link to="/kraps-stars" className={`mt-5 inline-block hover:text-neon ${linkFlecha}`}>
                Ver todas las Kraps Stars →
              </Link>
            </Aparecer>
          </aside>
        </div>
        <div className="linea-carretera absolute inset-x-0 bottom-0 opacity-80" />
      </section>

      {/* Cómo funciona · Reglas · Participar */}
      <section className="bg-ivory text-ink">
        <div className={`${contenedor} grid gap-12 pt-16 pb-16 lg:grid-cols-3 lg:gap-14 lg:pt-24 lg:pb-24`}>
          <Aparecer>
            <h2 className="text-2xl leading-[1.3] font-bold">Cómo funciona</h2>
            <ol className="mt-5 flex flex-col gap-3 text-base leading-[1.6] tracking-[0.08px]">
              {reto.comoFunciona.map((paso, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-bold text-morado">{i + 1}</span>
                  <span>{paso}</span>
                </li>
              ))}
            </ol>
          </Aparecer>
          <Aparecer delay={0.1}>
            <h2 className="text-2xl leading-[1.3] font-bold">Reglas</h2>
            <ol className="mt-5 flex flex-col gap-3 text-base leading-[1.6] tracking-[0.08px]">
              {reto.reglas.map((regla, i) => (
                <li key={i} className="flex gap-4">
                  <span className="font-bold text-morado">{i + 1}</span>
                  <span>{regla}</span>
                </li>
              ))}
            </ol>
          </Aparecer>
          <Aparecer delay={0.2} className="flex flex-col bg-ink p-6 text-ivory lg:p-8">
            <h2 className="text-2xl leading-[1.3] font-bold">Participar</h2>
            <p className="mt-4 text-base leading-[1.6] tracking-[0.08px] text-ivory/80">
              Apúntate a la juntada o sigue el reto en Instagram.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={reto.formulario}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neon px-5 py-4 text-center text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] text-ink transition-transform hover:-translate-y-0.5"
              >
                Formulario de la juntada →
              </a>
              <a
                href={reto.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ivory/30 px-5 py-4 text-center text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] transition-colors hover:border-neon hover:text-neon"
              >
                Ver el reto en Instagram →
              </a>
            </div>
          </Aparecer>
        </div>
      </section>
    </>
  )
}

export default RetoDetalle
