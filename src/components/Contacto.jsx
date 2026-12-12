import { useRef, useState } from 'react'
import { GMAIL, invitacionContacto, persona, whatsapp } from '../contenido'
import { Seccion } from './base'
import { IconoCopiar, IconoCorreo, IconoExterno, IconoFlecha, IconoGitHub, IconoWhatsApp } from './iconos'

const GITHUB_VISIBLE = persona.github.replace(/^https?:\/\//, '')

/*
 * Tarjeta de contacto con «enlace estirado»: el ::after del enlace principal cubre toda la tarjeta, así que
 * cualquier punto de ella activa la acción. Las acciones secundarias son hermanas del enlace (nunca dentro de él)
 * y quedan por encima con z-10, de modo que no hay elementos interactivos anidados.
 */
function TarjetaContacto({ icono: Icono, etiqueta, dato, href, nombre, externo, destacada, children }) {
  const IconoAccion = externo ? IconoExterno : IconoFlecha
  return (
    <li className={`revelar vidrio brillo-borde group relative flex flex-col rounded-tarjeta p-5 sm:p-6 ${destacada ? 'lg:col-span-2' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-control border border-borde bg-linear-to-br from-acento/15 to-acento-2/15 text-acento">
            <Icono className="h-5 w-5" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-acento">{etiqueta}</p>
        </div>
        <a
          href={href}
          aria-label={nombre}
          {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-borde text-sutil transition-colors group-hover:border-acento group-hover:text-acento focus-visible:outline-none after:absolute after:inset-0 after:rounded-tarjeta after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-acento focus-visible:after:outline-solid"
        >
          <IconoAccion className="h-5 w-5 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5" />
        </a>
      </div>
      <p className="mt-5 font-display text-[clamp(1.05rem,0.9rem+0.7vw,1.375rem)] font-semibold leading-snug tracking-tight text-tinta [overflow-wrap:anywhere]">
        {dato}
      </p>
      {children}
    </li>
  )
}

export default function Contacto() {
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
  const secundaria = 'boton-secundario inline-flex min-h-11 items-center gap-2 rounded-control px-3.5 text-sm font-medium'
  return (
    <Seccion id="contacto" numero="06" etiqueta="Contacto" titulo="Contacto" entradilla={invitacionContacto} compacta lateral>
      <ul className="grid gap-4 sm:gap-5 lg:grid-cols-2" aria-label="Formas de contacto">
        <TarjetaContacto icono={IconoCorreo} etiqueta="Correo" destacada
          dato={<span ref={texto}>{persona.correo}</span>}
          href={`mailto:${persona.correo}`} nombre={`Escribir un correo a ${persona.correo}`}>
          {/* Acciones secundarias: hermanas del enlace principal y por encima de su área clicable. */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center gap-2">
            <button type="button" onClick={copiar} aria-label="Copiar correo" className={secundaria}>
              <IconoCopiar className="h-4 w-4" /> Copiar
            </button>
            <a href={GMAIL} target="_blank" rel="noopener noreferrer" className={secundaria}>
              <IconoExterno className="h-4 w-4" /> Abrir en Gmail<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
            <p aria-live="polite" role="status" className="min-h-5 font-mono text-xs text-exito sm:ml-2">{estado}</p>
          </div>
        </TarjetaContacto>
        <TarjetaContacto icono={IconoWhatsApp} etiqueta="WhatsApp" dato="Escríbeme por WhatsApp"
          href={whatsapp.enlace} nombre="Escribir por WhatsApp" externo />
        <TarjetaContacto icono={IconoGitHub} etiqueta="GitHub" dato={GITHUB_VISIBLE}
          href={persona.github} nombre="Ver perfil de GitHub" externo />
      </ul>
    </Seccion>
  )
}
