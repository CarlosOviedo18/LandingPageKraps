import { Fragment } from 'react'
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number'

/** Muestra un tiempo 'mm:ss' o 'h:mm:ss' con los dígitos rodando hasta su valor (Animate UI). */
function Tiempo({ valor, delay = 0, className }) {
  if (!valor) return <span className={className}>--:--</span>
  const texto = String(valor).split(':')

  return (
    <span className={className} aria-label={valor}>
      {texto.map((parte, i) => {
        const n = Number(parte) || 0
        // Respeta los ceros a la izquierda tal como vienen escritos ("05" → 0 + 5 rodando)
        const ceros = Math.max(parte.length - String(n).length, 0)
        return (
          <Fragment key={i}>
            {i > 0 && <span>:</span>}
            {'0'.repeat(ceros)}
            <SlidingNumber number={n} inView delay={delay} />
          </Fragment>
        )
      })}
    </span>
  )
}

export default Tiempo
