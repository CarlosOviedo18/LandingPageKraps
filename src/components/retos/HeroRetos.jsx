import { Link } from 'react-router'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

/**
 * Hero oscuro compartido por las páginas de retos.
 * fondo: algo decorativo detrás (perfil de elevación, estrellas…)
 * asfalto: usa la textura de asfalto en vez de negro liso
 */
function HeroRetos({ volver = false, fondo, asfalto = false, children }) {
  return (
    <section className={cn('relative overflow-hidden text-ivory', asfalto ? 'asfalto' : 'bg-ink')}>
      {fondo && <div className="pointer-events-none absolute inset-0">{fondo}</div>}
      <div
        className={cn(
          'relative mx-auto max-w-[1440px] px-5 pt-16 pb-16 lg:px-[120px] lg:pb-24',
          volver ? 'lg:pt-[72px]' : 'lg:pt-[120px]',
        )}
      >
        {volver && (
          <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4 }}>
            <Link
              to="/retos"
              className="mb-8 inline-block text-xs leading-[1.4] uppercase tracking-[0.72px] underline transition-colors hover:text-neon"
            >
              ← Retos
            </Link>
          </motion.div>
        )}
        {children}
      </div>
    </section>
  )
}

export default HeroRetos
