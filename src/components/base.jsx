/** Enlace a otro sitio: siempre en pestaña nueva y con rel="noopener noreferrer". */
export function EnlaceExterno({ href, children, className = '', ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
      {!props['aria-label'] && <span className="sr-only"> (se abre en una pestaña nueva)</span>}
    </a>
  )
}

/**
 * Sección de la página con fondo alterno, etiqueta superior («01 · Perfil»), marca de acento y título h2.
 * scroll-margin-top: 112 px en móvil (barra de ~101 px) y 88 px desde md (barra de ~57 px).
 */
export function Seccion({ id, numero, etiqueta, titulo, fondo = 'blanco', compacta = false, children }) {
  const fondos = { blanco: 'bg-white', alterno: 'bg-fondo-alt', acento: 'bg-acento-suave' }
  const relleno = compacta ? 'py-14 sm:py-16' : 'py-20 sm:py-24'
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-28 md:scroll-mt-14 ${fondos[fondo]} ${relleno}`}>
      <div className="mx-auto max-w-5xl px-5">
        <div className="revelar">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em] text-acento">
            <span aria-hidden="true" className="h-0.5 w-8 rounded-full bg-acento" />
            <span>{numero} · {etiqueta}</span>
          </p>
          <h2 id={`${id}-titulo`} className="mt-3 text-3xl font-bold tracking-tight text-tinta sm:text-4xl">{titulo}</h2>
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}
