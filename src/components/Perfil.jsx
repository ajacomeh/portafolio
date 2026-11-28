import { fichaPerfil, perfilResto } from '../contenido'
import { Seccion } from './base'

export default function Perfil() {
  return (
    <Seccion id="perfil" numero="01" etiqueta="Perfil" titulo="Perfil">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_20rem]">
        <p className="revelar max-w-prose text-lg leading-relaxed text-texto">{perfilResto}</p>
        <dl className="revelar rounded-tarjeta border border-borde bg-white p-6 shadow-tarjeta" aria-label="Datos del perfil">
          {fichaPerfil.map((f, i) => (
            <div key={f.dato} className={i ? 'mt-5 border-t border-borde pt-5' : ''}>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-sutil">{f.dato}</dt>
              <dd className="mt-1 font-medium text-tinta">{f.valor}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Seccion>
  )
}
