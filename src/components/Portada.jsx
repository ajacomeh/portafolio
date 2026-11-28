import { datosRapidos, insignia, persona, resumen } from '../contenido'
import { EnlaceExterno } from './base'
import { IconoGitHub } from './iconos'
import retratoWebp from '../assets/retrato-480.webp'
import retratoJpg from '../assets/retrato-480.jpg'

export default function Portada() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="portada relative scroll-mt-28 overflow-hidden md:scroll-mt-22">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 sm:py-24 md:grid-cols-[1fr_auto] md:gap-16">
        <div className="entrada order-2 md:order-1">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-sm font-medium text-exito">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
            {insignia}
          </p>
          <h1 id="inicio-titulo" className="mt-5 text-4xl font-bold leading-tight tracking-tight text-tinta sm:text-5xl">{persona.nombre}</h1>
          <p className="mt-4 text-lg font-semibold text-acento sm:text-xl">{persona.titular}</p>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-texto">{resumen}</p>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label="Datos rápidos">
            {datosRapidos.map((d) => (
              <li key={d} className="rounded-control border border-borde bg-white/80 px-3 py-1.5 text-sm text-tinta">{d}</li>
            ))}
          </ul>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contacto" className="rounded-control bg-acento px-6 py-3 font-medium text-white shadow-tarjeta hover:bg-acento-oscuro">Contacto</a>
            <a href="#proyecto" className="rounded-control border border-borde bg-white px-6 py-3 font-medium text-tinta hover:border-acento hover:text-acento">Ver proyecto</a>
            <EnlaceExterno href={persona.github} aria-label="Perfil de GitHub de Aarón Jácome (se abre en una pestaña nueva)"
              className="rounded-full p-2.5 text-texto hover:bg-white hover:text-acento">
              <IconoGitHub className="h-7 w-7" />
            </EnlaceExterno>
          </div>
        </div>
        <picture className="entrada entrada-retardada order-1 justify-self-center md:order-2">
          <source type="image/webp" srcSet={retratoWebp} />
          <img
            src={retratoJpg}
            alt="Retrato de Aarón Jácome"
            width="480"
            height="480"
            decoding="async"
            className="h-36 w-36 rounded-full object-cover shadow-elevada ring-8 ring-acento-borde/60 ring-offset-4 ring-offset-white sm:h-48 sm:w-48 md:h-72 md:w-72"
          />
        </picture>
      </div>
    </section>
  )
}
