import { useRef, useState } from 'react'
import { GMAIL, persona } from '../contenido'
import { EnlaceExterno, Seccion } from './base'
import { IconoCopiar, IconoCorreo, IconoExterno, IconoGitHub } from './iconos'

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
  const secundario = 'inline-flex items-center gap-2 rounded-control min-h-11 border border-acento-borde bg-white px-4 py-2 font-medium text-tinta hover:border-acento hover:text-acento'
  return (
    <Seccion id="contacto" numero="06" etiqueta="Contacto" titulo="Contacto" fondo="acento" compacta>
      <div className="revelar max-w-2xl rounded-tarjeta border border-acento-borde bg-white p-5 shadow-elevada sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-sutil">Correo</p>
        <p className="mt-1.5 break-all text-base font-bold text-tinta min-[360px]:text-lg sm:text-2xl">
          <span ref={texto}>{persona.correo}</span>
        </p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <a href={`mailto:${persona.correo}`} className="inline-flex min-h-11 items-center gap-2 rounded-control bg-acento px-4 py-2 font-medium text-white shadow-tarjeta hover:bg-acento-oscuro">
            <IconoCorreo className="h-5 w-5" /> Escribir por correo
          </a>
          <button type="button" onClick={copiar} className={secundario}>
            <IconoCopiar className="h-5 w-5" /> Copiar correo
          </button>
          <EnlaceExterno href={GMAIL} className={secundario}>
            <IconoExterno className="h-5 w-5" /> Abrir en Gmail
          </EnlaceExterno>
        </div>
        <p aria-live="polite" role="status" className="mt-2 min-h-5 text-sm font-medium text-exito">{estado}</p>
        <p className="mt-2 border-t border-borde pt-3 text-texto">
          <EnlaceExterno href={persona.github} className="inline-flex min-h-11 items-center gap-2 font-medium text-acento underline underline-offset-4 hover:text-acento-oscuro">
            <IconoGitHub className="h-5 w-5" /> github.com/ajacomeh
          </EnlaceExterno>
        </p>
      </div>
    </Seccion>
  )
}
