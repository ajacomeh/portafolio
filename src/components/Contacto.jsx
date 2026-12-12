import { useRef, useState } from 'react'
import { GMAIL, persona, whatsapp } from '../contenido'
import { EnlaceExterno, Seccion } from './base'
import { IconoCopiar, IconoCorreo, IconoExterno, IconoGitHub, IconoWhatsApp } from './iconos'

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
  const secundario = 'boton-secundario inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control px-5 font-medium sm:w-auto'
  const principal = 'boton-principal inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-control px-5 font-semibold sm:w-auto'
  return (
    <Seccion id="contacto" numero="06" etiqueta="Contacto" titulo="Contacto" compacta>
      <div className="revelar vidrio relative max-w-3xl overflow-hidden rounded-tarjeta p-6 sm:p-10">
        {/* Brillo de fondo de la tarjeta */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(closest-side,var(--c-brillo-2),transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,var(--c-brillo),transparent)]" />
        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-acento">Correo</p>
          <p className="mt-2 break-all font-display text-lg font-bold tracking-tight text-tinta min-[360px]:text-xl sm:text-4xl">
            <span ref={texto}>{persona.correo}</span>
          </p>
          {/* Acciones principales (correo y WhatsApp) y, debajo, las secundarias. */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${persona.correo}`} className={principal}>
              <IconoCorreo className="h-5 w-5" /> Escribir por correo
            </a>
            <EnlaceExterno href={whatsapp.enlace} aria-label="Escribir por WhatsApp" className={principal}>
              <IconoWhatsApp className="h-5 w-5" /> WhatsApp
            </EnlaceExterno>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button type="button" onClick={copiar} className={secundario}>
              <IconoCopiar className="h-5 w-5" /> Copiar correo
            </button>
            <EnlaceExterno href={GMAIL} className={secundario}>
              <IconoExterno className="h-5 w-5" /> Abrir en Gmail
            </EnlaceExterno>
          </div>
          <p aria-live="polite" role="status" className="mt-3 min-h-5 font-mono text-sm text-exito">{estado}</p>
          <p className="mt-3 border-t border-borde pt-4 text-texto">
            <EnlaceExterno href={persona.github} className="inline-flex min-h-11 items-center gap-2 font-mono text-sm text-tinta underline decoration-acento/50 underline-offset-4 transition-colors hover:text-acento hover:decoration-acento">
              <IconoGitHub className="h-5 w-5" /> github.com/ajacomeh
            </EnlaceExterno>
          </p>
        </div>
      </div>
    </Seccion>
  )
}
