import { formacion } from '../contenido'
import { Seccion } from './base'
import { IconoGraduacion } from './iconos'

export default function Formacion() {
  return (
    <Seccion id="formacion" numero="04" etiqueta="Formación" titulo="Formación académica" fondo="alterno">
      <ul className="grid gap-5 md:grid-cols-2">
        {formacion.map((f) => {
          const enCurso = /En curso/.test(f.periodo)
          return (
            <li key={f.institucion} className="revelar vidrio brillo-borde flex flex-col rounded-tarjeta p-6 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control border border-borde bg-linear-to-br from-acento/15 to-acento-2/15 text-acento">
                  <IconoGraduacion className="h-6 w-6" />
                </span>
                {enCurso && (
                  <span className="shrink-0 rounded-full border border-exito/30 bg-exito/10 px-2.5 py-0.5 font-mono text-xs font-medium text-exito">En curso</span>
                )}
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-tinta">{f.institucion}</h3>
              <p className="mt-2 font-medium text-texto">{f.titulo}</p>
              <p className="mt-auto pt-4 font-mono text-xs text-sutil">{f.periodo}</p>
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}
