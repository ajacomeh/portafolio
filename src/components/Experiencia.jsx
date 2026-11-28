import { experiencia } from '../contenido'
import { Seccion } from './base'

export default function Experiencia() {
  return (
    <Seccion id="experiencia" numero="03" etiqueta="Experiencia" titulo="Experiencia laboral">
      <ol className="relative ml-2 border-l-2 border-acento-borde sm:ml-3">
        {experiencia.map((e) => {
          const actual = /Actualidad/.test(e.periodo)
          return (
            <li key={e.cargo} className="revelar relative pb-10 pl-7 last:pb-0 sm:pl-9">
              <span aria-hidden="true"
                className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-white ring-2 ${actual ? 'bg-acento ring-acento' : 'bg-white ring-acento-borde'}`} />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold text-tinta">{e.cargo}</h3>
                {actual && (
                  <span className="rounded-full bg-exito-suave px-2.5 py-0.5 text-xs font-semibold text-exito">Actual</span>
                )}
              </div>
              <p className="mt-1 text-sm text-sutil">
                <span className="font-medium text-texto">{e.lugar}</span> · {e.periodo}
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-[0.95rem] leading-snug text-texto marker:text-acento-borde">
                {e.tareas.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
