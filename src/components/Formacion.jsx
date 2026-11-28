import { formacion } from '../contenido'
import { Seccion } from './base'

export default function Formacion() {
  return (
    <Seccion id="formacion" numero="04" etiqueta="Formación" titulo="Formación académica" fondo="alterno">
      <ul className="grid gap-6 md:grid-cols-2">
        {formacion.map((f) => {
          const enCurso = /En curso/.test(f.periodo)
          return (
            <li key={f.institucion} className="revelar flex flex-col rounded-tarjeta border border-borde bg-white p-6 shadow-tarjeta">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-tinta">{f.institucion}</h3>
                {enCurso && (
                  <span className="shrink-0 rounded-full bg-exito-suave px-2.5 py-0.5 text-xs font-semibold text-exito">En curso</span>
                )}
              </div>
              <p className="mt-3 font-medium text-texto">{f.titulo}</p>
              <p className="mt-1 text-sm text-sutil">{f.periodo}</p>
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}
