import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from './App'

// El script real que el navegador ejecuta en <head> antes de pintar la página.
const SCRIPT_TEMA = readFileSync(resolve(process.cwd(), 'public/tema.js'), 'utf8')
const ejecutarScriptTema = () => new Function(SCRIPT_TEMA)()
const raiz = () => document.documentElement

describe('Tema oscuro/claro', () => {
  beforeEach(() => {
    window.localStorage.clear()
    delete raiz().dataset.tema
    document.head.innerHTML = '<meta name="theme-color" content="#0b0f1a" />'
  })
  afterEach(() => window.localStorage.clear())

  it('(a) el botón cambia <html data-tema> al instante, lo guarda en localStorage y actualiza theme-color', () => {
    ejecutarScriptTema()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: 'Cambiar a tema claro' }))
    expect(raiz().getAttribute('data-tema')).toBe('claro')
    expect(window.localStorage.getItem('tema')).toBe('claro')
    expect(document.querySelector('meta[name="theme-color"]').getAttribute('content')).toBe('#f6f7fb')

    fireEvent.click(screen.getByRole('button', { name: 'Cambiar a tema oscuro' }))
    expect(raiz().hasAttribute('data-tema')).toBe(false)
    expect(window.localStorage.getItem('tema')).toBe('oscuro')
    expect(document.querySelector('meta[name="theme-color"]').getAttribute('content')).toBe('#0b0f1a')
  })

  it('(a) la elección «claro» guardada se aplica al cargar y el botón ofrece volver al oscuro', () => {
    window.localStorage.setItem('tema', 'claro')
    ejecutarScriptTema()
    expect(raiz().getAttribute('data-tema')).toBe('claro')
    render(<App />)
    expect(raiz().getAttribute('data-tema')).toBe('claro')
    expect(screen.getByRole('button', { name: 'Cambiar a tema oscuro' })).toBeInTheDocument()
  })

  it.each([null, 'oscuro', 'dark', 'light', 'CLARO', '', 'invalido-xyz'])(
    '(b) con el valor guardado %s se usa el tema oscuro y no se sobrescribe lo guardado al cargar',
    (valor) => {
      if (valor !== null) window.localStorage.setItem('tema', valor)
      ejecutarScriptTema()
      render(<App />)
      expect(raiz().hasAttribute('data-tema')).toBe(false)
      expect(screen.getByRole('button', { name: 'Cambiar a tema claro' })).toBeInTheDocument()
      expect(window.localStorage.getItem('tema')).toBe(valor)
    },
  )

  it('(b) la preferencia del sistema por el modo claro no cambia el tema por defecto', () => {
    const original = window.matchMedia
    window.matchMedia = (q) => ({ matches: /prefers-color-scheme:\s*light/.test(q), media: q, addEventListener() {}, removeEventListener() {} })
    try {
      ejecutarScriptTema()
      render(<App />)
      expect(raiz().hasAttribute('data-tema')).toBe(false)
    } finally {
      window.matchMedia = original
    }
  })

  it('si public/tema.js no llegó a ejecutarse, una elección «claro» guardada se respeta y no se pierde', () => {
    window.localStorage.setItem('tema', 'claro')
    render(<App />)
    expect(raiz().getAttribute('data-tema')).toBe('claro')
    expect(window.localStorage.getItem('tema')).toBe('claro')
  })
})
