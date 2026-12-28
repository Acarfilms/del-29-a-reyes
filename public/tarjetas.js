// Todo lo que se personaliza está en este archivo.

// false = modo prueba, se abren todas. true = cada tarjeta se abre a partir de su día.
export const BLOQUEAR_POR_FECHA = false;

// Cuántas veces se puede cambiar una tarjeta por otra de la lista COMODINES.
export const COMODINES_DISPONIBLES = 3;

export const TARJETAS = [
  { fecha: '2026-12-29', papel: 'rayas', fondo: '#b3202c', tinta: '#f7d9cf',
    titulo: 'Un masaje', texto: 'De pies, de espalda o de donde tú elijas. Sin mirar el reloj.' },
  { fecha: '2026-12-30', papel: 'lunares', fondo: '#f2c14e', tinta: '#7a3b12',
    titulo: 'Desayuno en la cama', texto: 'Tú no te levantas. Yo me encargo de todo, también de las migas.' },
  { fecha: '2026-12-31', papel: 'estrellas', fondo: '#14213d', tinta: '#f5d98b',
    titulo: 'Un sí asegurado', texto: 'Pide una cosa antes de las campanadas. La respuesta es sí.' },
  { fecha: '2027-01-01', papel: 'ondas', fondo: '#bcd9e8', tinta: '#1d4e6b',
    titulo: 'Sofá, manta y peli', texto: 'Eliges tú la película y yo no protesto.' },
  { fecha: '2027-01-02', papel: 'cuadros', fondo: '#1f5a43', tinta: '#cfe8d5',
    titulo: 'Una cena hecha por mí', texto: 'Dime qué te apetece. Cocino, pongo la mesa y friego.' },
  { fecha: '2027-01-03', papel: 'aros', fondo: '#f3b8b5', tinta: '#8c1f3a',
    titulo: 'Un plan sorpresa', texto: 'Solo tienes que saber a qué hora salimos.' },
  { fecha: '2027-01-04', papel: 'copos', fondo: '#2c5fa8', tinta: '#e3eefb',
    titulo: 'Un día sin tareas', texto: 'Hoy en casa no haces nada. Lo que haya que hacer, lo hago yo.' },
  { fecha: '2027-01-05', papel: 'zigzag', fondo: '#5b2a3c', tinta: '#f3c7a6',
    titulo: 'Chocolate y roscón', texto: 'Para después de la cabalgata. Te quedas con el trozo que quieras.' },
  { fecha: '2027-01-06', papel: 'coronas', fondo: '#d9a321', tinta: '#5a2c08',
    titulo: 'Un día entero a tu manera', texto: 'Tú mandas de la mañana a la noche. Feliz día de Reyes.' },
];

export const COMODINES = [
  { titulo: 'Un abrazo de veinte minutos', texto: 'Cronometrado. No vale soltarse antes.' },
  { titulo: 'Una noche de juegos', texto: 'Eliges el juego. Si pierdo, invito yo a cenar.' },
  { titulo: 'Un postre a medianoche', texto: 'El que se te antoje, a la hora que se te antoje.' },
];
