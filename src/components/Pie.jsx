import { persona } from '../contenido'

export default function Pie() {
  return (
    <footer className="border-t border-borde bg-white py-8">
      <p className="mx-auto max-w-5xl px-5 text-center text-sm text-sutil">© 2026 {persona.nombre}</p>
    </footer>
  )
}
