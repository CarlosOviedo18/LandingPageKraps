import { Link } from 'react-router'
import Inclinacion from '@/components/Inclinacion.jsx'
import PerfilElevacion from './PerfilElevacion.jsx'
import { pad } from '../../data/retos.js'

// Perfil "fantasma" para los retos que aún no se anuncian
const PERFIL_MISTERIO = [40, 44, 52, 49, 61, 70, 66, 78, 90, 84, 96, 110, 104, 118, 126, 120, 132, 140]

const numeroGigante =
  'pointer-events-none absolute -top-6 -right-3 text-[200px] leading-none font-bold tracking-[-10px] text-transparent select-none [-webkit-text-stroke:1.5px_currentColor]'

function Dato({ label, valor }) {
  return (
    <div className="flex flex-col gap-0.5 border-l border-current/20 pl-3 first:border-l-0 first:pl-0">
      <span className="text-[10px] leading-[1.4] uppercase tracking-[0.6px] opacity-60">{label}</span>
      <span className="text-sm leading-[1.3] font-bold tabular-nums">{valor}</span>
    </div>
  )
}

function RetoCard({ reto }) {
  if (reto.estado === 'proximo') {
    return (
      <div className="asfalto relative flex aspect-square flex-col overflow-hidden border border-dashed border-ivory/25 p-[22px] text-ivory/70">
        <span className={`${numeroGigante} text-ivory/15`}>{pad(reto.numero)}</span>
        <p className="relative text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]">Próximamente</p>

        <div className="absolute inset-x-0 bottom-0 h-[45%] opacity-40 blur-[3px]">
          <PerfilElevacion puntos={PERFIL_MISTERIO} color="#FCFAF1" delay={0.2} />
        </div>

        <div className="relative mt-auto">
          <p className="text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px]">Reto {pad(reto.numero)}</p>
          <h3 className="mt-1 text-[32px] leading-[1.1] font-bold tracking-[-0.6px] text-ivory">Se anuncia pronto</h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <Dato label="Distancia" valor="??? km" />
            <Dato label="Desnivel" valor="+??? m" />
            <Dato label="Pendiente" valor="?? %" />
          </div>
        </div>
      </div>
    )
  }

  const activo = reto.estado === 'activo'

  return (
    <Link to={`/retos/${reto.slug}`} className="group block">
      <Inclinacion grados={6}>
        <div className="relative flex aspect-square flex-col overflow-hidden bg-ink p-[22px] text-ivory ring-1 ring-ivory/10 transition-shadow duration-300 group-hover:shadow-[0_24px_60px_-20px_rgb(183_255_90_/_0.45)]">
          <span className={`${numeroGigante} text-ivory/20 transition-colors duration-300 group-hover:text-neon/50`}>
            {pad(reto.numero)}
          </span>

          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2 bg-neon px-2.5 py-1 text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-ink">
              {activo && (
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-ink" />
                </span>
              )}
              {activo ? 'Activo' : 'Cerrado'}
            </span>
            <span className="text-xs text-neon">{'★'.repeat(reto.estrellas)}</span>
          </div>

          {/* Perfil de la subida */}
          <div className="absolute inset-x-0 bottom-[118px] h-[34%]">
            <PerfilElevacion puntos={reto.perfil} delay={0.2} />
          </div>

          <div className="relative mt-auto bg-gradient-to-t from-ink via-ink to-transparent pt-6">
            <p className="text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-neon">
              Reto {pad(reto.numero)} · {reto.ruta}
            </p>
            <h3 className="mt-1 text-[32px] leading-[1.1] font-bold tracking-[-0.6px]">{reto.nombre}</h3>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Dato label="Distancia" valor={reto.distancia} />
              <Dato label="Desnivel" valor={reto.desnivel} />
              <Dato label="Pendiente" valor={reto.pendiente} />
            </div>
          </div>
        </div>
      </Inclinacion>
    </Link>
  )
}

export default RetoCard
