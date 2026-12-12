// @vitest-environment node
/**
 * Prueba de humo del build: compila el sitio en una carpeta temporal y comprueba que el CSS resultante trae
 * lo esencial del diseño (paleta por tema, fuentes, tamaños de título y piezas visuales). Detecta un build
 * que salga «sin estilos» aunque las pruebas de componentes pasen.
 */
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'

const RAIZ = fileURLToPath(new URL('..', import.meta.url))
let salida, html, css, recursos

beforeAll(async () => {
  salida = mkdtempSync(join(tmpdir(), 'portafolio-build-'))
  await build({ root: RAIZ, logLevel: 'silent', build: { outDir: salida, emptyOutDir: true } })
  html = readFileSync(join(salida, 'index.html'), 'utf8')
  const hoja = html.match(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"/)?.[1]
  css = hoja ? readFileSync(join(salida, hoja), 'utf8') : ''
  recursos = readdirSync(join(salida, 'assets'))
}, 120_000)

afterAll(() => { if (salida) rmSync(salida, { recursive: true, force: true }) })

describe('Build de producción', () => {
  it('index.html enlaza la hoja de estilos y carga public/tema.js antes que la app', () => {
    expect(css.length).toBeGreaterThan(10_000)
    expect(html).toMatch(/<script src="\/tema\.js"><\/script>[\s\S]*<script type="module"/)
    expect(existsSync(join(salida, 'tema.js'))).toBe(true)
    expect(existsSync(join(salida, 'og-imagen.png'))).toBe(true)
  })

  it('el CSS define la paleta oscura por defecto y la clara bajo [data-tema=claro]', () => {
    expect(css).toMatch(/--c-fondo:\s*#0b0f1a/)
    expect(css).toMatch(/\[data-tema=["']?claro["']?\][^{]*\{[^}]*--c-fondo:\s*#f6f7fb/)
    expect(css).toMatch(/\.bg-fondo\{[^}]*var\(--c-fondo\)/)
  })

  it('las fuentes locales se empaquetan y las utilidades de títulos existen', () => {
    for (const fuente of ['inter-latin-var', 'space-grotesk-latin-var', 'jetbrains-mono-latin-var']) {
      expect(recursos.some((r) => r.startsWith(fuente) && r.endsWith('.woff2'))).toBe(true)
    }
    expect(css).toMatch(/@font-face\{[^}]*Space Grotesk/)
    expect(css).toMatch(/\.font-display\{[^}]*Space Grotesk/)
    for (const tamano of ['portada', 'seccion']) {
      expect(css).toMatch(new RegExp(`\\.text-${tamano}\\{[^}]*font-size:var\\(--text-${tamano}\\)`))
      expect(css).toMatch(new RegExp(`--text-${tamano}:\\s*clamp\\(`))
    }
  })

  it('el CSS trae las piezas visuales del diseño (cristal, degradados, botones)', () => {
    for (const clase of ['vidrio', 'brillo-borde', 'texto-degradado', 'boton-principal', 'boton-secundario', 'chip', 'malla-puntos']) {
      expect(css, `falta .${clase}`).toContain(`.${clase}`)
    }
  })
})
