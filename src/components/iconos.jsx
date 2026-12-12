// Iconos SVG propios (sin librerías). Decorativos: aria-hidden; el texto accesible lo pone el control que los contiene.
const base = { 'aria-hidden': true, focusable: 'false', viewBox: '0 0 24 24' }
const trazo = { ...base, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function IconoGitHub({ className }) {
  return (
    <svg {...base} className={className} fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function IconoCodigo({ className }) {
  return <svg {...trazo} className={className}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></svg>
}

export function IconoBaseDatos({ className }) {
  return (
    <svg {...trazo} className={className}>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6M5 11.5v7c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-7" />
    </svg>
  )
}

export function IconoHerramientas({ className }) {
  return (
    <svg {...trazo} className={className}>
      <path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-8 8-3-3 8-8 .7.3M9.3 14.7l-6 6M3 7l4-4 4 4-4 4z" />
    </svg>
  )
}

export function IconoDocumento({ className }) {
  return (
    <svg {...trazo} className={className}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6M9 9h2" />
    </svg>
  )
}

export function IconoCorreo({ className }) {
  return <svg {...trazo} className={className}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>
}

export function IconoCopiar({ className }) {
  return <svg {...trazo} className={className}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></svg>
}

export function IconoExterno({ className }) {
  return <svg {...trazo} className={className}><path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></svg>
}

export function IconoCerrar({ className }) {
  return <svg {...trazo} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
}

export function IconoAnterior({ className }) {
  return <svg {...trazo} className={className}><path d="m15 5-7 7 7 7" /></svg>
}

export function IconoSiguiente({ className }) {
  return <svg {...trazo} className={className}><path d="m9 5 7 7-7 7" /></svg>
}

export function IconoAmpliar({ className }) {
  return <svg {...trazo} className={className}><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></svg>
}

export function IconoSol({ className }) {
  return (
    <svg {...trazo} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function IconoLuna({ className }) {
  return <svg {...trazo} className={className}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
}

export function IconoMenu({ className }) {
  return <svg {...trazo} className={className}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
}

export function IconoFlecha({ className }) {
  return <svg {...trazo} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
}

export function IconoGraduacion({ className }) {
  return (
    <svg {...trazo} className={className}>
      <path d="m2 9 10-5 10 5-10 5z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
  )
}

export function IconoMaletin({ className }) {
  return (
    <svg {...trazo} className={className}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
    </svg>
  )
}

export function IconoWhatsApp({ className }) {
  return (
    <svg {...trazo} className={className}>
      <path d="M3.5 20.5 4.9 16.4A8.5 8.5 0 1 1 7.8 19.3Z" />
      <path d="M9.2 8.4c-.4 2.6 3.4 6.5 6.1 6.2l.9-1.3-1.9-1-.9.8c-.9-.4-2.1-1.6-2.5-2.5l.8-.9-1-1.9Z" />
    </svg>
  )
}
