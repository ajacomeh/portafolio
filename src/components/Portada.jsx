import { datosRapidos, insignia, persona, resumen } from '../contenido'
import { EnlaceExterno } from './base'
import { IconoFlecha, IconoGitHub } from './iconos'
import retratoWebp from '../assets/retrato-480.webp'
import retratoJpg from '../assets/retrato-480.jpg'

export default function Portada() {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="relative isolate -mt-16 overflow-hidden">
      {/* La portada sube 64 px bajo la barra translúcida para que el fondo continúe detrás de ella. */}
      {/* Fondo: malla de puntos y dos manchas de luz que se desplazan despacio (solo CSS). */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="malla-puntos absolute inset-0" />
        <div className="orbe orbe-1" />
        <div className="orbe orbe-2" />
        {/* Fundido inferior para que los brillos no terminen en un corte. */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-fondo" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-24 pt-30 sm:px-8 sm:pt-36 md:grid-cols-[minmax(0,1fr)_auto] md:gap-14 md:pb-32 md:pt-40 lg:gap-20">
        <div className="entrada order-2 md:order-1">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-exito/30 bg-exito/10 px-3.5 py-1.5 text-sm font-medium text-exito">
            <span aria-hidden="true" className="pulso relative h-2 w-2 rounded-full bg-exito" />
            {insignia}
          </p>
          <h1 id="inicio-titulo" className="mt-6 font-display text-portada font-bold tracking-tight text-tinta">
            {persona.nombre}
          </h1>
          {/*
            El degradado va en un span en línea para que abarque solo el ancho del texto, no toda la columna.
            text-balance reparte las líneas en pantallas estrechas para que «|» no quede solo al inicio de una.
          */}
          <p className="mt-5 text-balance font-mono text-[0.95rem] sm:text-base">
            <span className="texto-degradado font-semibold">{persona.titular}</span>
          </p>
          <p className="mt-7 max-w-2xl text-destacado text-texto">{resumen}</p>
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Datos rápidos">
            {datosRapidos.map((d) => (
              <li key={d} className="chip">{d}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#proyecto" className="boton-principal inline-flex min-h-12 items-center gap-2 rounded-control px-6 font-semibold">
              Ver proyecto <IconoFlecha className="h-5 w-5" />
            </a>
            <a href="#contacto" className="boton-secundario inline-flex min-h-12 items-center rounded-control px-6 font-medium">Contacto</a>
            <EnlaceExterno href={persona.github} aria-label="Perfil de GitHub de Aarón Jácome (se abre en una pestaña nueva)"
              className="boton-secundario inline-flex h-12 w-12 items-center justify-center rounded-control">
              <IconoGitHub className="h-6 w-6" />
            </EnlaceExterno>
          </div>
        </div>

        <div className="entrada entrada-retardada relative order-1 justify-self-center md:order-2">
          {/* Halo y anillo en degradado alrededor del retrato */}
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-[radial-gradient(closest-side,var(--c-brillo),transparent)]" />
          <div aria-hidden="true" className="absolute -inset-5 rounded-full border border-dashed border-borde-fuerte" />
          <div className="relative rounded-full p-[3px]">
            <div aria-hidden="true" className="anillo-retrato absolute inset-0 rounded-full" />
            <picture className="relative block rounded-full bg-fondo p-1.5">
              <source type="image/webp" srcSet={retratoWebp} />
              <img
                src={retratoJpg}
                alt="Retrato de Aarón Jácome"
                width="480"
                height="480"
                decoding="async"
                className="h-40 w-40 rounded-full object-cover sm:h-52 sm:w-52 md:h-64 md:w-64 lg:h-80 lg:w-80"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  )
}
