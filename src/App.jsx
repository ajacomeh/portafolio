import { useEffect, useRef, useState } from 'react'
import { conocimientos, datosRapidos, experiencia, formacion, habilidades, insignia, perfil, persona, proyecto, resumen } from './contenido'
import retratoWebp from './assets/retrato-480.webp'
import retratoJpg from './assets/retrato-480.jpg'
import capturaNotificaciones from './assets/becanexo-notificaciones.png'
import capturaSimilares from './assets/becanexo-becas-similares.png'
import capturaSugerencias from './assets/becanexo-sugerencias.png'

const SECCIONES = [
  { id: 'perfil', titulo: 'Perfil' },
  { id: 'proyecto', titulo: 'Proyecto' },
  { id: 'experiencia', titulo: 'Experiencia' },
  { id: 'formacion', titulo: 'Formación' },
  { id: 'habilidades', titulo: 'Habilidades' },
  { id: 'contacto', titulo: 'Contacto' },
]

export const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${persona.correo}`

const CAPTURAS = [
  { src: capturaNotificaciones, ancho: 1366, alto: 900, alt: 'Pantalla de notificaciones de BecaNexo para un postulante de prueba, con avisos de becas y la opción de avisos por correo.' },
  { src: capturaSimilares, ancho: 1152, alto: 816, alt: 'Sección «Becas similares» de BecaNexo, calculada con un modelo de IA local.' },
  { src: capturaSugerencias, ancho: 1050, alto: 502, alt: 'Bloque de sugerencias automáticas del panel de administración de BecaNexo: nivel de estudio, tipo de beca y posibles duplicados.' },
]

const ENLACE = 'font-medium text-blue-800 underline underline-offset-4 hover:text-blue-900'

function EnlaceExterno({ href, children, className = '', ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
      {!props['aria-label'] && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
    </a>
  )
}

function IconoGitHub({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={className} fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-28 border-t border-slate-200 py-14">
      <h2 id={`${id}-titulo`} className="text-2xl font-semibold tracking-tight text-slate-900">{titulo}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** Sección visible mientras se hace scroll (IntersectionObserver); sin el API (pruebas o navegadores antiguos) no marca ninguna. */
function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.IntersectionObserver === 'undefined') return undefined
    const visibles = new Map()
    // Al final de la página la última sección (Contacto) no puede subir más: se marca como activa.
    const alFinal = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
    const calcular = () => {
      if (alFinal()) return setActiva(ids.at(-1))
      const mejor = ids.map((id) => [id, visibles.get(id) || 0]).sort((a, b) => b[1] - a[1])[0]
      setActiva(mejor && mejor[1] > 0 ? mejor[0] : null)
    }
    const observador = new window.IntersectionObserver((entradas) => {
      for (const e of entradas) visibles.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
      calcular()
    }, { rootMargin: '-80px 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] })
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observador.observe(el)
    }
    window.addEventListener('scroll', calcular, { passive: true })
    return () => {
      observador.disconnect()
      window.removeEventListener('scroll', calcular)
    }
  }, [ids])
  return activa
}

const IDS = SECCIONES.map((s) => s.id)

function CopiarCorreo() {
  const [estado, setEstado] = useState('')
  const texto = useRef(null)
  async function copiar() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sin portapapeles')
      await navigator.clipboard.writeText(persona.correo)
      setEstado('Correo copiado')
    } catch {
      // Respaldo: selecciona el correo visible para copiarlo con Ctrl+C.
      const seleccion = window.getSelection?.()
      if (seleccion && texto.current) {
        const rango = document.createRange()
        rango.selectNodeContents(texto.current)
        seleccion.removeAllRanges()
        seleccion.addRange(rango)
        setEstado('Correo seleccionado: cópialo con Ctrl+C')
      }
    }
  }
  return (
    <>
      <p className="text-lg text-slate-800">
        Correo: <span ref={texto} className="font-semibold text-slate-900">{persona.correo}</span>
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={`mailto:${persona.correo}`} className="rounded-md bg-blue-800 px-5 py-2.5 font-medium text-white hover:bg-blue-900">Escribir por correo</a>
        <button type="button" onClick={copiar} className="rounded-md border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-800 hover:border-blue-800 hover:text-blue-800">
          Copiar correo
        </button>
        <EnlaceExterno href={GMAIL} className="rounded-md border border-slate-300 bg-white px-5 py-2.5 font-medium text-slate-800 hover:border-blue-800 hover:text-blue-800">
          Abrir en Gmail
        </EnlaceExterno>
      </div>
      <p aria-live="polite" role="status" className="mt-3 min-h-6 text-sm font-medium text-emerald-700">{estado}</p>
    </>
  )
}

export default function App() {
  const activa = useSeccionActiva(IDS)
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-blue-800 focus:shadow">
        Saltar al contenido
      </a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav aria-label="Secciones" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
          <a href="#inicio" className="font-semibold text-slate-900">{persona.nombreCorto}</a>
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {SECCIONES.map((s) => {
              const esActiva = activa === s.id
              const contacto = s.id === 'contacto'
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={esActiva ? 'location' : undefined}
                    className={contacto
                      ? `rounded-md border px-3 py-1 font-medium ${esActiva ? 'border-blue-800 bg-blue-800 text-white' : 'border-blue-200 bg-blue-50 text-blue-800 hover:border-blue-800'}`
                      : `py-1 ${esActiva ? 'font-semibold text-blue-800' : 'text-slate-700 hover:text-blue-800'}`}
                  >
                    {s.titulo}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main id="contenido">
        <section id="inicio" aria-labelledby="inicio-titulo" className="portada relative scroll-mt-28 overflow-hidden">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-14 sm:py-20 md:grid-cols-[1fr_auto] md:gap-16">
            <div className="entrada order-2 md:order-1">
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-sm font-medium text-emerald-800">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />
                {insignia}
              </p>
              <h1 id="inicio-titulo" className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">{persona.nombre}</h1>
              <p className="mt-4 text-lg font-semibold text-blue-800 sm:text-xl">{persona.titular}</p>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-slate-700">{resumen}</p>
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Datos rápidos">
                {datosRapidos.map((d) => (
                  <li key={d} className="rounded-md border border-slate-200 bg-white/80 px-3 py-1.5 text-sm text-slate-800">{d}</li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#contacto" className="rounded-md bg-blue-800 px-6 py-3 font-medium text-white shadow-sm hover:bg-blue-900">Contacto</a>
                <a href="#proyecto" className="rounded-md border border-slate-300 bg-white px-6 py-3 font-medium text-slate-800 hover:border-blue-800 hover:text-blue-800">Ver proyecto</a>
                <EnlaceExterno href={persona.github} aria-label="Perfil de GitHub de Aarón Jácome (se abre en una pestaña nueva)"
                  className="rounded-full p-2.5 text-slate-700 hover:bg-white hover:text-blue-800">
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
                className="h-36 w-36 rounded-full object-cover shadow-lg ring-8 ring-blue-100 ring-offset-4 ring-offset-white sm:h-48 sm:w-48 md:h-72 md:w-72"
              />
            </picture>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-5">
          <Seccion id="perfil" titulo="Perfil">
            {perfil.map((parrafo) => (
              <p key={parrafo.slice(0, 24)} className="mt-4 max-w-prose leading-relaxed text-slate-700 first:mt-0">{parrafo}</p>
            ))}
          </Seccion>

          <Seccion id="proyecto" titulo="Proyecto destacado">
            <article aria-labelledby="becanexo-titulo">
              <h3 id="becanexo-titulo" className="text-xl font-semibold text-slate-900">{proyecto.nombre}</h3>
              <p className="mt-1 text-sm font-medium text-slate-600">{proyecto.contexto}</p>
              <p className="mt-4 max-w-prose leading-relaxed text-slate-700">{proyecto.descripcion}</p>
              <h4 className="mt-6 text-sm font-semibold uppercase tracking-wide text-slate-600">Tecnologías y funciones</h4>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tecnologías y funciones de BecaNexo">
                {proyecto.tecnologias.map((t) => (
                  <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-800">{t}</li>
                ))}
              </ul>
              <p className="mt-6">
                <EnlaceExterno href={proyecto.repositorio} className={ENLACE}>Código fuente en GitHub</EnlaceExterno>
              </p>
              <ul className="mt-8 grid gap-6 md:grid-cols-2" aria-label="Capturas de BecaNexo">
                {CAPTURAS.map((c, i) => (
                  <li key={c.src} className={i === 0 ? 'md:col-span-2' : ''}>
                    <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                      <img src={c.src} alt={c.alt} width={c.ancho} height={c.alto} loading="lazy" decoding="async" className="h-auto w-full" />
                    </figure>
                  </li>
                ))}
              </ul>
            </article>
          </Seccion>

          <Seccion id="experiencia" titulo="Experiencia laboral">
            <ol className="space-y-8">
              {experiencia.map((e) => (
                <li key={e.cargo}>
                  <h3 className="text-lg font-semibold text-slate-900">{e.cargo}</h3>
                  <p className="text-slate-700">{e.lugar} · <span className="text-slate-600">{e.periodo}</span></p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
                    {e.tareas.map((t) => <li key={t}>{t}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </Seccion>

          <Seccion id="formacion" titulo="Formación académica">
            <ul className="space-y-5">
              {formacion.map((f) => (
                <li key={f.institucion}>
                  <h3 className="text-lg font-semibold text-slate-900">{f.institucion}</h3>
                  <p className="text-slate-700">{f.titulo} · <span className="text-slate-600">{f.periodo}</span></p>
                </li>
              ))}
            </ul>
          </Seccion>

          <Seccion id="habilidades" titulo="Habilidades">
            <h3 className="text-lg font-semibold text-slate-900">Conocimientos técnicos</h3>
            <dl className="mt-4 grid gap-5 md:grid-cols-2">
              {conocimientos.map((c) => (
                <div key={c.area} className="rounded-lg border border-slate-200 p-4">
                  <dt className="font-semibold text-slate-900">{c.area}</dt>
                  <dd className="mt-1 text-slate-700">{c.texto}</dd>
                </div>
              ))}
            </dl>
            <h3 className="mt-10 text-lg font-semibold text-slate-900">Habilidades profesionales</h3>
            <ul className="mt-4 grid list-disc gap-x-8 gap-y-1 pl-5 text-slate-700 md:grid-cols-2">
              {habilidades.map((h) => <li key={h}>{h}</li>)}
            </ul>
          </Seccion>

          <Seccion id="contacto" titulo="Contacto">
            <CopiarCorreo />
            <p className="mt-6 text-slate-700">
              GitHub: <EnlaceExterno href={persona.github} className={ENLACE}>github.com/ajacomeh</EnlaceExterno>
            </p>
          </Seccion>
        </div>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-600">
        <p>© 2026 {persona.nombre}</p>
      </footer>
    </>
  )
}
