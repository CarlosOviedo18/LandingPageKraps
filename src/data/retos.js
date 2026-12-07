// ─────────────────────────────────────────────────────────────
// RETOS
// estado: 'activo' | 'cerrado' | 'proximo'
// Para anunciar un reto nuevo: cambia su estado a 'activo' y llena sus datos.
// top5: cada fila es { usuario: '@usuario', tiempo: 'mm:ss' } (o 'h:mm:ss'); null = puesto libre
// cierreFecha: fecha real del cierre (activa la cuenta regresiva). null = muestra el texto de "cierre".
// perfil: altitudes (m) del segmento de inicio a fin, a distancias iguales. Se dibuja solo.
// ─────────────────────────────────────────────────────────────
export const retos = [
  {
    slug: 'ataque-a-grecia',
    numero: 1,
    nombre: 'Ataque a Grecia',
    ruta: 'Tacares → Grecia',
    estrellas: 2,
    categoria: 'Segmento competitivo',
    estado: 'activo',
    juntada: 'Jueves 10 de diciembre · 6:30 a. m.',
    cierre: 'Lunes 14 de diciembre · 11:59 p. m.',
    cierreFecha: new Date('2026-12-14T23:59:00-06:00'), // null = sin cuenta regresiva, muestra el texto de "cierre"
    segmento: '[segmento de Strava]',
    premio: 'Jersey del Drop 00 + Kraps Star',
    // Datos del segmento (EJEMPLO, cámbialos por los reales de Strava)
    distancia: '6,2 km',
    desnivel: '+180 m',
    pendiente: '2,9 %',
    perfil: [820, 826, 831, 829, 840, 852, 858, 866, 879, 884, 893, 905, 912, 925, 931, 944, 958, 966, 979, 1000],
    hashtag: '#[hashtag]',
    formulario: 'https://forms.gle/XAT3xHihDsHDPnk38',
    instagram: 'https://www.instagram.com/kraps.bike/',
    top5: [
      { usuario: '@usuario', tiempo: '00:00' },
      { usuario: '@usuario', tiempo: '00:00' },
      { usuario: '@usuario', tiempo: '00:00' },
      { usuario: '@usuario', tiempo: '00:00' },
      { usuario: '@usuario', tiempo: '00:00' },
    ],
    comoFunciona: [
      'Juntada: salimos todos juntos desde Tacares y es carrera hasta Grecia. Arriba hay fruta, podio y el primer líder.',
      'Después, 4 días para que cualquiera intente bajar ese tiempo.',
      'Al cierre, el mejor tiempo gana.',
    ],
    reglas: [
      'Segmento oficial entre la juntada y el cierre.',
      'Actividad pública en Strava, con GPS.',
      'Historia con la captura del tiempo, etiquetando a @kraps con #[hashtag]. Sin historia, no cuenta.',
      'Sin bici eléctrica. Casco. Se respeta el tráfico.',
      'Bajo tu propia responsabilidad.',
    ],
  },
  { slug: 'reto-02', numero: 2, estado: 'proximo' },
  { slug: 'reto-03', numero: 3, estado: 'proximo' },
]

// ─────────────────────────────────────────────────────────────
// KRAPS STARS — una entrada por cada ganador de reto.
// kom: true → además rompió el récord del segmento (KOM/QOM) y su estrella se vuelve LEYENDA.
// ─────────────────────────────────────────────────────────────
export const stars = [
  {
    numero: 1,
    reto: 'ataque-a-grecia',
    nombre: '[NOMBRE]',
    tiempo: '00:00',
    instagram: '@instagram',
    kom: true, // EJEMPLO para ver cómo se ve una leyenda; ponlo en false si no hizo KOM
  },
]

// Cuántos espacios mostrar en el salón (los que faltan salen como "Lugar libre")
export const ESPACIOS_STARS = 4

export const reglasGenerales = [
  'Seguir a @kraps_bike.',
  'Actividad pública en Strava, grabada con GPS.',
  'Subir a historias la captura del tiempo, etiquetando a @kraps_bike con el hashtag del reto. Sin historia, no cuenta.',
  'Sin bici eléctrica. Casco obligatorio. Se respetan las señales y el tráfico.',
  'Cada quien participa bajo su propia responsabilidad.',
  'Kraps puede revisar y descalificar un tiempo dudoso.',
]

export const tiposEstrella = [
  { simbolo: '★', texto: 'Reto semanal' },
  { simbolo: '★★', texto: 'Segmento competitivo' },
  { simbolo: '★★★', texto: 'Resistencia extrema' },
]

export const buscarReto = (slug) => retos.find((r) => r.slug === slug)
export const pad = (n) => String(n).padStart(2, '0')
