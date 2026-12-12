import { experiencia } from '../contenido'
import { Seccion } from './base'

export default function Experiencia() {
  return (
    <Seccion id="experiencia" numero="03" etiqueta="Experiencia" titulo="Experiencia laboral">
      <ol className="relative">
        {/* Línea vertical con degradado */}
        <span aria-hidden="true" className="linea-degradada absolute bottom-2 left-[7px] top-2 w-px sm:left-[9px]" />
        {experiencia.map((e) => {
          const actual = /Actualidad/.test(e.periodo)
          return (
            <li key={e.cargo} className="revelar relative pb-8 pl-9 last:pb-0 sm:pl-12">
              <span aria-hidden="true"
                className={`absolute left-0 top-7 h-[15px] w-[15px] rounded-full border-2 sm:h-[19px] sm:w-[19px] ${actual
                  ? 'pulso border-acento bg-acento shadow-[0_0_16px_var(--c-acento)]'
                  : 'border-acento-2 bg-fondo'}`} />
              <div className="vidrio brillo-borde rounded-tarjeta p-5 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="font-display text-xl font-semibold text-tinta">{e.cargo}</h3>
                      {actual && (
                        <span className="rounded-full border border-exito/30 bg-exito/10 px-2.5 py-0.5 font-mono text-xs font-medium text-exito">Actual</span>
                      )}
                    </div>
                    <p className="mt-1 font-medium text-acento">{e.lugar}</p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-sutil sm:mt-1.5 sm:max-w-[16rem] sm:text-right">{e.periodo}</p>
                </div>
                <ul className="mt-4 space-y-2 text-[0.95rem] leading-relaxed text-texto">
                  {e.tareas.map((t) => (
                    <li key={t} className="relative pl-5">
                      <span aria-hidden="true" className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-linear-to-r from-acento to-acento-2" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
