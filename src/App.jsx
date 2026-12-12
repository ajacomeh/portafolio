import { useRef } from 'react'
import Contacto from './components/Contacto'
import Encabezado from './components/Encabezado'
import Experiencia from './components/Experiencia'
import Formacion from './components/Formacion'
import Habilidades from './components/Habilidades'
import Perfil from './components/Perfil'
import Pie from './components/Pie'
import Portada from './components/Portada'
import Proyecto from './components/Proyecto'
import { useResplandorCursor, useRevelar } from './components/hooks'

export default function App() {
  useRevelar()
  const resplandor = useRef(null)
  useResplandorCursor(resplandor)
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-superficie-solida focus:px-4 focus:py-2 focus:text-acento focus:shadow-elevada">
        Saltar al contenido
      </a>
      <div ref={resplandor} aria-hidden="true" className="resplandor-cursor" />
      <Encabezado />
      <main id="contenido" className="relative">
        <Portada />
        <Perfil />
        <Proyecto />
        <Experiencia />
        <Formacion />
        <Habilidades />
        <Contacto />
      </main>
      <Pie />
    </>
  )
}
