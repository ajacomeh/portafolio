import { persona } from '../contenido'
import { useDesplazada, useSeccionActiva } from './hooks'

const SECCIONES = [
  { id: 'perfil', titulo: 'Perfil' },
  { id: 'proyecto', titulo: 'Proyecto' },
  { id: 'experiencia', titulo: 'Experiencia' },
  { id: 'formacion', titulo: 'Formación' },
  { id: 'habilidades', titulo: 'Habilidades' },
  { id: 'contacto', titulo: 'Contacto' },
]
const IDS = SECCIONES.map((s) => s.id)

export default function Encabezado() {
  const activa = useSeccionActiva(IDS)
  const desplazada = useDesplazada()
  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur transition-[background-color,border-color,box-shadow] duration-200 ${desplazada ? 'border-borde bg-white/85 shadow-tarjeta' : 'border-transparent bg-white/70'}`}>
      <nav aria-label="Secciones" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
        <a href="#inicio" className="font-bold tracking-tight text-tinta">{persona.nombreCorto}</a>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          {SECCIONES.map((s) => {
            const esActiva = activa === s.id
            const contacto = s.id === 'contacto'
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={esActiva ? 'location' : undefined}
                  className={contacto
                    ? `rounded-control border px-3 py-1 font-medium ${esActiva ? 'border-acento bg-acento text-white' : 'border-acento-borde bg-acento-suave text-acento hover:border-acento'}`
                    : `border-b-2 py-1 ${esActiva ? 'border-acento font-semibold text-acento' : 'border-transparent text-texto hover:text-acento'}`}
                >
                  {s.titulo}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
