import { Link } from 'react-router'
import ButtomBuy from '../../components/ButtomBuy.jsx'
import Aparecer from '@/components/Aparecer.jsx'
import Inclinacion from '@/components/Inclinacion.jsx'
import jersey from '../../assets/jersey-principal.jpeg'
import { total } from '../../data/compradores.js'

function Jersey() {
  return (
    <section id="jersey" className="bg-fondo text-ink">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pb-16 lg:flex-row lg:items-start lg:gap-[30px] lg:px-10 lg:pb-[110px]">
        {/* En móvil el título va arriba de la imagen */}
        <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] lg:hidden">El jersey</p>

        <Aparecer className="lg:flex-1">
          <Link to="/productos" className="group block">
            <Inclinacion grados={5}>
              <div className="relative flex h-[380px] items-center justify-center overflow-hidden bg-ivory transition-shadow duration-500 group-hover:shadow-[0_30px_70px_-30px_rgb(122_92_203_/_0.55)] lg:h-[760px]">
                <img
                  src={jersey}
                  alt="Jersey Drop #000"
                  className="h-auto w-[310px] max-w-[88%] transition-transform duration-700 ease-out group-hover:scale-[1.05] lg:w-[620px] lg:max-w-full"
                />
                <span className="absolute right-4 bottom-4 translate-y-2 bg-ink px-3 py-2 text-[11px] leading-[1.4] font-bold uppercase tracking-[0.66px] text-ivory opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  Ver detalles →
                </span>
              </div>
            </Inclinacion>
          </Link>
        </Aparecer>

        <div className="flex w-full shrink-0 flex-col justify-between self-stretch lg:w-[400px]">
          <p className="hidden text-xs leading-[1.4] font-bold uppercase tracking-[0.72px] lg:block">El jersey</p>

          <div className="flex flex-col gap-6 lg:gap-7">
            <Aparecer delay={0.1} className="flex flex-col gap-1.5 lg:gap-2">
              <p className="text-xs leading-[1.4] uppercase tracking-[0.72px]">Kraps</p>
              <h2 className="text-[32px] leading-[1.2] font-bold tracking-[-0.32px]">Jersey Drop #000</h2>
              <p className="text-2xl leading-[1.3] font-bold">₡36,500</p>
            </Aparecer>
            <Aparecer delay={0.2} className="flex flex-col gap-6 lg:gap-7">
              <p className="text-xs leading-[1.6] tracking-[0.12px]">
                Edición Fundadores · {total} numeradas · Tallas XS, S, M y S mujer
              </p>
              <ButtomBuy to="/productos" />
              <Link to="/productos" className="self-start text-xs leading-[1.4] uppercase tracking-[0.72px] underline transition-colors hover:text-morado">
                Ver detalles y tallas
              </Link>
            </Aparecer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Jersey
