import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from './App'
import { persona, proyecto } from './contenido'

describe('Portafolio', () => {
  it('muestra el nombre como único h1 y todas las secciones con su título', () => {
    render(<App />)
    const h1 = screen.getAllByRole('heading', { level: 1 })
    expect(h1).toHaveLength(1)
    expect(h1[0]).toHaveTextContent(persona.nombre)
    expect(screen.getByText(persona.titular)).toBeInTheDocument()
    for (const titulo of ['Proyecto destacado', 'Experiencia laboral', 'Formación académica', 'Habilidades', 'Contacto']) {
      expect(screen.getByRole('heading', { level: 2, name: titulo })).toBeInTheDocument()
    }
    expect(screen.getByRole('heading', { level: 3, name: 'BecaNexo' })).toBeInTheDocument()
    expect(screen.getByText(proyecto.contexto)).toBeInTheDocument()
  })

  it('el correo de contacto es un enlace mailto', () => {
    render(<App />)
    const contacto = within(document.getElementById('contacto'))
    expect(contacto.getByRole('link', { name: persona.correo })).toHaveAttribute('href', `mailto:${persona.correo}`)
    expect(screen.getByRole('link', { name: 'Escríbeme' })).toHaveAttribute('href', `mailto:${persona.correo}`)
  })

  it('los enlaces externos abren aparte con rel="noopener noreferrer" y apuntan a GitHub', () => {
    render(<App />)
    const externos = screen.getAllByRole('link').filter((a) => /^https?:/.test(a.getAttribute('href')))
    expect(externos.map((a) => a.getAttribute('href')).sort()).toEqual([persona.github, proyecto.repositorio].sort())
    for (const a of externos) {
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })

  it('los enlaces internos de la navegación apuntan a secciones existentes', () => {
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Secciones' })
    for (const a of within(nav).getAllByRole('link')) {
      const id = a.getAttribute('href').slice(1)
      expect(document.getElementById(id)).not.toBeNull()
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
