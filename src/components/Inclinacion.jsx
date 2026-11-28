import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'

/** Inclina su contenido en 3D siguiendo el mouse (en táctil no hace nada). */
function Inclinacion({ children, className, grados = 8 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const resorte = { stiffness: 220, damping: 22 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [grados, -grados]), resorte)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-grados, grados]), resorte)

  const mover = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const salir = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      onPointerMove={mover}
      onPointerLeave={salir}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default Inclinacion
