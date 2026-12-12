// Contenido del portafolio: textos literales de la hoja de vida (confirmados por su autor el 28/11/2026).
// No incluir cédula, dirección, ciudad ni fecha de nacimiento. El teléfono solo va como enlace de WhatsApp
// y no se muestra escrito en pantalla (decisión de su autor, 11/12/2026).

export const persona = {
  nombre: 'Aarón Josué Jácome Hernández',
  nombreCorto: 'Aarón Jácome',
  titular: 'Estudiante de Ingeniería de Software | Perfil Tecnológico',
  correo: 'aronjacome2018@gmail.com',
  github: 'https://github.com/ajacomeh',
}

// WhatsApp: número de Ecuador en formato internacional para wa.me. El número no se muestra en pantalla.
export const whatsapp = {
  numero: '0982049043',
  enlace: 'https://wa.me/593982049043',
}

// Invitación de la sección Contacto.
export const invitacionContacto = '¿Tienes una oportunidad o quieres conversar sobre un proyecto? Escríbeme y te respondo lo antes posible.'

// Redacción de Gmail en la web, con el destinatario ya puesto.
export const GMAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${persona.correo}`

// Portada: primera frase literal del perfil del CV, insignia y datos rápidos (todo consta en el CV).
export const resumen = 'Estudiante de octavo semestre de Ingeniería de Software en la Universidad Estatal de Milagro (UNEMI), con conocimientos en programación, desarrollo web, bases de datos y herramientas ofimáticas.'
export const insignia = 'Disponible para oportunidades laborales'
export const datosRapidos = ['UNEMI · Octavo semestre', 'Python · JavaScript · React · Django', 'Proyecto de titulación: BecaNexo']

export const perfil = [
  'Estudiante de octavo semestre de Ingeniería de Software en la Universidad Estatal de Milagro (UNEMI), con conocimientos en programación, desarrollo web, bases de datos y herramientas ofimáticas. Cuenta con experiencia laboral en atención al cliente, ventas de accesorios tecnológicos, apoyo administrativo, organización documental y asistencia técnica en mantenimiento, instalación y reparación de equipos de línea blanca. Posee además experiencia en trabajos de elaboración y ensamblaje de maquetas. Se caracteriza por su capacidad de adaptación, responsabilidad, trabajo en equipo y disposición para aprender, con interés en desarrollarse profesionalmente en áreas tecnológicas, administrativas, comerciales y operativas.',
  'Disponibilidad para oportunidades laborales en áreas tecnológicas, administrativas, comerciales y operativas.',
]

// Sin repeticiones: la portada muestra la primera frase (resumen) y «Perfil» el resto literal del mismo párrafo;
// la disponibilidad va en la ficha lateral de «Perfil».
export const perfilResto = perfil[0].slice(resumen.length).trim()
export const fichaPerfil = [
  { dato: 'Universidad', valor: 'Universidad Estatal de Milagro (UNEMI)' },
  { dato: 'Carrera', valor: 'Ingeniería de Software · Octavo semestre' },
  { dato: 'Enfoque', valor: 'Programación, desarrollo web y bases de datos' },
  { dato: 'Disponibilidad', valor: perfil[1] },
]

export const formacion = [
  { institucion: 'Universidad Estatal de Milagro (UNEMI)', titulo: 'Ingeniería de Software · Octavo semestre', periodo: 'En curso (inicio 2023)' },
  { institucion: 'Unidad Educativa Fiscal Francisco de Orellana', titulo: 'Bachiller en Informática', periodo: 'Marzo 2022' },
]

export const experiencia = [
  {
    cargo: 'Auxiliar de taller de línea blanca',
    lugar: 'Taller de Línea Blanca',
    periodo: 'Octubre 2024 – Actualidad (fines de semana)',
    tareas: [
      'Apoyo en actividades de diagnóstico, reparación y mantenimiento de equipos de línea blanca.',
      'Asistencia en la instalación y revisión de aires acondicionados, refrigeradores, lavadoras, cocinas y otros electrodomésticos.',
      'Colaboración en actividades técnicas y operativas según los requerimientos del taller.',
    ],
  },
  {
    cargo: 'Auxiliar de elaboración de maquetas',
    lugar: 'Maquetas Maby',
    periodo: 'Contrataciones temporales: 2022, 2023 y 2024',
    tareas: [
      'Apoyo en la elaboración y ensamblaje de maquetas arquitectónicas y representaciones a escala.',
      'Colaboración en acabados, detalles finales y montaje de maquetas de gran formato.',
      'Manipulación y preparación de materiales como MDF y otros componentes utilizados en la construcción de maquetas.',
    ],
  },
  {
    cargo: 'Vendedor atención al cliente',
    lugar: 'Kanae Store – Accesorios Electrónicos',
    periodo: 'Junio 2023 – Enero 2024',
    tareas: [
      'Atención y asesoramiento a clientes en la selección de accesorios electrónicos y tecnológicos.',
      'Orientación sobre las características, funcionalidades y compatibilidad de los productos disponibles.',
    ],
  },
  {
    cargo: 'Auxiliar de secretaría (pasantías)',
    lugar: 'Colegio de Médicos del Guayas',
    periodo: 'Octubre – Noviembre 2021',
    tareas: [
      'Apoyo en actividades administrativas y tareas generales de secretaría.',
      'Elaboración y gestión de cartas y documentos mediante Microsoft Word.',
      'Colaboración en el envío de correspondencia y otras actividades del área.',
    ],
  },
]

export const conocimientos = [
  { area: 'Programación y desarrollo web', texto: 'Conocimientos intermedios en Python, JavaScript, HTML, CSS, React y Django. Desarrollo de aplicaciones web y aplicación de principios de programación orientada a objetos.' },
  { area: 'Bases de datos', texto: 'Manejo intermedio de SQL y sistemas gestores como PostgreSQL, MySQL, SQL Server y MongoDB. Conocimientos en modelado de datos, consultas, relaciones entre entidades y operaciones CRUD.' },
  { area: 'Herramientas de desarrollo', texto: 'Manejo de Visual Studio Code, Git, GitHub y Docker para el desarrollo, organización y gestión de proyectos de software. Conocimientos en diseño y prototipado de interfaces mediante Figma.' },
  { area: 'Ofimática y herramientas digitales', texto: 'Manejo intermedio de Microsoft Word, Excel y PowerPoint, con conocimientos en elaboración de documentos, organización de información, gestión de archivos digitales y herramientas de diseño y edición digital.' },
]

export const proyecto = {
  nombre: 'BecaNexo',
  contexto: 'Proyecto de titulación, Universidad Estatal de Milagro (UNEMI), Ingeniería de Software.',
  descripcion: 'Plataforma web que reúne convocatorias de becas para ciudadanos ecuatorianos y las recomienda según el perfil académico declarado.',
  tecnologias: ['Django REST Framework', 'PostgreSQL', 'React con Vite', 'Rastreo automatizado de convocatorias', 'Recomendaciones con un modelo local de IA', 'Avisos por correo'],
  repositorio: 'https://github.com/ajacomeh/BecaNexo',
}
