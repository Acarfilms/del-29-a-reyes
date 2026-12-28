import { BLOQUEAR_POR_FECHA, VIDEO, COMODINES_DISPONIBLES, TARJETAS, COMODINES } from './tarjetas.js';

const CLAVE = 'del-29-a-reyes';
const TOTAL_COMODINES = Math.min(COMODINES_DISPONIBLES, COMODINES.length);
const PRUEBA = !BLOQUEAR_POR_FECHA || new URLSearchParams(location.search).has('prueba');
const $ = (s) => document.querySelector(s);

// Cada papel es un azulejo SVG que se repite: [ancho, alto, dibujo]
const PAPELES = {
  rayas: [28, 28, '<path d="M-7 7 7-7M0 28 28 0M21 35 35 21" stroke-width="7"/>'],
  lunares: [32, 32, '<g fill="INK" stroke="none"><circle cx="8" cy="8" r="4.5"/><circle cx="24" cy="24" r="4.5"/></g>'],
  estrellas: [56, 56, '<g fill="INK" stroke="none"><path d="M14 4l2.4 7.6L24 14l-7.6 2.4L14 24l-2.4-7.6L4 14l7.6-2.4z"/><path d="M42 34l1.6 5.4L49 41l-5.4 1.6L42 48l-1.6-5.4L35 41l5.4-1.6z"/><circle cx="43" cy="12" r="1.6"/><circle cx="13" cy="43" r="1.6"/></g>'],
  ondas: [40, 20, '<path d="M0 10q10-12 20 0t20 0" stroke-width="3"/>'],
  cuadros: [36, 36, '<g fill="INK" stroke="none"><path d="M0 0h18v36H0z" opacity=".45"/><path d="M0 0h36v18H0z" opacity=".45"/></g>'],
  aros: [44, 44, '<circle cx="22" cy="22" r="16" stroke-width="3"/><circle cx="22" cy="22" r="7" stroke-width="3"/>'],
  copos: [48, 48, '<path d="M24 10v28M11.9 17l24.2 14M36.1 17 11.9 31M20 12l4 4 4-4M20 36l4-4 4 4" stroke-width="2.4" stroke-linecap="round"/>'],
  zigzag: [32, 20, '<path d="M0 14 8 6l8 8 8-8 8 8" stroke-width="4"/>'],
  coronas: [56, 48, '<path d="M14 32V16l8 7 6-11 6 11 8-7v16z" fill="INK" stroke="none"/><path d="M14 37h28" stroke-width="3"/>'],
};

function papel({ papel, tinta }) {
  const [w, h, dibujo] = PAPELES[papel];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" fill="none" stroke="${tinta}">${dibujo.replaceAll('INK', tinta)}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const aFecha = (iso) => new Date(`${iso}T00:00:00`);
const dia = (iso) => aFecha(iso).getDate();
const formato = (iso, opciones) => aFecha(iso).toLocaleDateString('es-ES', opciones);
const disponible = (t) => PRUEBA || Date.now() >= aFecha(t.fecha).getTime();

// Estado: { visto: ya pasó la bienvenida, abiertas: [fecha], cambios: { fecha: índice del comodín } }
const estadoInicial = () => ({ visto: false, abiertas: [], cambios: {} });
let estado = estadoInicial();
try {
  const guardado = JSON.parse(localStorage.getItem(CLAVE));
  if (guardado) estado = { ...estado, ...guardado };
} catch { /* sin almacenamiento se empieza de cero */ }

function guardar() {
  try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* modo privado */ }
}

const quedan = () => TOTAL_COMODINES - Object.keys(estado.cambios).length;
const contenido = (t) => COMODINES[estado.cambios[t.fecha]] ?? t;

function pintarLista() {
  $('#lista').replaceChildren(...TARJETAS.map((t) => {
    const abierta = estado.abiertas.includes(t.fecha);
    const cerrada = !disponible(t);
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.className = 'tarjeta';
    b.dataset.fecha = t.fecha;
    b.classList.toggle('abierta', abierta);
    b.classList.toggle('bloqueada', cerrada);
    b.style.setProperty('--fondo', t.fondo);
    b.style.setProperty('--tinta', t.tinta);
    b.style.setProperty('--papel', papel(t));

    const numero = document.createElement('span');
    numero.className = 'numero';
    numero.textContent = dia(t.fecha);
    const pie = document.createElement('span');
    pie.className = 'pie';
    pie.textContent = abierta ? contenido(t).titulo : formato(t.fecha, { weekday: 'long' });
    b.append(numero, pie);

    const fecha = formato(t.fecha, { day: 'numeric', month: 'long' });
    b.setAttribute('aria-label', abierta ? `${fecha}: ${contenido(t).titulo}` : cerrada ? `${fecha}, todavía cerrada` : `Abrir la tarjeta del ${fecha}`);
    b.addEventListener('click', () => (cerrada ? avisar(b, t) : abrir(t)));
    li.append(b);
    return li;
  }));
  const n = quedan();
  $('#contador').textContent = n === 1 ? 'Queda 1 comodín' : n ? `Quedan ${n} comodines` : 'Sin comodines';
}

let relojAviso;
function avisar(boton, t) {
  boton.classList.remove('no');
  void boton.offsetWidth;
  boton.classList.add('no');
  const aviso = $('#aviso');
  aviso.textContent = `Se abre el ${formato(t.fecha, { weekday: 'long', day: 'numeric', month: 'long' })}`;
  aviso.classList.add('visible');
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => aviso.classList.remove('visible'), 2400);
}

const dialogo = $('#dialogo');
const carta = $('#carta');
let actual;
let confirmando = false;

function pintarVale() {
  const c = contenido(actual);
  $('#vale-fecha').textContent = formato(actual.fecha, { weekday: 'long', day: 'numeric', month: 'long' });
  $('#vale-titulo').textContent = c.titulo;
  $('#vale-texto').textContent = c.texto;
  $('#vale-tipo').textContent = c === actual ? 'Vale por' : 'Comodín: vale por';
  pintarComodin();
}

function pintarComodin() {
  const usado = actual.fecha in estado.cambios;
  const n = quedan();
  $('#comodin').hidden = usado || n === 0;
  $('#comodin').textContent = confirmando ? 'Sí, cambiarla' : 'Usar un comodín';
  $('#nota').textContent = usado ? 'Esta tarjeta ya se cambió con un comodín.'
    : n === 0 ? 'Ya no quedan comodines.'
    : confirmando ? 'Perderás este vale y saldrá otro. No se puede deshacer.'
    : `Cambia este vale por otro. ${n === 1 ? 'Queda 1.' : `Quedan ${n}.`}`;
}

function abrir(t) {
  actual = t;
  confirmando = false;
  const nueva = !estado.abiertas.includes(t.fecha);
  dialogo.style.setProperty('--fondo', t.fondo);
  dialogo.style.setProperty('--tinta', t.tinta);
  dialogo.style.setProperty('--papel', papel(t));
  $('#frente-numero').textContent = dia(t.fecha);
  pintarVale();
  carta.classList.add('sin-giro');
  carta.classList.toggle('girada', !nueva);
  dialogo.showModal();
  void carta.offsetWidth;
  carta.classList.remove('sin-giro');
  if (nueva) {
    estado.abiertas.push(t.fecha);
    guardar();
    setTimeout(() => carta.classList.add('girada'), 450);
  }
}

$('#comodin').addEventListener('click', () => {
  if (!confirmando) {
    confirmando = true;
    pintarComodin();
    return;
  }
  const usados = Object.values(estado.cambios);
  const libres = COMODINES.map((_, i) => i).filter((i) => !usados.includes(i));
  if (!libres.length || quedan() < 1) return;
  estado.cambios[actual.fecha] = libres[Math.floor(Math.random() * libres.length)];
  confirmando = false;
  guardar();
  pintarComodin();
  // Se da la vuelta, cambia por detrás y vuelve a mostrarse.
  carta.classList.remove('girada');
  setTimeout(() => {
    pintarVale();
    carta.classList.add('girada');
  }, 750);
});

$('#cerrar').addEventListener('click', () => dialogo.close());
dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
dialogo.addEventListener('close', () => {
  pintarLista();
  document.querySelector(`[data-fecha="${actual.fecha}"]`)?.focus({ preventScroll: true });
});

// Bienvenida: sale la primera vez y se puede volver a ver desde la lista.
function mostrarBienvenida(ver) {
  $('#bienvenida').hidden = !ver;
  $('#calendario').hidden = ver;
  if (!ver) $('#video').pause();
  scrollTo({ top: 0 });
}
$('#papeles').append(...TARJETAS.map((t) => {
  const i = document.createElement('i');
  i.style.background = `${papel(t)} center, ${t.fondo}`;
  return i;
}));
if (VIDEO) {
  $('#video').poster = VIDEO.replace(/\.\w+$/, '.jpg'); // portada con el mismo nombre
  $('#video').src = VIDEO;
}
$('#video').hidden = !VIDEO;
$('#hueco-video').hidden = Boolean(VIDEO) || !PRUEBA;
$('#empezar').addEventListener('click', () => {
  estado.visto = true;
  guardar();
  mostrarBienvenida(false);
});
$('#ver-bienvenida').addEventListener('click', () => mostrarBienvenida(true));
mostrarBienvenida(!estado.visto);

$('#prueba').hidden = !PRUEBA;
$('#reiniciar').addEventListener('click', () => {
  estado = estadoInicial();
  guardar();
  pintarLista();
  mostrarBienvenida(true);
});

// Si la app se queda abierta de un día para otro, se actualiza al volver.
document.addEventListener('visibilitychange', () => { if (!document.hidden && !dialogo.open) pintarLista(); });
pintarLista();
