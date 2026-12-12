import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { CAPTURAS } from './capturas'
import { GMAIL, invitacionContacto, perfil, perfilResto, persona, proyecto, resumen, whatsapp } from './contenido'

const portada = () => within(document.getElementById('inicio'))

describe('Portafolio', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('muestra «Aarón» con tilde como único h1 y todas las secciones con su título', () => {
    render(<App />)
    const h1 = screen.getAllByRole('heading', { level: 1 })
    expect(h1).toHaveLength(1)
    expect(h1[0]).toHaveTextContent('Aarón Josué Jácome Hernández')
    expect(document.body.textContent).not.toMatch(/Aaron(?!jacome)/)
    expect(screen.getByText(persona.titular)).toBeInTheDocument()
    for (const titulo of ['Perfil', 'Proyecto destacado', 'Experiencia laboral', 'Formación académica', 'Habilidades', 'Contacto']) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: 'BecaNexo' })).toBeInTheDocument()
    expect(screen.getByText(proyecto.contexto)).toBeInTheDocument()
  })

  it('la portada tiene la insignia, el resumen literal, los datos rápidos y ningún mailto', () => {
    render(<App />)
    const p = portada()
    expect(p.getByText('Disponible para oportunidades laborales')).toBeInTheDocument()
    expect(p.getByText(resumen)).toBeInTheDocument()
    for (const d of ['UNEMI · Octavo semestre', 'Python · JavaScript · React · Django', 'Proyecto de titulación: BecaNexo']) {
      expect(p.getByText(d)).toBeInTheDocument()
    }
    expect(document.getElementById('inicio').querySelector('a[href^="mailto:"]')).toBeNull()
  })

  it('el subtítulo de la portada muestra solo el titular de contenido.js, sin «>» ni cursor', () => {
    render(<App />)
    const texto = portada().getByText(persona.titular)
    const parrafo = texto.closest('p')
    expect(parrafo.textContent).toBe(persona.titular)
    expect(parrafo.textContent).not.toMatch(/^\s*>|[▍▌█_|]\s*$/)
    // Un único hijo (el texto con degradado): ningún adorno decorativo ni elemento animado.
    expect(parrafo.children).toHaveLength(1)
    expect(parrafo.querySelector('[aria-hidden="true"], [class*="animate"]')).toBeNull()
    expect(texto).toHaveClass('texto-degradado')
    expect(parrafo).toHaveClass('font-mono')
  })

  it('el botón «Contacto» lleva a #contacto (que existe) y «Ver proyecto» a #proyecto', () => {
    render(<App />)
    expect(portada().getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#contacto')
    expect(document.getElementById('contacto')).not.toBeNull()
    expect(portada().getByRole('link', { name: 'Ver proyecto' })).toHaveAttribute('href', '#proyecto')
    const github = portada().getByRole('link', { name: /Perfil de GitHub de Aarón Jácome/ })
    expect(github).toHaveAttribute('href', persona.github)
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('el menú termina en «Contacto» y todas sus anclas apuntan a secciones existentes', () => {
    render(<App />)
    const enlaces = within(screen.getByRole('navigation', { name: 'Secciones' })).getAllByRole('link')
    expect(enlaces.at(-1)).toHaveTextContent('Contacto')
    expect(enlaces[0]).toHaveTextContent('Aarón Jácome')
    for (const a of enlaces) {
      expect(document.getElementById(a.getAttribute('href').slice(1))).not.toBeNull()
    }
  })

  it('el perfil del CV aparece completo y sin repetirse entre la portada y «Perfil»', () => {
    render(<App />)
    const seccion = document.getElementById('perfil')
    // La portada lleva la primera frase y «Perfil» el resto literal del mismo párrafo.
    expect(resumen + ' ' + perfilResto).toBe(perfil[0])
    expect(within(seccion).getByText(perfilResto)).toBeInTheDocument()
    expect(seccion.textContent).not.toContain(resumen)
    // La disponibilidad va solo en la ficha lateral.
    expect(within(within(seccion).getByLabelText('Datos del perfil')).getByText(perfil[1])).toBeInTheDocument()
    const veces = (t) => document.body.textContent.split(t).length - 1
    expect(veces(resumen)).toBe(1)
    expect(veces(perfilResto)).toBe(1)
    expect(veces(perfil[1])).toBe(1)
  })

  it('las capturas abren un visor modal que se cierra con «Cerrar», Escape o clic fuera y devuelve el foco', async () => {
    render(<App />)
    const miniatura = screen.getByRole('button', { name: /Becas similares/ })
    const dialogo = document.querySelector('dialog')
    expect(dialogo.open).toBe(false)

    // «Cerrar»
    miniatura.focus()
    fireEvent.click(miniatura)
    expect(dialogo.open).toBe(true)
    const visor = within(screen.getByRole('dialog', { name: 'Captura 2 de 3' }))
    expect(visor.getByAltText(CAPTURAS[1].alt)).toBeInTheDocument()
    fireEvent.click(visor.getByRole('button', { name: 'Cerrar' }))
    expect(dialogo.open).toBe(false)
    await waitFor(() => expect(document.activeElement).toBe(miniatura))

    // Escape
    fireEvent.click(miniatura)
    expect(dialogo.open).toBe(true)
    fireEvent.keyDown(dialogo, { key: 'Escape' })
    expect(dialogo.open).toBe(false)
    await waitFor(() => expect(document.activeElement).toBe(miniatura))

    // Clic fuera de la imagen (sobre el propio <dialog>, que hace de fondo)
    fireEvent.click(miniatura)
    fireEvent.click(dialogo)
    expect(dialogo.open).toBe(false)
  })

  it('el visor pasa entre capturas con «Anterior»/«Siguiente» y con las flechas, dando la vuelta', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /notificaciones de BecaNexo/ }))
    const dialogo = document.querySelector('dialog')
    const titulo = () => screen.getByRole('dialog').querySelector('h2').textContent
    expect(titulo()).toBe('Captura 1 de 3')
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(titulo()).toBe('Captura 2 de 3')
    expect(within(dialogo).getByAltText(CAPTURAS[1].alt)).toBeInTheDocument()
    fireEvent.keyDown(dialogo, { key: 'ArrowRight' })
    expect(titulo()).toBe('Captura 3 de 3')
    fireEvent.keyDown(dialogo, { key: 'ArrowRight' })
    expect(titulo()).toBe('Captura 1 de 3')
    fireEvent.click(screen.getByRole('button', { name: 'Anterior' }))
    expect(titulo()).toBe('Captura 3 de 3')
    fireEvent.keyDown(dialogo, { key: 'ArrowLeft' })
    expect(titulo()).toBe('Captura 2 de 3')
  })

  it('Experiencia marca como «Actual» solo el trabajo vigente y Formación marca UNEMI «En curso»', () => {
    render(<App />)
    const exp = document.getElementById('experiencia')
    expect(within(exp).getAllByText('Actual')).toHaveLength(1)
    expect(within(exp).getByText('Actual').closest('li')).toHaveTextContent('Auxiliar de taller de línea blanca')
    const form = document.getElementById('formacion')
    expect(within(form).getAllByText('En curso')).toHaveLength(1)
    expect(within(form).getByText('En curso').closest('li')).toHaveTextContent('Universidad Estatal de Milagro (UNEMI)')
  })

  it('Contacto: tres tarjetas (correo, WhatsApp, GitHub) con la invitación y nombres accesibles claros', () => {
    render(<App />)
    const seccion = document.getElementById('contacto')
    const c = within(seccion)
    expect(c.getByText(invitacionContacto)).toBeInTheDocument()
    const tarjetas = within(c.getByRole('list', { name: 'Formas de contacto' })).getAllByRole('listitem')
    expect(tarjetas.map((t) => t.querySelector('p').textContent)).toEqual(['Correo', 'WhatsApp', 'GitHub'])
    expect(c.getByText(persona.correo)).toBeInTheDocument()
    expect(c.getByText('Escríbeme por WhatsApp')).toBeInTheDocument()
    expect(c.getByText('github.com/ajacomeh')).toBeInTheDocument()

    const correo = c.getByRole('link', { name: `Escribir un correo a ${persona.correo}` })
    expect(correo).toHaveAttribute('href', `mailto:${persona.correo}`)
    expect(correo).not.toHaveAttribute('target')

    const github = c.getByRole('link', { name: 'Ver perfil de GitHub' })
    expect(github).toHaveAttribute('href', persona.github)
    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', 'noopener noreferrer')

    const gmail = c.getByRole('link', { name: /Abrir en Gmail/ })
    expect(gmail).toHaveAttribute('href', GMAIL)
    expect(new URL(gmail.getAttribute('href')).searchParams.get('to')).toBe(persona.correo)
    expect(gmail).toHaveAttribute('target', '_blank')
    expect(gmail).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('Contacto: el orden de tabulación es correo, copiar, Gmail, WhatsApp y GitHub', () => {
    render(<App />)
    const enfocables = [...document.getElementById('contacto').querySelectorAll('a[href], button')]
    expect(enfocables.map((e) => e.getAttribute('aria-label') || e.textContent.trim())).toEqual([
      `Escribir un correo a ${persona.correo}`, 'Copiar correo', 'Abrir en Gmail (se abre en una pestaña nueva)',
      'Escribir por WhatsApp', 'Ver perfil de GitHub',
    ])
  })

  it('Contacto: no hay elementos interactivos anidados (el enlace de la tarjeta y las acciones son hermanos)', () => {
    render(<App />)
    for (const el of document.querySelectorAll('a, button')) {
      expect(el.querySelector('a, button, input, select, textarea, [tabindex]'), el.outerHTML.slice(0, 80)).toBeNull()
      expect(el.parentElement.closest('a, button'), el.outerHTML.slice(0, 80)).toBeNull()
    }
  })

  it('Contacto: «WhatsApp» abre wa.me con el número de Ecuador, en pestaña nueva y sin mostrar el número', () => {
    render(<App />)
    const enlace = within(document.getElementById('contacto')).getByRole('link', { name: 'Escribir por WhatsApp' })
    expect(enlace).toHaveAttribute('href', 'https://wa.me/593982049043')
    expect(enlace.getAttribute('href')).toBe(whatsapp.enlace)
    expect(enlace).toHaveAttribute('target', '_blank')
    expect(enlace).toHaveAttribute('rel', 'noopener noreferrer')
    // El número solo vive en el href: ni en el texto visible, ni en nombres accesibles, títulos o textos alternativos.
    const accesibles = [...document.querySelectorAll('[aria-label], [title], [alt], [aria-describedby]')]
      .map((e) => [e.getAttribute('aria-label'), e.getAttribute('title'), e.getAttribute('alt')].join(' ')).join(' ')
    for (const forma of [whatsapp.numero, '098 204 9043', '098-204-9043', '593982049043', '982049043']) {
      expect(document.body.textContent).not.toContain(forma)
      expect(accesibles).not.toContain(forma)
    }
    const conNumero = [...document.querySelectorAll('*')].filter((e) =>
      [...e.attributes].some((a) => a.value.includes('982049043')))
    expect(conNumero).toEqual([enlace])
  })

  it('«Copiar correo» copia el correo y anuncia «Correo copiado» en una región aria-live', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
    render(<App />)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Copiar correo' })) })
    expect(writeText).toHaveBeenCalledWith(persona.correo)
    const estado = screen.getByRole('status')
    expect(estado).toHaveAttribute('aria-live', 'polite')
    expect(estado).toHaveTextContent('Correo copiado')
  })

  it('sin API de portapapeles, «Copiar correo» selecciona el texto del correo', async () => {
    vi.stubGlobal('navigator', { ...navigator, clipboard: undefined })
    render(<App />)
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Copiar correo' })) })
    expect(window.getSelection().toString()).toBe(persona.correo)
    expect(screen.getByRole('status')).toHaveTextContent(/Correo seleccionado/)
  })

  it('los enlaces externos abren aparte con rel="noopener noreferrer"', () => {
    render(<App />)
    const externos = screen.getAllByRole('link').filter((a) => /^https?:/.test(a.getAttribute('href')))
    expect(new Set(externos.map((a) => a.getAttribute('href')))).toEqual(new Set([persona.github, proyecto.repositorio, GMAIL, whatsapp.enlace]))
    for (const a of externos) {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('todas las imágenes tienen texto alternativo; el retrato con el texto acordado', () => {
    render(<App />)
    for (const img of document.querySelectorAll('img')) {
      expect(img.getAttribute('alt')?.trim()).toBeTruthy()
    }
    const retrato = screen.getByAltText('Retrato de Aarón Jácome')
    expect(retrato).toHaveAttribute('decoding', 'async')
    for (const captura of screen.getAllByRole('img').filter((i) => i !== retrato)) {
      expect(captura).toHaveAttribute('loading', 'lazy')
    }
  })

  it('Habilidades muestra solo las 4 tarjetas de conocimientos técnicos, sin «Habilidades profesionales»', () => {
    render(<App />)
    const seccion = document.getElementById('habilidades')
    expect(within(seccion).getAllByRole('term')).toHaveLength(4)
    expect(document.body.textContent).not.toContain('Habilidades profesionales')
    expect(document.body.textContent).not.toContain('Atención al cliente y orientación comercial')
  })

  it('no publica teléfono, cédula ni dirección', () => {
    render(<App />)
    const texto = document.body.textContent
    expect(texto).not.toMatch(/\b09\d{8}\b/)
    expect(texto).not.toMatch(/\b\d{10}\b/)
    expect(texto).not.toMatch(/Guayaquil|Guayas, Ecuador/)
  })

  it('el botón de tema alterna entre oscuro (por defecto) y claro y recuerda la elección', () => {
    window.localStorage.clear()
    delete document.documentElement.dataset.tema
    render(<App />)
    const boton = screen.getByRole('button', { name: 'Cambiar a tema claro' })
    expect(document.documentElement.dataset.tema).toBeUndefined()
    fireEvent.click(boton)
    expect(document.documentElement.dataset.tema).toBe('claro')
    expect(window.localStorage.getItem('tema')).toBe('claro')
    fireEvent.click(screen.getByRole('button', { name: 'Cambiar a tema oscuro' }))
    expect(document.documentElement.dataset.tema).toBeUndefined()
    expect(window.localStorage.getItem('tema')).toBe('oscuro')
  })

  it('el menú móvil se abre y se cierra con su botón, con Escape y al elegir una sección', () => {
    render(<App />)
    const boton = screen.getByRole('button', { name: 'Abrir menú' })
    expect(boton).toHaveAttribute('aria-expanded', 'false')
    expect(document.getElementById(boton.getAttribute('aria-controls'))).not.toBeNull()
    fireEvent.click(boton)
    expect(boton).toHaveAttribute('aria-expanded', 'true')
    expect(boton).toHaveAccessibleName('Cerrar menú')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(boton).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(boton)
    fireEvent.click(within(screen.getByRole('navigation', { name: 'Secciones' })).getByRole('link', { name: 'Experiencia' }))
    expect(boton).toHaveAttribute('aria-expanded', 'false')
  })
})
