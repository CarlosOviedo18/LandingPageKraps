import { Link } from 'react-router'
import { motion } from 'motion/react'
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number'
import Aparecer from '@/components/Aparecer.jsx'
import { compradores, total, vendidos } from '../../data/compradores.js'
import { cn } from '@/lib/utils'

const pad = (n) => String(n).padStart(2, '0')

/** Número con cero a la izquierda y dígitos que ruedan al aparecer */
function Contador({ n }) {
  return (
    <span className="inline-flex">
      {n < 10 && '0'}
      <SlidingNumber number={n} inView />
    </span>
  )
}

/** Un lugar de fundador, como un certificado numerado */
function Lugar({ comprador, numero, delay }) {
  const contenido = comprador ? (
    <div className="flex h-full flex-col justify-between bg-neon p-4 text-ink">
      <div className="flex items-start justify-between">
        <span className="text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]">Fundador N.º {pad(numero)}</span>
        <span className="text-sm">★</span>
      </div>
      <div>
        <p className="text-base leading-[1.2] font-bold break-words">{comprador.nombre}</p>
        <p className="mt-1 text-[11px] leading-[1.4] uppercase tracking-[0.66px]">Talla {comprador.talla}</p>
      </div>
    </div>
  ) : (
    <div className="flex h-full flex-col justify-between border border-dashed border-ink/35 p-4 transition-colors duration-300 group-hover:border-ink group-hover:bg-ivory">
      <span className="text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-ink/50">Fundador N.º {pad(numero)}</span>
      <span className="text-[52px] leading-none font-bold tracking-[-2px] text-ink/10 transition-colors duration-300 group-hover:text-morado">
        {pad(numero)}
      </span>
      <div>
        <p className="text-sm leading-[1.3] font-bold">Lugar abierto</p>
        <p className="mt-0.5 text-[11px] leading-[1.4] text-ink/60 transition-colors group-hover:text-morado">
          <span className="group-hover:hidden">Tu nombre aquí</span>
          <span className="hidden group-hover:inline">Puede ser tuyo →</span>
        </p>
      </div>
    </div>
  )

  return (
    <motion.li
      initial={{ opacity: 0, y: 24, rotate: -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="h-[170px] w-[140px] shrink-0 snap-start lg:h-[190px] lg:w-auto"
    >
      {comprador ? (
        contenido
      ) : (
        <Link to="/productos" className="group block h-full">
          {contenido}
        </Link>
      )}
    </motion.li>
  )
}

function FirstDrop() {
  return (
    <section id="drop-00" className="bg-fondo text-ink">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-14 px-5 pt-16 pb-14 lg:flex-row lg:gap-20 lg:px-10 lg:pt-[110px] lg:pb-24">
        {/* Izquierda: texto del drop */}
        <Aparecer className="flex flex-1 flex-col justify-between">
          <div className="flex flex-col gap-5 lg:gap-6">
            <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px]">Drop #000 · Edición Fundadores</p>
            <h2 className="max-w-[480px] text-[32px] leading-[1.2] font-bold tracking-[-0.32px]">
              Aquí empieza Kraps.
            </h2>
            <p className="max-w-[440px] text-base leading-[1.7] tracking-[0.08px]">
              Cinco jerseys numeradas para las primeras personas que crean en la marca. Quien tenga una, es fundador.
            </p>
            <p className="max-w-[440px] border-l-2 border-morado pl-4 text-base leading-[1.6] font-bold">
              Cinco lugares de fundador. Tu nombre queda aquí para siempre.
            </p>
          </div>
          <a href="#jersey" className="hidden self-start text-xs leading-[1.4] uppercase tracking-[0.72px] underline transition-colors hover:text-morado lg:block">
            Ver el jersey
          </a>
        </Aparecer>

        {/* Derecha: fundadores */}
        <div id="fundadores" className="flex w-full shrink-0 flex-col gap-5 lg:w-[680px] lg:gap-7">
          <div className="flex items-end justify-between text-xs leading-[1.4] uppercase tracking-[0.72px]">
            <p className="font-bold">Fundadores</p>
            {vendidos > 0 && (
              <p>
                {vendidos} de {total} fundadores
              </p>
            )}
          </div>

          {vendidos > 0 ? (
            <>
              <p className="flex items-end gap-2.5 text-[88px] leading-[0.9] font-bold tracking-[-3.5px] lg:gap-[18px] lg:text-[160px] lg:tracking-[-6.4px]">
                <Contador n={vendidos} />
                <span className="text-ink/25">/{pad(total)}</span>
              </p>

              {/* Barra de 5 segmentos */}
              <div className="flex gap-1.5" aria-hidden="true">
                {compradores.map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: 0 }}
                    className={cn('h-2 flex-1', c ? 'bg-neon' : 'bg-ink/10')}
                  />
                ))}
              </div>
            </>
          ) : (
            // Sin compras todavía: invitación en vez de un contador en cero
            <div className="flex flex-col gap-3">
              <p className="text-[56px] leading-[0.95] font-bold tracking-[-2px] lg:text-[96px] lg:tracking-[-3.8px]">
                {total} lugares
                <br />
                <span className="text-morado">abiertos.</span>
              </p>
              <p className="max-w-[440px] text-base leading-[1.6] tracking-[0.08px]">
                Los fundadores van primero en todo lo que venga de Kraps.
              </p>
            </div>
          )}

          {/* Los 5 lugares (en móvil se deslizan de lado) */}
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-2.5 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0">
            {compradores.map((comprador, i) => (
              <Lugar key={i} comprador={comprador} numero={i + 1} delay={0.15 + i * 0.08} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default FirstDrop
