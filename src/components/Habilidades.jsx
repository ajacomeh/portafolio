import { conocimientos } from '../contenido'
import { Seccion } from './base'
import { IconoBaseDatos, IconoCodigo, IconoDocumento, IconoHerramientas } from './iconos'

const ICONOS = [IconoCodigo, IconoBaseDatos, IconoHerramientas, IconoDocumento]

// Nombres de tecnologías que ya figuran en los textos: se resaltan con fuente monoespaciada sin cambiar el texto.
const TECNOLOGIAS = /\b(SQL Server|PostgreSQL|MySQL|MongoDB|SQL|Python|JavaScript|HTML|CSS|React|Django|Visual Studio Code|GitHub|Git|Docker|Figma|Microsoft Word|Excel|PowerPoint)\b/

function TextoResaltado({ texto }) {
  return texto.split(TECNOLOGIAS).map((parte, i) =>
    i % 2 ? <span key={i} className="font-mono text-[0.9em] font-medium text-tinta">{parte}</span> : parte)
}

export default function Habilidades() {
  return (
    <Seccion id="habilidades" numero="05" etiqueta="Habilidades" titulo="Habilidades">
      <h3 className="revelar font-mono text-sm uppercase tracking-[0.16em] text-sutil">Conocimientos técnicos</h3>
      <dl className="mt-6 grid gap-5 md:grid-cols-2">
        {conocimientos.map((c, i) => {
          const Icono = ICONOS[i]
          return (
            <div key={c.area} className="revelar vidrio brillo-borde rounded-tarjeta p-6 sm:p-7">
              <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-control border border-borde bg-linear-to-br from-acento/15 to-acento-2/15 text-acento">
                <Icono className="h-6 w-6" />
              </span>
              <dt className="mt-5 font-display text-lg font-semibold text-tinta">{c.area}</dt>
              <dd className="mt-2 leading-relaxed text-texto"><TextoResaltado texto={c.texto} /></dd>
            </div>
          )
        })}
      </dl>
    </Seccion>
  )
}
