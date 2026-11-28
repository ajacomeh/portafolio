import { conocimientos, habilidades } from '../contenido'
import { Seccion } from './base'
import { IconoBaseDatos, IconoCodigo, IconoDocumento, IconoHerramientas } from './iconos'

const ICONOS = [IconoCodigo, IconoBaseDatos, IconoHerramientas, IconoDocumento]

export default function Habilidades() {
  return (
    <Seccion id="habilidades" numero="05" etiqueta="Habilidades" titulo="Habilidades">
      <h3 className="revelar text-xl font-bold text-tinta">Conocimientos técnicos</h3>
      <dl className="mt-6 grid gap-6 md:grid-cols-2">
        {conocimientos.map((c, i) => {
          const Icono = ICONOS[i]
          return (
            <div key={c.area} className="revelar flex gap-4 rounded-tarjeta border border-borde bg-white p-6 shadow-tarjeta">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control bg-acento-suave text-acento">
                <Icono className="h-6 w-6" />
              </span>
              <div>
                <dt className="font-bold text-tinta">{c.area}</dt>
                <dd className="mt-1.5 leading-relaxed text-texto">{c.texto}</dd>
              </div>
            </div>
          )
        })}
      </dl>
      <h3 className="revelar mt-14 text-xl font-bold text-tinta">Habilidades profesionales</h3>
      <ul className="revelar mt-6 flex flex-wrap gap-2.5" aria-label="Habilidades profesionales">
        {/* Chips: el punto final de cada frase del CV no se muestra; el texto es el mismo. */}
        {habilidades.map((h) => (
          <li key={h} className="rounded-full border border-borde bg-fondo-alt px-4 py-2 text-sm font-medium text-tinta">{h.replace(/\.$/, '')}</li>
        ))}
      </ul>
    </Seccion>
  )
}
