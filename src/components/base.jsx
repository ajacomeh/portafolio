import { useEffect, useState } from 'react'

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
export function Seccion({ id, numero, etiqueta, titulo, fondo = 'blanco', children }) {
  const fondos = { blanco: 'bg-white', alterno: 'bg-fondo-alt', acento: 'bg-acento-suave' }
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`scroll-mt-28 md:scroll-mt-22 ${fondos[fondo]} py-20 sm:py-24`}>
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

/** Sección visible mientras se hace scroll (IntersectionObserver); al final de la página marca la última. */
export function useSeccionActiva(ids) {
  const [activa, setActiva] = useState(null)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.IntersectionObserver === 'undefined') return undefined
    const visibles = new Map()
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

/** Verdadero cuando la página ya se desplazó (para el borde inferior de la barra). */
export function useDesplazada(umbral = 8) {
  const [desplazada, setDesplazada] = useState(false)
  useEffect(() => {
    const actualizar = () => setDesplazada(window.scrollY > umbral)
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => window.removeEventListener('scroll', actualizar)
  }, [umbral])
  return desplazada
}

/**
 * Aparición al hacer scroll para los elementos .revelar. Solo se activa si hay IntersectionObserver y el usuario
 * no reduce el movimiento: entonces marca <html> con .js-revelar (el CSS oculta solo bajo esa clase).
 */
export function useRevelar() {
  useEffect(() => {
    const reducido = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reducido || typeof window.IntersectionObserver === 'undefined') return undefined
    const raiz = document.documentElement
    const observador = new window.IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observador.unobserve(e.target)
        }
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    const elementos = [...document.querySelectorAll('.revelar')]
    // Lo que ya está en pantalla al cargar se muestra sin esperar.
    for (const el of elementos) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible')
      else observador.observe(el)
    }
    raiz.classList.add('js-revelar')
    return () => {
      observador.disconnect()
      raiz.classList.remove('js-revelar')
    }
  }, [])
}
