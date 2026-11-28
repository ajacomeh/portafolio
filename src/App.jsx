import { conocimientos, experiencia, formacion, habilidades, perfil, persona, proyecto } from './contenido'
import retratoWebp from './assets/retrato-480.webp'
import retratoJpg from './assets/retrato-480.jpg'
import capturaNotificaciones from './assets/becanexo-notificaciones.png'
import capturaSimilares from './assets/becanexo-becas-similares.png'
import capturaSugerencias from './assets/becanexo-sugerencias.png'

const SECCIONES = [
  { id: 'proyecto', titulo: 'Proyecto' },
  { id: 'experiencia', titulo: 'Experiencia' },
  { id: 'formacion', titulo: 'Formación' },
  { id: 'habilidades', titulo: 'Habilidades' },
  { id: 'contacto', titulo: 'Contacto' },
]

const CAPTURAS = [
  { src: capturaNotificaciones, ancho: 1366, alto: 900, alt: 'Pantalla de notificaciones de BecaNexo para un postulante de prueba, con avisos de becas y la opción de avisos por correo.' },
  { src: capturaSimilares, ancho: 1152, alto: 816, alt: 'Sección «Becas similares» de BecaNexo, calculada con un modelo de IA local.' },
  { src: capturaSugerencias, ancho: 1050, alto: 502, alt: 'Bloque de sugerencias automáticas del panel de administración de BecaNexo: nivel de estudio, tipo de beca y posibles duplicados.' },
]

function EnlaceExterno({ href, children, className = '' }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  )
}

function Seccion({ id, titulo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 border-t border-slate-200 py-14">
      <h2 id={`${id}-titulo`} className="text-2xl font-semibold tracking-tight text-slate-900">{titulo}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-blue-800 focus:shadow">
        Saltar al contenido
      </a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <nav aria-label="Secciones" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
          <a href="#inicio" className="font-semibold text-slate-900">Aaron Jácome</a>
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {SECCIONES.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className="text-slate-700 hover:text-blue-800">{s.titulo}</a></li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="contenido" className="mx-auto max-w-5xl px-5">
        <section id="inicio" aria-labelledby="inicio-titulo" className="scroll-mt-20 py-14 sm:py-20">
          <div className="flex flex-col-reverse items-start gap-10 sm:flex-row sm:items-center">
            <div className="flex-1">
              <h1 id="inicio-titulo" className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{persona.nombre}</h1>
              <p className="mt-3 text-lg font-medium text-blue-800">{persona.titular}</p>
              {perfil.map((parrafo) => (
                <p key={parrafo.slice(0, 24)} className="mt-5 max-w-prose leading-relaxed text-slate-700">{parrafo}</p>
              ))}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${persona.correo}`} className="rounded-md bg-blue-800 px-5 py-2.5 font-medium text-white hover:bg-blue-900">Escríbeme</a>
                <a href="#proyecto" className="rounded-md border border-slate-300 px-5 py-2.5 font-medium text-slate-800 hover:border-blue-800 hover:text-blue-800">Ver proyecto</a>
              </div>
            </div>
            <picture className="shrink-0">
              <source type="image/webp" srcSet={retratoWebp} />
              <img
                src={retratoJpg}
                alt="Retrato de Aarón Jácome"
                width="480"
                height="480"
                decoding="async"
                className="h-40 w-40 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-slate-200 sm:h-56 sm:w-56"
              />
            </picture>
          </div>
        </section>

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
              <EnlaceExterno href={proyecto.repositorio} className="font-medium text-blue-800 underline underline-offset-4 hover:text-blue-900">
                Código fuente en GitHub
              </EnlaceExterno>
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
          <ul className="space-y-3 text-slate-700">
            <li>Correo: <a href={`mailto:${persona.correo}`} className="font-medium text-blue-800 underline underline-offset-4 hover:text-blue-900">{persona.correo}</a></li>
            <li>GitHub: <EnlaceExterno href={persona.github} className="font-medium text-blue-800 underline underline-offset-4 hover:text-blue-900">github.com/ajacomeh</EnlaceExterno></li>
          </ul>
        </Seccion>
      </main>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-600">
        <p>© 2026 {persona.nombre}</p>
      </footer>
    </>
  )
}
