import Contacto from './components/Contacto'
import Encabezado from './components/Encabezado'
import Experiencia from './components/Experiencia'
import Formacion from './components/Formacion'
import Habilidades from './components/Habilidades'
import Perfil from './components/Perfil'
import Pie from './components/Pie'
import Portada from './components/Portada'
import Proyecto from './components/Proyecto'
import { useRevelar } from './components/hooks'

export default function App() {
  useRevelar()
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-control focus:bg-white focus:px-4 focus:py-2 focus:text-acento focus:shadow-elevada">
        Saltar al contenido
      </a>
      <Encabezado />
      <main id="contenido">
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
