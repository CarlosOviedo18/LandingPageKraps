import { useEffect, useState } from 'react'
import { FECHA_APERTURA } from '../data/lanzamiento.js'

function calcular(fecha) {
  if (!fecha) return { dias: 0, horas: 0, min: 0, seg: 0, terminado: true }
  const restante = Math.max(0, fecha.getTime() - Date.now())
  const s = Math.floor(restante / 1000)
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    min: Math.floor((s % 3600) / 60),
    seg: s % 60,
    terminado: restante === 0,
  }
}

// Tiempo que falta para una fecha (por defecto FECHA_APERTURA), actualizado cada segundo
export function useCuentaRegresiva(fecha = FECHA_APERTURA) {
  const [tiempo, setTiempo] = useState(() => calcular(fecha))

  useEffect(() => {
    if (tiempo.terminado) return
    const id = setInterval(() => setTiempo(calcular(fecha)), 1000)
    return () => clearInterval(id)
  }, [tiempo.terminado, fecha])

  return tiempo
}
