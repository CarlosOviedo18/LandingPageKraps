import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import { useLenis } from 'lenis/react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/main/Hero.jsx'
import Counter from './sections/main/Counter.jsx'
import FirstDrop from './sections/main/FirstDrop.jsx'
import Benefits from './sections/main/Benefits.jsx'
import Jersey from './sections/main/Jersey.jsx'
import JerseyBuy from './sections/products/JerseyBuy.jsx'
import SizeGuide from './sections/products/SizeGuide.jsx'
// Las páginas de retos (con sus animaciones) se cargan solo cuando alguien entra a ellas
const Retos = lazy(() => import('./sections/retos/Retos.jsx'))
const RetoDetalle = lazy(() => import('./sections/retos/RetoDetalle.jsx'))
const KrapsStars = lazy(() => import('./sections/retos/KrapsStars.jsx'))
import { useCuentaRegresiva } from './hooks/useCuentaRegresiva.js'
import { FORZAR_ABIERTO } from './data/lanzamiento.js'

function App() {
  const tiempo = useCuentaRegresiva()
  const abierto = FORZAR_ABIERTO ?? tiempo.terminado
  const { pathname, hash } = useLocation()

  const lenis = useLenis()

  // Al cambiar de página, empezar desde arriba (sin romper los links tipo /#jersey)
  useEffect(() => {
    if (hash) return
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar abierto={abierto} />
      <main className="flex-1">
        {abierto ? (
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero abierto />
                  <FirstDrop />
                  <Benefits />
                  <Jersey />
                </>
              }
            />
            <Route path="/productos" element={<JerseyBuy />} />
            <Route path="/guia-tallas" element={<SizeGuide />} />
            <Route path="/retos" element={<Suspense fallback={<div className="min-h-screen bg-ink" />}><Retos /></Suspense>} />
            <Route path="/retos/:slug" element={<Suspense fallback={<div className="min-h-screen bg-ink" />}><RetoDetalle /></Suspense>} />
            <Route path="/kraps-stars" element={<Suspense fallback={<div className="min-h-screen bg-ink" />}><KrapsStars /></Suspense>} />
          </Routes>
        ) : (
          // Previa: solo hero + counter; cualquier otra ruta vuelve al inicio
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero abierto={false} />
                  <Counter tiempo={tiempo} />
                </>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default App
