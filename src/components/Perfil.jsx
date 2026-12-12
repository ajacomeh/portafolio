import { fichaPerfil, perfilResto } from '../contenido'
import { Seccion } from './base'

export default function Perfil() {
  return (
    <Seccion id="perfil" numero="01" etiqueta="Perfil" titulo="Perfil">
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
        <p className="revelar max-w-prose text-destacado text-texto">{perfilResto}</p>
        <dl className="revelar vidrio brillo-borde rounded-tarjeta p-6 sm:p-7" aria-label="Datos del perfil">
          {fichaPerfil.map((f, i) => (
            <div key={f.dato} className={i ? 'mt-5 border-t border-borde pt-5' : ''}>
              <dt className="font-mono text-xs uppercase tracking-[0.16em] text-acento">{f.dato}</dt>
              <dd className="mt-1.5 font-medium leading-snug text-tinta">{f.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Seccion>
  )
}
