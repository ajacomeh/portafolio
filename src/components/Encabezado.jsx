import { useEffect, useState } from 'react'
import { persona } from '../contenido'
import { useDesplazada, useSeccionActiva, useTema } from './hooks'
import { IconoCerrar, IconoLuna, IconoMenu, IconoSol } from './iconos'

const SECCIONES = [
  { id: 'perfil', titulo: 'Perfil' },
  { id: 'proyecto', titulo: 'Proyecto' },
  { id: 'experiencia', titulo: 'Experiencia' },
  { id: 'formacion', titulo: 'Formación' },
  { id: 'habilidades', titulo: 'Habilidades' },
  { id: 'contacto', titulo: 'Contacto' },
]
const IDS = SECCIONES.map((s) => s.id)

export default function Encabezado() {
  const activa = useSeccionActiva(IDS)
  const desplazada = useDesplazada()
  const [tema, alternarTema] = useTema()
  const [menuAbierto, setMenuAbierto] = useState(false)

  // El menú móvil se cierra con Escape.
  useEffect(() => {
    if (!menuAbierto) return undefined
    const alPulsar = (e) => { if (e.key === 'Escape') setMenuAbierto(false) }
    window.addEventListener('keydown', alPulsar)
    return () => window.removeEventListener('keydown', alPulsar)
  }, [menuAbierto])

  const claro = tema === 'claro'
  const botonIcono = 'inline-flex h-10 w-10 items-center justify-center rounded-control border border-borde text-texto transition-colors hover:border-acento hover:text-acento'
  return (
    <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${desplazada || menuAbierto ? 'border-borde bg-fondo/75 backdrop-blur-xl' : 'border-transparent bg-transparent'}`}>
      <nav aria-label="Secciones" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8">
        <a href="#inicio" className="group inline-flex min-h-10 items-center gap-2 font-display text-lg font-bold tracking-tight text-tinta">
          <span aria-hidden="true" className="font-mono text-acento transition-transform group-hover:-translate-x-0.5">&lt;</span>
          {persona.nombreCorto}
          <span aria-hidden="true" className="font-mono text-acento-2 transition-transform group-hover:translate-x-0.5">/&gt;</span>
        </a>
        <div className="flex items-center gap-2 md:order-last">
          <button type="button" onClick={alternarTema} className={botonIcono}
            aria-label={claro ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'} title={claro ? 'Tema oscuro' : 'Tema claro'}>
            {claro ? <IconoLuna className="h-5 w-5" /> : <IconoSol className="h-5 w-5" />}
          </button>
          <button type="button" onClick={() => setMenuAbierto((a) => !a)} className={`${botonIcono} md:hidden`}
            aria-expanded={menuAbierto} aria-controls="menu-secciones" aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}>
            {menuAbierto ? <IconoCerrar className="h-5 w-5" /> : <IconoMenu className="h-5 w-5" />}
          </button>
        </div>
        <ul id="menu-secciones"
          className={`${menuAbierto ? 'flex' : 'hidden'} w-full flex-col gap-1 pb-3 pt-3 md:ml-auto md:flex md:w-auto md:flex-row md:items-center md:gap-1 md:p-0`}>
          {SECCIONES.map((s) => {
            const esActiva = activa === s.id
            const contacto = s.id === 'contacto'
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setMenuAbierto(false)}
                  aria-current={esActiva ? 'location' : undefined}
                  className={contacto
                    ? `boton-principal mt-2 flex min-h-10 items-center justify-center rounded-control px-4 text-sm font-semibold md:ml-3 md:mt-0 ${esActiva ? 'ring-2 ring-acento/40 ring-offset-2 ring-offset-fondo' : ''}`
                    : `relative flex min-h-10 items-center rounded-control px-3 text-sm transition-colors ${esActiva ? 'font-medium text-tinta' : 'text-sutil hover:text-tinta'}`}
                >
                  {s.titulo}
                  {!contacto && (
                    <span aria-hidden="true"
                      className={`absolute bottom-1 left-3 h-0.5 rounded-full bg-linear-to-r from-acento to-acento-2 transition-all duration-300 ${esActiva ? 'w-5 opacity-100' : 'w-0 opacity-0'}`} />
                  )}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
