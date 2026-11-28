import { useEffect, useRef } from 'react'
import { IconoAnterior, IconoCerrar, IconoSiguiente } from './iconos'

/**
 * Captura ampliada en un <dialog> modal. Cierra con Escape, con «Cerrar» o al pulsar fuera de la imagen;
 * flechas izquierda/derecha (o «Anterior»/«Siguiente») para pasar entre capturas. Al cerrar, el foco vuelve
 * al elemento que lo abrió (lo gestiona quien lo usa a través de onCerrar).
 */
export default function VisorCapturas({ capturas, indice, onCambiar, onCerrar }) {
  const dialogo = useRef(null)
  const abierto = indice !== null

  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (abierto && !d.open) {
      if (typeof d.showModal === 'function') d.showModal()
      else d.setAttribute('open', '')
    } else if (!abierto && d.open) {
      if (typeof d.close === 'function') d.close()
      else d.removeAttribute('open')
    }
  }, [abierto])

  const total = capturas.length
  const anterior = () => onCambiar((indice - 1 + total) % total)
  const siguiente = () => onCambiar((indice + 1) % total)

  function alPulsarTecla(e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); anterior() }
    else if (e.key === 'ArrowRight') { e.preventDefault(); siguiente() }
    else if (e.key === 'Escape') { e.preventDefault(); onCerrar() }
  }

  const captura = abierto ? capturas[indice] : null
  const boton = 'inline-flex items-center gap-2 rounded-control border border-borde bg-white px-4 py-2 text-sm font-medium text-tinta hover:border-acento hover:text-acento'
  return (
    <dialog
      ref={dialogo}
      className="visor m-auto w-[min(96vw,72rem)] max-w-none rounded-tarjeta bg-transparent p-0 backdrop:bg-transparent"
      aria-labelledby="visor-titulo"
      onCancel={(e) => { e.preventDefault(); onCerrar() }}
      onKeyDown={alPulsarTecla}
      onClick={(e) => { if (e.target === dialogo.current) onCerrar() }}
    >
      {captura && (
        <div className="rounded-tarjeta bg-white p-4 shadow-elevada sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="visor-titulo" className="text-base font-semibold text-tinta">
              Captura {indice + 1} de {total}
            </h2>
            <button type="button" onClick={onCerrar} autoFocus className={boton}>
              <IconoCerrar className="h-4 w-4" /> Cerrar
            </button>
          </div>
          <img src={captura.src} alt={captura.alt} width={captura.ancho} height={captura.alto}
            className="mt-4 max-h-[70vh] w-full rounded-control border border-borde object-contain" />
          {/* Leyenda visible; ya la anuncia el alt de la imagen, por eso se oculta a lectores de pantalla. */}
          <p aria-hidden="true" className="mt-3 text-sm text-sutil">{captura.alt}</p>
          <div className="mt-4 flex justify-between gap-3">
            <button type="button" onClick={anterior} className={boton}><IconoAnterior className="h-4 w-4" /> Anterior</button>
            <button type="button" onClick={siguiente} className={boton}>Siguiente <IconoSiguiente className="h-4 w-4" /></button>
          </div>
        </div>
      )}
    </dialog>
  )
}
