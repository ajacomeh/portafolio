import { useEffect, useState } from 'react'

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
        // También se muestra lo que ya quedó por encima de la pantalla (p. ej., tras saltar desde el menú).
        if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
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

/**
 * Tema guardado por el visitante. Solo «claro» y «oscuro» son válidos; cualquier otro valor (o ninguno)
 * se ignora y se usa el oscuro. La preferencia del sistema (prefers-color-scheme) no se tiene en cuenta.
 * Misma regla que public/tema.js, que lo aplica antes de pintar la página.
 */
export function leerTemaGuardado() {
  try {
    return window.localStorage.getItem('tema') === 'claro' ? 'claro' : 'oscuro'
  } catch {
    return 'oscuro'
  }
}

/**
 * Tema actual y función para alternarlo. El estado inicial sale de <html data-tema> (lo pone public/tema.js)
 * o, si ese script no se ejecutó, de localStorage. Solo se escribe en localStorage cuando el visitante pulsa
 * el botón: así una carga sin public/tema.js nunca borra una elección guardada.
 */
export function useTema() {
  const [tema, setTema] = useState(() =>
    document.documentElement.dataset.tema === 'claro' ? 'claro' : leerTemaGuardado())
  useEffect(() => {
    const raiz = document.documentElement
    if (tema === 'claro') raiz.dataset.tema = 'claro'
    else delete raiz.dataset.tema
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', tema === 'claro' ? '#f6f7fb' : '#0b0f1a')
  }, [tema])
  const alternar = () => {
    const nuevo = tema === 'claro' ? 'oscuro' : 'claro'
    setTema(nuevo)
    try {
      window.localStorage.setItem('tema', nuevo)
    } catch {
      // Sin localStorage: el tema solo dura esta visita.
    }
  }
  return [tema, alternar]
}

/**
 * Resplandor que sigue al puntero (elemento .resplandor-cursor). Solo con ratón y movimiento permitido;
 * actualiza dos variables CSS una vez por fotograma.
 */
export function useResplandorCursor(ref) {
  useEffect(() => {
    const el = ref.current
    const apto = window.matchMedia?.('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches
    if (!el || !apto) return undefined
    let fotograma = 0
    let x = 0
    let y = 0
    const mover = (e) => {
      x = e.clientX
      y = e.clientY
      if (fotograma) return
      fotograma = requestAnimationFrame(() => {
        el.style.setProperty('--cursor-x', `${x}px`)
        el.style.setProperty('--cursor-y', `${y}px`)
        fotograma = 0
      })
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mover)
      cancelAnimationFrame(fotograma)
    }
  }, [ref])
}
