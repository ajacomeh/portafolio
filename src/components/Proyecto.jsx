import { useRef, useState } from 'react'
import { proyecto } from '../contenido'
import { EnlaceExterno, Seccion } from './base'
import { IconoAmpliar, IconoGitHub } from './iconos'
import VisorCapturas from './VisorCapturas'
import { CAPTURAS } from '../capturas'

function Miniatura({ captura, indice, principal, onAbrir }) {
  return (
    <button
      type="button"
      onClick={(e) => onAbrir(indice, e.currentTarget)}
      className="group relative block h-full w-full overflow-hidden rounded-control border border-borde bg-superficie-solida text-left"
    >
      <img
        src={captura.src}
        alt={captura.alt}
        width={captura.ancho}
        height={captura.alto}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03] ${principal ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
      />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-fondo/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-borde bg-fondo/85 px-2.5 py-1 font-mono text-xs text-tinta backdrop-blur group-hover:text-acento">
        <IconoAmpliar className="h-3.5 w-3.5" /> Ampliar
      </span>
    </button>
  )
}

export default function Proyecto() {
  const [indice, setIndice] = useState(null)
  const origen = useRef(null)
  const abrir = (i, boton) => { origen.current = boton; setIndice(i) }
  const cerrar = () => {
    setIndice(null)
    // Devuelve el foco al elemento que abrió el visor.
    requestAnimationFrame(() => origen.current?.focus())
  }
  const tesela = 'revelar vidrio brillo-borde rounded-tarjeta'
  return (
    <Seccion id="proyecto" numero="02" etiqueta="Proyecto" titulo="Proyecto destacado" fondo="alterno">
      {/* Cuadrícula «bento»: teselas de distinto tamaño para la ficha, las tecnologías y las capturas. */}
      <article aria-labelledby="becanexo-titulo" className="grid gap-4 sm:gap-5 lg:grid-cols-12">
        <div className={`${tesela} flex flex-col p-6 sm:p-8 lg:col-span-5`}>
          <p aria-hidden="true" className="font-mono text-xs uppercase tracking-[0.16em] text-acento">{'// proyecto de titulación'}</p>
          <h3 id="becanexo-titulo" className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="texto-degradado">{proyecto.nombre}</span>
          </h3>
          <p className="mt-3 text-sm font-medium text-sutil">{proyecto.contexto}</p>
          <p className="mt-5 text-destacado text-texto">{proyecto.descripcion}</p>
          <div className="mt-auto pt-8">
            <EnlaceExterno href={proyecto.repositorio}
              className="boton-principal inline-flex min-h-12 items-center gap-2 rounded-control px-5 font-semibold">
              <IconoGitHub className="h-5 w-5" /> Ver código en GitHub
            </EnlaceExterno>
          </div>
        </div>

        <div className={`${tesela} p-3 sm:p-4 lg:col-span-7 lg:row-span-2`}>
          <ul className="grid h-full grid-cols-2 gap-3 sm:gap-4" aria-label="Capturas de BecaNexo">
            {CAPTURAS.map((c, i) => (
              <li key={c.src} className={i === 0 ? 'col-span-2' : ''}>
                <Miniatura captura={c} indice={i} principal={i === 0} onAbrir={abrir} />
              </li>
            ))}
          </ul>
        </div>

        <div className={`${tesela} p-6 sm:p-8 lg:col-span-5`}>
          <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-sutil">Tecnologías y funciones</h4>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tecnologías y funciones de BecaNexo">
            {proyecto.tecnologias.map((t) => (
              <li key={t} className="chip">{t}</li>
            ))}
          </ul>
          <p className="mt-6 font-mono text-xs text-sutil">Pulsa una captura para verla ampliada.</p>
        </div>
      </article>
      <VisorCapturas capturas={CAPTURAS} indice={indice} onCambiar={setIndice} onCerrar={cerrar} />
    </Seccion>
  )
}
