import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import wordmark from '../../assets/wordmark-neon.svg'
import PerfilElevacion from '@/components/retos/PerfilElevacion.jsx'

// Línea de montaña decorativa detrás del logo
const PERFIL = [40, 52, 48, 66, 80, 74, 92, 110, 100, 124, 140, 132, 150, 170, 160, 182, 200, 192, 214, 236, 228, 250]

// Sello circular que gira: "DROP #000 · EDICIÓN FUNDADORES · …"
function SelloGiratorio() {
  const texto = 'DROP #000 · EDICIÓN FUNDADORES · 5 NUMERADAS · '
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="size-[96px] lg:size-[124px]"
      animate={{ rotate: 360 }}
      transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
      aria-hidden="true"
    >
      <defs>
        <path id="sello-circulo" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
      </defs>
      <text fontSize="9.4" fontWeight="700" letterSpacing="1.6" className="fill-ivory">
        <textPath href="#sello-circulo">{texto}</textPath>
      </text>
      <text x="60" y="66" textAnchor="middle" fontSize="18" className="fill-neon">
        ★
      </text>
    </motion.svg>
  )
}

function Hero({ abierto }) {
  const ref = useRef(null)
  // Progreso del scroll mientras el hero sale de pantalla (0 → 1)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const escalaLogo = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const opacidadLogo = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const subirLogo = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const bajarPerfil = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <section ref={ref} className="asfalto relative flex h-svh min-h-[600px] flex-col overflow-hidden text-ivory">
      {/* Perfil de elevación que se dibuja detrás */}
      <motion.div style={{ y: bajarPerfil }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] opacity-45">
        <PerfilElevacion puntos={PERFIL} grosor={2} delay={0.9} duracion={2.6} />
      </motion.div>

      {/* Viñeta para que el centro respire */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(0_0_0_/_0.55)_100%)]" />

      <div className="relative flex flex-1 items-center justify-center px-5 lg:px-10">
        <motion.div style={{ scale: escalaLogo, opacity: opacidadLogo, y: subirLogo }} className="w-[1000px] max-w-full">
          <motion.img
            src={wordmark}
            alt="Kraps"
            className="aspect-[1000/460.5] w-full drop-shadow-[0_0_40px_rgb(183_255_90_/_0.25)]"
            initial={{ opacity: 0, scale: 0.86, filter: 'blur(14px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="relative mx-auto flex w-full max-w-[1440px] items-end justify-between gap-6 px-5 pb-6 text-xs leading-[1.4] uppercase tracking-[0.72px] lg:px-10 lg:pb-8"
      >
        <div className="flex flex-col gap-1.5">
          <p className="font-bold text-neon">Drop #000</p>
          <p>Jersey de ciclismo · Edición Fundadores</p>
          {abierto && (
            <a href="#jersey" className="mt-3 self-start underline transition-colors hover:text-neon">
              Ver el jersey ↓
            </a>
          )}
        </div>
        <SelloGiratorio />
      </motion.div>
    </section>
  )
}

export default Hero
