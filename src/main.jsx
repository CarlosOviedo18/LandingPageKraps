import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ReactLenis } from 'lenis/react'
import { MotionConfig } from 'motion/react'
import 'lenis/dist/lenis.css'
import App from './App.jsx'
import './index.css'

// Si la persona pidió "reducir movimiento" en su sistema, no suavizamos el scroll
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Scroll suave en todo el sitio */}
    <ReactLenis root options={{ lerp: 0.1, anchors: true, smoothWheel: !reducirMovimiento }}>
      {/* reducedMotion="user": Motion apaga movimientos grandes si el sistema lo pide */}
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MotionConfig>
    </ReactLenis>
  </StrictMode>,
)
