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
 * Sección de la página: etiqueta técnica («01 / Perfil»), título h2, entradilla opcional y contenido.
 * Con lateral, desde 1024 px el encabezado va a la izquierda y el contenido a la derecha.
 * scroll-margin-top de 80 px: la barra fija mide ~64 px en todos los anchos.
 */
export function Seccion({ id, numero, etiqueta, titulo, entradilla, fondo = 'base', compacta = false, lateral = false, children }) {
  const fondos = { base: '', alterno: 'bg-fondo-alt/60', acento: '' }
  const relleno = compacta ? 'py-20 sm:py-24' : 'py-24 sm:py-32'
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`relative scroll-mt-20 ${fondos[fondo]} ${relleno}`}>
      {/* Separador superior con brillo en degradado */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 mx-auto h-px max-w-5xl bg-linear-to-r from-transparent via-borde-fuerte to-transparent" />
      <div className={`relative mx-auto max-w-6xl px-5 sm:px-8 ${lateral ? 'lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16' : ''}`}>
        <div className="revelar">
          <p className="flex items-center gap-3 font-mono text-sm text-sutil">
            <span className="text-acento">{numero}</span>
            <span aria-hidden="true" className="h-px w-10 bg-linear-to-r from-acento to-acento-2" />
            <span className="uppercase tracking-[0.18em]">{etiqueta}</span>
          </p>
          <h2 id={`${id}-titulo`} className="mt-4 font-display text-seccion font-bold tracking-tight text-tinta">{titulo}</h2>
          {entradilla && <p className="mt-6 max-w-xl text-destacado text-texto">{entradilla}</p>}
        </div>
        <div className={`mt-12 sm:mt-14 ${lateral ? 'lg:mt-0' : ''}`}>{children}</div>
      </div>
    </section>
  )
}
