// Todo lo que se personaliza está en este archivo.

// true = cada tarjeta se abre a partir de su día. Añadiendo ?prueba a la dirección se abren todas.
export const BLOQUEAR_POR_FECHA = true;

// Vídeo de la bienvenida: el nombre del archivo dentro de docs/, por ejemplo 'video.mp4'. Vacío = sin vídeo.
export const VIDEO = 'video.mp4';

// Cuántas veces se puede cambiar una tarjeta por otra de la lista COMODINES.
export const COMODINES_DISPONIBLES = 3;

export const TARJETAS = [
  { fecha: '2026-12-29', papel: 'rayas', fondo: '#b3202c', tinta: '#f7d9cf',
    titulo: 'Un masaje', texto: 'De pies, de espalda o de donde tú elijas. Sin mirar el reloj.' },
  { fecha: '2026-12-30', papel: 'lunares', fondo: '#f2c14e', tinta: '#7a3b12',
    titulo: 'El dulce o la comida que quieras', texto: 'Elige lo que más te apetezca y yo me encargo de que lo tengas.' },
  { fecha: '2026-12-31', papel: 'estrellas', fondo: '#14213d', tinta: '#f5d98b',
    titulo: 'Un momento picante', texto: 'Lo hacemos donde y cuando tú quieras. Podemos probar poses o lo que te apetezca.' },
  { fecha: '2027-01-01', papel: 'ondas', fondo: '#bcd9e8', tinta: '#1d4e6b',
    titulo: 'Sofá, manta y peli', texto: 'Eliges tú la película y yo no protesto.' },
  { fecha: '2027-01-02', papel: 'cuadros', fondo: '#1f5a43', tinta: '#cfe8d5',
    titulo: 'La cena que tú quieras', texto: 'Hecha por mí o lo que te apetezca cenar. Da igual el importe.' },
  { fecha: '2027-01-03', papel: 'aros', fondo: '#f3b8b5', tinta: '#8c1f3a',
    titulo: 'Un plan sorpresa', texto: 'Solo tienes que saber a qué hora salimos.' },
  { fecha: '2027-01-04', papel: 'copos', fondo: '#2c5fa8', tinta: '#e3eefb',
    titulo: 'Un día sin tareas', texto: 'Hoy en tu casa no haces nada. Estoy a tu lado, preparado para hacer todo lo que te pidan y todo lo que quieras: limpiar, poner la mesa o recoger lo que sea.' },
  { fecha: '2027-01-05', papel: 'zigzag', fondo: '#5b2a3c', tinta: '#f3c7a6',
    titulo: 'Chocolate y roscón', texto: 'Para después de la cabalgata. Te quedas con el trozo que quieras.' },
  { fecha: '2027-01-06', papel: 'coronas', fondo: '#d9a321', tinta: '#5a2c08',
    titulo: 'Un día entero a tu manera', texto: 'Tú mandas de la mañana a la noche. Feliz día de Reyes.' },
];

export const COMODINES = [
  { titulo: 'Un abrazo de veinte minutos', texto: 'Cronometrado. No vale soltarse antes.' },
  { titulo: 'Una noche de juegos', texto: 'Eliges el juego. Si pierdo, invito yo a cenar donde te apetezca, sin importar el importe.' },
  { titulo: 'Un postre a medianoche', texto: 'El que se te antoje, a la hora que se te antoje.' },
];
