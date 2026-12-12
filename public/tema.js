// Aplica el tema guardado antes de pintar la página, para evitar un destello del tema contrario.
// Es un archivo aparte (no un script en línea) porque la CSP solo permite scripts del propio sitio.
try {
  if (window.localStorage.getItem('tema') === 'claro') {
    document.documentElement.dataset.tema = 'claro'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f6f7fb')
  }
} catch {
  // Sin acceso a localStorage: se queda el tema oscuro por defecto.
}
