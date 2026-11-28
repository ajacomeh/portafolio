import { useRef, useState } from 'react'
import { proyecto } from '../contenido'
import { EnlaceExterno, Seccion } from './base'
import { IconoAmpliar, IconoGitHub } from './iconos'
import VisorCapturas from './VisorCapturas'
import capturaNotificaciones from '../assets/becanexo-notificaciones.png'
import capturaSimilares from '../assets/becanexo-becas-similares.png'
import capturaSugerencias from '../assets/becanexo-sugerencias.png'

export const CAPTURAS = [
  { src: capturaNotificaciones, ancho: 1366, alto: 900, alt: 'Pantalla de notificaciones de BecaNexo para un postulante de prueba, con avisos de becas y la opción de avisos por correo.' },
  { src: capturaSimilares, ancho: 1152, alto: 816, alt: 'Sección «Becas similares» de BecaNexo, calculada con un modelo de IA local.' },
  { src: capturaSugerencias, ancho: 1050, alto: 502, alt: 'Bloque de sugerencias automáticas del panel de administración de BecaNexo: nivel de estudio, tipo de beca y posibles duplicados.' },
]

function Miniatura({ captura, indice, principal, onAbrir }) {
  return (
    <button
      type="button"
      onClick={(e) => onAbrir(indice, e.currentTarget)}
      className="group relative block w-full overflow-hidden rounded-control border border-borde bg-white text-left shadow-tarjeta hover:border-acento"
    >
      <img
        src={captura.src}
        alt={captura.alt}
        width={captura.ancho}
        height={captura.alto}
        loading="lazy"
        decoding="async"
        className={`w-full object-cover object-left-top ${principal ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
      />
      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-tinta shadow-tarjeta group-hover:text-acento">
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
  return (
    <Seccion id="proyecto" numero="02" etiqueta="Proyecto" titulo="Proyecto destacado" fondo="alterno">
      <article aria-labelledby="becanexo-titulo"
        className="revelar grid gap-10 rounded-tarjeta border border-borde bg-white p-6 shadow-elevada sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <h3 id="becanexo-titulo" className="text-2xl font-bold text-tinta">{proyecto.nombre}</h3>
          <p className="mt-2 text-sm font-medium text-sutil">{proyecto.contexto}</p>
          <p className="mt-5 leading-relaxed text-texto">{proyecto.descripcion}</p>
          <h4 className="mt-7 text-xs font-semibold uppercase tracking-[0.12em] text-sutil">Tecnologías y funciones</h4>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologías y funciones de BecaNexo">
            {proyecto.tecnologias.map((t) => (
              <li key={t} className="rounded-full border border-acento-borde bg-acento-suave px-3 py-1 text-sm font-medium text-acento-oscuro">{t}</li>
            ))}
          </ul>
          <EnlaceExterno href={proyecto.repositorio}
            className="mt-8 inline-flex items-center gap-2 rounded-control bg-acento px-5 py-3 font-medium text-white shadow-tarjeta hover:bg-acento-oscuro">
            <IconoGitHub className="h-5 w-5" /> Ver código en GitHub
          </EnlaceExterno>
        </div>
        <div>
          <ul className="grid grid-cols-2 gap-4" aria-label="Capturas de BecaNexo">
            {CAPTURAS.map((c, i) => (
              <li key={c.src} className={i === 0 ? 'col-span-2' : ''}>
                <Miniatura captura={c} indice={i} principal={i === 0} onAbrir={abrir} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-sutil">Pulsa una captura para verla ampliada.</p>
        </div>
      </article>
      <VisorCapturas capturas={CAPTURAS} indice={indice} onCambiar={setIndice} onCerrar={cerrar} />
    </Seccion>
  )
}
