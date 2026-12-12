import { persona } from '../contenido'

export default function Pie() {
  return (
    <footer className="relative border-t border-borde py-10">
      <p className="mx-auto max-w-6xl px-5 text-center font-mono text-xs text-sutil sm:px-8">© 2026 {persona.nombre}</p>
    </footer>
  )
}
