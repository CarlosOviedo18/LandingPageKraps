import Aparecer from '@/components/Aparecer.jsx'

const beneficios = [
  { titulo: 'Primero en todo lo que venga', texto: 'Los fundadores tienen acceso antes que nadie a lo que siga de Kraps.' },
  { titulo: 'Numerado a mano', texto: 'Cada jersey lleva su tarjeta numerada a mano' },
  { titulo: 'Tu nombre en la página', texto: 'Aparece aquí, en el muro de fundadores.' },
]

function Benefits() {
  return (
    <section className="bg-fondo text-ink">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 pb-16 lg:gap-9 lg:px-10 lg:pb-[110px]">
        <Aparecer>
          <p className="text-xs leading-[1.4] font-bold uppercase tracking-[0.72px]">Lo que recibe un fundador</p>
        </Aparecer>
        <div className="flex flex-col lg:flex-row lg:gap-[30px]">
          {beneficios.map((b, i) => (
            <Aparecer
              key={b.titulo}
              delay={i * 0.1}
              className="flex flex-1 flex-col gap-2 border-t border-ink pt-5 pb-[22px] lg:gap-3.5 lg:pb-0"
            >
              <p className="text-xs leading-[1.4] uppercase tracking-[0.72px]">{String(i + 1).padStart(2, '0')}</p>
              <h3 className="text-2xl leading-[1.3] font-bold">{b.titulo}</h3>
              <p className="text-base leading-[1.7] tracking-[0.08px]">{b.texto}</p>
            </Aparecer>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Benefits
