import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import App, { GMAIL } from './App'
import { perfil, persona, proyecto, resumen } from './contenido'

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

  it('la sección «Perfil» contiene el párrafo literal del CV y la disponibilidad', () => {
    render(<App />)
    const seccion = within(document.getElementById('perfil'))
    for (const parrafo of perfil) expect(seccion.getByText(parrafo)).toBeInTheDocument()
  })

  it('Contacto: muestra el correo, «Escribir por correo» es mailto y Gmail lleva el destinatario correcto', () => {
    render(<App />)
    const c = within(document.getElementById('contacto'))
    expect(c.getByText(persona.correo)).toBeInTheDocument()
    expect(c.getByRole('link', { name: 'Escribir por correo' })).toHaveAttribute('href', `mailto:${persona.correo}`)
    const gmail = c.getByRole('link', { name: /Abrir en Gmail/ })
    expect(gmail).toHaveAttribute('href', GMAIL)
    expect(new URL(gmail.getAttribute('href')).searchParams.get('to')).toBe(persona.correo)
    expect(gmail).toHaveAttribute('target', '_blank')
    expect(gmail).toHaveAttribute('rel', 'noopener noreferrer')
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
    expect(new Set(externos.map((a) => a.getAttribute('href')))).toEqual(new Set([persona.github, proyecto.repositorio, GMAIL]))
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

  it('no publica teléfono, cédula ni dirección', () => {
    render(<App />)
    const texto = document.body.textContent
    expect(texto).not.toMatch(/\b09\d{8}\b/)
    expect(texto).not.toMatch(/\b\d{10}\b/)
    expect(texto).not.toMatch(/Guayaquil|Guayas, Ecuador/)
  })
})
