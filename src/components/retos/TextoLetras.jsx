import { motion } from 'motion/react'

/**
 * Título que entra letra por letra desde abajo. Corta líneas solo, por palabras.
 * lineas: [{ texto: 'KRAPS' }, { texto: 'STARS', className: 'text-neon' }]
 */
function TextoLetras({ lineas, className, delay = 0, paso = 0.045 }) {
  let indice = 0

  return (
    <h1 className={className} aria-label={lineas.map((l) => l.texto).join(' ')}>
      {lineas.map((linea, l) => (
        <span key={l} className={`block ${linea.className ?? ''}`} aria-hidden="true">
          {linea.texto.split(' ').map((palabra, p) => (
            <span key={p}>
              {p > 0 && ' '}
              <span className="inline-block overflow-hidden pb-[0.06em] align-bottom whitespace-nowrap">
                {[...palabra].map((letra, i) => (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: delay + indice++ * paso, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {letra}
                  </motion.span>
                ))}
              </span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default TextoLetras
