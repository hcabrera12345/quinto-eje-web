// Portafolio de Quinto Eje: cursos realizados, fotos y artículos publicados.
// Para sumar algo nuevo, se agrega un elemento a la lista que corresponda (lo más reciente arriba).
// Fuentes: Cerebro\Quinto\00-Resumen.md (cursos y fechas) y las páginas de autor de cada medio (artículos).

// ── Cursos ────────────────────────────────────────────────────────────────
// fecha: texto libre para mostrar ('' si no se publica). fotos: claves de la lista `fotos`.
// abierto: true = inscripciones abiertas; false = anunciado, todavía sin fecha ni inscripción (lista de espera).
export const cursosProximos = [
  {
    titulo: 'IA Aplicada al Adulto Mayor · Nivel 1',
    portada: 'adulto-mayor',
    fecha: 'Febrero de 2027, día por confirmar',
    lugar: 'CIFTT – UAGRM, Santa Cruz',
    modalidad: 'Presencial',
    descripcion: 'Inteligencia artificial en el celular para la vida diaria, desde cero. Escríbanos y le avisamos cuando se confirme la fecha.',
    abierto: false,
  },
];

export const cursosRealizados = [
  {
    titulo: 'IA Aplicada al Adulto Mayor · Nivel 2',
    fecha: '12 de diciembre de 2026',
    lugar: 'CIFTT – UAGRM, Santa Cruz',
    modalidad: 'Presencial',
    descripcion: 'La continuación del Nivel 1: crear un asistente personalizado, documentos, listas y videos con inteligencia artificial, todo desde el celular. Jornada de 4 horas con certificado del CIFTT – UAGRM.',
    fotos: ['adulto-mayor-n2'],
  },
  {
    titulo: 'IA Aplicada al Adulto Mayor · 3.ª versión',
    fecha: '5 de diciembre de 2026',
    lugar: 'CIFTT – UAGRM, Santa Cruz',
    modalidad: 'Presencial',
    descripcion: 'Nivel 1: inteligencia artificial en el celular para la vida diaria, con acompañamiento uno a uno. Jornada de 4 horas con certificado del CIFTT – UAGRM.',
    fotos: ['adulto-mayor-v3'],
  },
  {
    titulo: 'IA Aplicada al Adulto Mayor · 2.ª versión',
    fecha: '7 de noviembre de 2026',
    lugar: 'CIFTT – UAGRM, Santa Cruz',
    modalidad: 'Presencial',
    descripcion: 'Inteligencia artificial en el celular para la vida diaria, con acompañamiento uno a uno. Jornada de 4 horas con certificado del CIFTT – UAGRM.',
    fotos: ['adulto-mayor-certificados'],
  },
  {
    titulo: 'Webinar «Vibe Coding: crea software con IA aunque no sepas programar»',
    portada: 'vibe-coding',
    fecha: '28 de octubre de 2026',
    lugar: 'Virtual',
    modalidad: 'Webinar',
    descripcion: 'Qué es el vibe coding, con qué herramientas se trabaja, una aplicación construida en vivo con IA y cómo verificar lo que la IA construye.',
    fotos: [],
  },
  {
    titulo: 'Webinar «Auditar la IA en Bolivia»',
    portada: 'auditar-ia',
    fecha: '30 de septiembre de 2026',
    lugar: 'Virtual',
    modalidad: 'Webinar',
    descripcion: 'Webinar gratuito: qué dice el proyecto de ley de IA (PL 178/2024-2025), cómo se audita la IA y una autoevaluación de 12 preguntas. Certificado del CIFTT – UAGRM.',
    fotos: [],
  },
  {
    titulo: 'IA para mandos medios · CBHE',
    portada: 'energia',
    fecha: '4 de agosto al 1 de septiembre de 2026',
    lugar: 'Cámara Boliviana de Hidrocarburos y Energía',
    modalidad: 'In company',
    descripcion: 'Inteligencia artificial aplicada a la gestión y la toma de decisiones de los mandos medios del sector.',
    fotos: [],
  },
  {
    titulo: 'Webinar «Docente 5.0: Aplicación de IA para el aula inteligente»',
    portada: 'docente',
    fecha: '22 de agosto de 2026',
    lugar: 'Virtual (Zoom)',
    modalidad: 'Webinar',
    descripcion: 'Webinar gratuito para educadores: materiales didácticos y actividades interactivas en minutos, gestión de clases y asistentes inteligentes para personalizar el aprendizaje. Certificado del CIFTT – UAGRM.',
    fotos: [],
  },
  {
    titulo: 'Webinar «Revolución IA: mitos y realidades de la IA en el trabajo»',
    portada: 'trabajo',
    fecha: '7 de agosto de 2026',
    lugar: 'Virtual',
    modalidad: 'Webinar',
    descripcion: '¿La inteligencia artificial se va a quedar con tu trabajo? Lo que dicen los datos, lo que dicen los líderes de la industria y lo que significa para el mercado laboral boliviano.',
    fotos: [],
  },
  {
    titulo: 'Webinar «La revolución de la IA en la educación»',
    portada: 'educacion',
    fecha: '30 de julio de 2026',
    lugar: 'Facebook Live',
    modalidad: 'Webinar',
    descripcion: 'Transmisión en vivo y gratuita sobre cómo la inteligencia artificial está transformando la educación para estudiantes y docentes, con datos reales y herramientas prácticas.',
    fotos: [],
  },
  {
    titulo: 'Webinar «Inteligencia artificial: el caso Bolivia»',
    portada: 'bolivia-lapaz',
    fecha: '23 de julio de 2026',
    lugar: 'Virtual (Zoom)',
    modalidad: 'Webinar',
    descripcion: 'Más allá del entusiasmo publicitario: brechas reales, oportunidades de aplicación técnica y lo que hay que saber para implementar inteligencia artificial en Bolivia.',
    fotos: [],
  },
  {
    titulo: 'IA Aplicada al Adulto Mayor · 1.ª versión',
    fecha: '18 de julio de 2026',
    lugar: 'CIFTT – UAGRM, Santa Cruz',
    modalidad: 'Primera edición',
    descripcion: 'Primera edición del curso de inteligencia artificial para adultos mayores, que dio origen a las versiones siguientes y al Nivel 2.',
    fotos: ['adulto-mayor-clase'],
  },
  {
    titulo: 'Python para análisis de datos · CBHE',
    portada: 'python',
    fecha: 'Marzo y abril de 2026',
    lugar: 'Cámara Boliviana de Hidrocarburos y Energía',
    modalidad: 'In company',
    descripcion: 'Python para analistas de datos del sector de hidrocarburos y energía: procesar, analizar y visualizar datos operativos reales.',
    fotos: [],
  },
  {
    titulo: 'Webinar «IA en Bolivia: impactos»',
    portada: 'bolivia-ciudad',
    fecha: '4 de marzo de 2026',
    lugar: 'Virtual',
    modalidad: 'Webinar',
    descripcion: 'Webinar gratuito sobre los impactos de la inteligencia artificial en Bolivia, con 366 personas inscritas.',
    inscritos: 366,
    fotos: [],
  },
];

// ── Portadas de tarjetas sin fotos propias ────────────────────────────────
// Imágenes de referencia de Unsplash (licencia libre de Unsplash), recortadas 16:10 y en WebP.
// Cuando un curso tenga fotos propias, se usan esas en lugar de la portada.
const U = (n, autor) => ({ src: `/img/temas/${n}.webp`, mini: `/img/temas/${n}-720.webp`, credito: `Foto de ${autor} en Unsplash` });
export const PORTADAS = {
  'jovenes-proximo': U('jovenes-proximo', 'Compare Fibre'),
  'jovenes-grupo': U('jovenes-grupo', 'Evan Marvell'),
  'adulto-mayor': U('adulto-mayor', 'Vitaly Gariev'),
  'auditar-ia': U('auditar-ia', 'Aideal Hwa'),
  docente: U('docente', 'Quilia'),
  educacion: U('educacion', 'RUT MIIT'),
  'bolivia-lapaz': U('bolivia-lapaz', 'Rodrigo Gonzalez'),
  'bolivia-ciudad': U('bolivia-ciudad', 'Milly Fernández Varela'),
  python: U('python', 'Chris Ried'),
  trabajo: U('trabajo', 'Annie Spratt'),
  'vibe-coding': U('vibe-coding', 'Christian Velitchkov'),
  energia: U('energia', 'ThisisEngineering'),
  'herramientas-ia': U('herramientas-ia', 'Jo Lin'),
  excel: U('excel', 'Gorilla ROI'),
  powerbi: U('powerbi', 'Luke Chesser'),
};

// ── Fotos ─────────────────────────────────────────────────────────────────
// Cada foto tiene dos tamaños: el original optimizado y una versión de 800 px para las miniaturas.
export const fotos = [
  {
    id: 'adulto-mayor-n2',
    src: '/img/cursos/adulto-mayor-n2.webp',
    mini: '/img/cursos/adulto-mayor-n2-800.webp',
    alt: 'Participantes del curso IA Aplicada al Adulto Mayor, Nivel 2, 12 de diciembre de 2026',
    curso: 'IA Aplicada al Adulto Mayor, Nivel 2',
    ancho: 1225, alto: 800,
  },
  {
    id: 'adulto-mayor-v3',
    src: '/img/cursos/adulto-mayor-v3.webp',
    mini: '/img/cursos/adulto-mayor-v3-800.webp',
    alt: 'Participantes del curso IA Aplicada al Adulto Mayor con sus certificados, 5 de diciembre de 2026',
    curso: 'IA Aplicada al Adulto Mayor',
    ancho: 1600, alto: 811,
  },
  {
    id: 'adulto-mayor-certificados',
    src: '/img/cursos/adulto-mayor-certificados.webp',
    mini: '/img/cursos/adulto-mayor-certificados-800.webp',
    alt: 'Participantes del curso IA Aplicada al Adulto Mayor con sus certificados',
    curso: 'IA Aplicada al Adulto Mayor',
    ancho: 1600, alto: 900,
  },
  {
    id: 'adulto-mayor-clase',
    src: '/img/cursos/adulto-mayor-clase.webp',
    mini: '/img/cursos/adulto-mayor-clase-800.webp',
    alt: 'Clase del curso IA Aplicada al Adulto Mayor en el CIFTT – UAGRM',
    curso: 'IA Aplicada al Adulto Mayor',
    ancho: 1200, alto: 630,
  },
];

// ── Artículos ─────────────────────────────────────────────────────────────
// Un artículo por tema; `medios` lista dónde salió (algunos con otro título).
// resumen: la entrada del propio artículo, tal como la publicó el medio.
export const articulos = [
  {
    titulo: 'Usar la IA más rápido no hace mejores tesis',
    fecha: '2026-12-12',
    tema: 'Educación',
    resumen: 'La inteligencia artificial puede hacernos más rápidos en lo que ya hacemos bien, pero no podrá sustituir los datos que necesitamos ni el pensamiento que no enseñamos.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/12/12/81451-usar-la-ia-mas-rapido-no-hace-mejores-tesis' },
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/12/usar-la-ia-mas-rapido-no-hace-mejores-tesis/' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/usar-la-ia-mas-rapido-no-hace-mejores-tesis/' },
      { nombre: 'Nueva Presencia', url: 'https://nuevapresencia.com/usar-la-ia-mas-rapido-no-hace-mejores-tesis/' },
    ],
  },
  {
    titulo: 'Nos hackearon sin inteligencia artificial',
    fecha: '2026-12-06',
    tema: 'Ciberseguridad',
    resumen: 'La inteligencia artificial no fue la culpable esta vez; sin embargo, la próxima ola de ataques sí llegará con IA, y será más rápida, más barata y más difícil de detectar. Todavía estamos a tiempo de cerrar las puertas.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/12/06/80261-nos-hackearon-sin-inteligencia-artificial' },
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/12/nos-hackearon-sin-inteligencia-artificial/' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/nos-hackearon-sin-inteligencia-artificial/' },
    ],
  },
  {
    titulo: 'La universidad de 2030 ya debería estar abriendo sus puertas',
    fecha: '2026-11-28',
    tema: 'Educación',
    resumen: 'Esa universidad no es ciencia ficción. La pregunta es si las universidades bolivianas decidirán construirla ahora o si dentro de cinco años lamentaremos haber formado una generación para un mundo que ya no existe.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/11/28/79239-la-universidad-de-2030-ya-deberia-estar-abriendo-sus-puertas' },
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/11/la-universidad-de-2030-ya-deberia-estar-abriendo-sus-puertas/' },
    ],
  },
  {
    titulo: 'Cuando la IA se equivoca, ¿quién paga la cuenta?',
    fecha: '2026-11-21',
    tema: 'Regulación',
    resumen: 'La regulación casi siempre llega después del primer gran problema. Bolivia tiene la oportunidad de hacer las cosas al revés: aprender de lo que hoy ocurre en Estados Unidos y en Europa, y anticiparse.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/11/21/78240-cuando-la-ia-se-equivoca-quien-paga-la-cuenta' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/cuando-la-ia-se-equivoca-quien-paga-la-cuenta/' },
    ],
  },
  {
    titulo: 'La inteligencia artificial como aliada financiera',
    fecha: '2026-07-26',
    tema: 'Finanzas',
    resumen: 'La IA no viene a reemplazar al ser humano ni a suplir nuestro criterio, sino a potenciarnos, acortar las brechas de conocimiento y darnos la fuerza necesaria para proteger nuestro bienestar.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/07/26/59794-la-inteligencia-artificial-como-aliada-financiera-estrategia-y-resultado-de-un-reclamo-exitoso' },
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/07/como-la-inteligencia-artificial-ayudo-a-ganar-un-reclamo-financiero/' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/la-inteligencia-artificial-como-aliada-financiera-una-experiencia-con-la-banca-y-un-reclamo-exitoso/' },
    ],
  },
  {
    titulo: 'Envejecer con dignidad: el inesperado aliado social de la inteligencia artificial',
    fecha: '2026-07-12',
    tema: 'Sociedad',
    resumen: 'Las herramientas de IA ya no pertenecen solo a los jóvenes nativos digitales; pertenecen a quienes tienen la sabiduría de toda una vida para saber exactamente qué preguntar.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/07/12/57673-envejecer-con-dignidad-el-inesperado-aliado-social-de-la-inteligencia-artificial' },
    ],
  },
  {
    titulo: 'La ilusión del aprendizaje: de Piaget a la IA',
    fecha: '2026-06-28',
    tema: 'Educación',
    resumen: 'El ser humano no aprende simplemente acumulando datos ni navegando de forma pasiva por internet.',
    medios: [
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/06/28/55411-la-ilusion-del-aprendizaje-de-piaget-a-la-ia' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/la-ilusion-del-aprendizaje-de-piaget-a-la-ia/' },
    ],
  },
  {
    titulo: 'La evolución de los paradigmas educativos: ¿cómo aprende el ser humano?',
    fecha: '2026-06-14',
    tema: 'Educación',
    coautor: 'Patricia Cadena',
    resumen: 'La evolución de los paradigmas educativos ratifica que el ser humano aprende construyendo activamente el conocimiento y atribuyendo sentido mediante su interacción con el entorno.',
    medios: [
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/06/la-evolucion-de-los-paradigmas-educativos-como-aprende-el-ser-humano/' },
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/06/14/52879-bolivia-tiene-que-avanzar-para-reducir-el-abismo-digital', tituloMedio: 'Bolivia tiene que avanzar para reducir el abismo digital' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/la-evolucion-de-los-paradigmas-educativos-como-aprende-el-ser-humano/' },
    ],
  },
  {
    titulo: '¡Urgente políticas educativas para el buen uso de la IA! Una propuesta',
    fecha: '2026-05-30',
    tema: 'Educación',
    resumen: 'La pregunta ya no es si la IA llegará a las aulas bolivianas. Ya llegó. La pregunta urgente es si llegaremos a tiempo para decidir cómo se usa.',
    medios: [
      { nombre: 'eju.tv', url: 'https://eju.tv/2026/05/urgente-politicas-educativas-para-el-buen-uso-de-la-ia-una-propuesta/' },
      { nombre: 'Visión 360', url: 'https://www.vision360.bo/noticias/2026/05/30/50563-los-retos-de-la-ia-en-la-educacion-boliviana', tituloMedio: 'Los retos de la IA en la educación boliviana' },
      { nombre: 'Asuntos Centrales', url: 'https://asuntoscentrales.com/urgente-politicas-educativas-para-el-buen-uso-de-la-ia-una-propuesta/' },
    ],
  },
];

export const formatearFecha = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return `${d} de ${meses[m - 1]} de ${a}`;
};
