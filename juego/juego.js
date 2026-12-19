// La lógica del juego. No hace falta tocar este archivo.
const COLORES = { arena: '#F6F3E6', celeste: '#9ED3F2', lila: '#BDB8FF', rosado: '#FF8FB8', naranja: '#FF5B1F', limon: '#E8E52A' }
const FORMAS = ['circulo', 'cuadrado', 'arco', 'estrella']
const TIPOS = ['gruesa', 'codigo', 'burbuja']
const $ = (id) => document.getElementById(id)
const el = (tag, clase, texto) => {
  const n = document.createElement(tag)
  n.className = clase
  if (texto != null) n.textContent = texto
  return n
}

$('titulo').textContent = TITULO
let abiertas = [], encontradas = 0, turno = 0
let parejas = 4 // Nivel de dificultad: Fácil 4, Normal 6, Difícil 8

let pistas, mostrandoPista

$('pista').onclick = () => {
  const pendientes = [...document.querySelectorAll('#tablero .ficha:not(.lista)')]
  const primera = abiertas[0]?.b ?? pendientes[Math.floor(Math.random() * pendientes.length)]
  const revelar = pendientes.filter(b => b.dataset.numero === primera.dataset.numero && b !== abiertas[0]?.b)

  mostrandoPista = true
  pistas--
  revelar.forEach(b => poner(b, true))
  actualizarPista()
  const este = turno
  setTimeout(() => {
    if (este !== turno) return
    revelar.forEach(b => poner(b, false))
    mostrandoPista = false
    actualizarPista()
  }, 1000)
}

function actualizarPista() {
  $('restantes').textContent = pistas
  $('pista').disabled = mostrandoPista || !pistas || abiertas.length === 2 || encontradas === Math.min(parejas, CARTAS.length)
}

// Sonidos: los crea el navegador, sin archivos de audio.
let silencio = false, audio = null
function tono(frecuencia, espera, duracion, volumen, forma) {
  audio ??= new (window.AudioContext || window.webkitAudioContext)()
  const t = audio.currentTime + espera
  const osc = audio.createOscillator(), vol = audio.createGain()
  osc.type = forma
  osc.frequency.value = frecuencia
  vol.gain.setValueAtTime(volumen, t)
  vol.gain.exponentialRampToValueAtTime(0.001, t + duracion)
  osc.connect(vol).connect(audio.destination)
  osc.start(t); osc.stop(t + duracion)
}
function sonar(que) {
  if (silencio) return
  if (que === 'voltear') tono(620, 0, 0.07, 0.15, 'triangle')
  if (que === 'pareja') { tono(784, 0.05, 0.2, 0.18, 'sine'); tono(1047, 0.17, 0.35, 0.18, 'sine') }
}
$('sonido').onclick = () => {
  silencio = !silencio
  const texto = silencio ? 'Activar sonidos' : 'Silenciar sonidos'
  $('sonido').textContent = silencio ? '🔇' : '🔊'
  $('sonido').setAttribute('aria-label', texto)
  $('sonido').title = texto
}

// Cronómetro: cuenta hacia arriba desde 0:00
let inicio = 0, reloj = null
function mostrarTiempo(ms) {
  const s = Math.floor(ms / 1000)
  $('tiempo').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
function arrancarReloj() {
  if (inicio) return // ya está corriendo
  inicio = Date.now()
  reloj = setInterval(() => mostrarTiempo(Date.now() - inicio), 250)
}
function pararReloj() {
  clearInterval(reloj); reloj = null
  if (inicio) mostrarTiempo(Date.now() - inicio)
}

function crearFicha(c) {
  const b = el('button', 'ficha')
  b.dataset.numero = c.numero
  const atras = el('span', 'cara atras')
  atras.innerHTML = document.querySelector('.logo').outerHTML
  const frente = el('span', 'cara frente')
  const fondo = COLORES[c.fondo] ? c.fondo : 'arena'
  frente.dataset.fondo = fondo
  frente.style.background = COLORES[fondo]
  const forma = el('span', 'forma ' + (FORMAS.includes(c.forma) ? c.forma : 'cuadrado'))
  const dibujo = el('span', 'dibujo')
  if (STICKERS.includes(c.sticker)) {
    const img = el('img', '')
    img.src = `juego/stickers/${c.sticker}.png`
    img.alt = ''
    dibujo.append(img)
  }
  else { dibujo.textContent = '?'; dibujo.classList.add('vacio') }
  forma.append(dibujo)
  frente.append(forma)
  b.dataset.nombre = STICKERS.includes(c.sticker) ? c.sticker : 'sin sticker todavía'
  b.append(atras, frente)
  b.setAttribute('aria-label', 'Carta boca abajo')
  b.onclick = () => voltear(b, c)
  return b
}

function poner(b, abierta) {
  b.classList.toggle('abierta', abierta)
  b.setAttribute('aria-label', abierta ? 'Carta: ' + b.dataset.nombre : 'Carta boca abajo')
}

// Contador de intentos: cada dos cartas volteadas suman un intento.
let intentos = 0
const contador = el('span', 'intentos')
const conteo = el('span', '')
conteo.setAttribute('role', 'status')
// Huellitas: una por intento, en limón si hubo pareja. Se ven las últimas 8.
const huellitas = el('span', 'huellitas')
huellitas.setAttribute('aria-hidden', 'true')
const HUELLA = '<svg class="huella" viewBox="0 0 20 20"><ellipse cx="10" cy="13.5" rx="5" ry="4.2"/><circle cx="3.6" cy="9" r="2.1"/><circle cx="7.6" cy="4.6" r="2.1"/><circle cx="12.4" cy="4.6" r="2.1"/><circle cx="16.4" cy="9" r="2.1"/></svg>'
function agregarHuella(acierto) {
  huellitas.insertAdjacentHTML('beforeend', HUELLA)
  huellitas.lastChild.classList.toggle('acierto', acierto)
  if (huellitas.children.length > 8) huellitas.firstChild.remove()
}
contador.append(conteo, huellitas)
$('estado').after(contador)
const enIntentos = (n) => `${n} ${n === 1 ? 'intento' : 'intentos'}`

// Meta de intentos según las parejas del nivel. Es una guía: al pasarla, la partida sigue.
const METAS = { 4: 8, 6: 14, 8: 20 }
const parejasEnMesa = () => $('tablero').children.length / 2

// Récord: el menor número de intentos en cada nivel. Se guarda en el navegador.
const records = {}
const claveRecord = () => 'memoria-record-' + parejasEnMesa()
function leerRecord() {
  const clave = claveRecord()
  try { records[clave] ??= Number(localStorage.getItem(clave)) || undefined } catch { /* sin guardado, dura hasta cerrar la página */ }
  return records[clave]
}
function guardarRecord() {
  const clave = claveRecord()
  records[clave] = intentos
  try { localStorage.setItem(clave, intentos) } catch { /* sin guardado, dura hasta cerrar la página */ }
}

// Cartel del gato: siempre a la vista, se voltea como una carta cada vez que cambia.
const cartel = el('div', 'cartel')
const letrero = el('span', 'letrero')
cartel.setAttribute('aria-hidden', 'true') // el contador ya da esta información a los lectores de pantalla
cartel.innerHTML = '<svg class="brazo" viewBox="0 0 34 44"><path d="M9 2V40" stroke="#14224A" stroke-width="5" stroke-linecap="round"/><path d="M31 34Q20 38 10 28" fill="none" stroke="#14224A" stroke-width="11" stroke-linecap="round"/><path d="M31 34Q20 38 10 28" fill="none" stroke="#E8E52A" stroke-width="6.5" stroke-linecap="round"/><ellipse cx="9" cy="27" rx="5.5" ry="4.5" fill="#FDFCF7" stroke="#14224A" stroke-width="2.2"/></svg>'
cartel.prepend(letrero)
document.querySelector('.jugar').append(cartel)
// Frases al encontrar una pareja: se turnan para no repetirse seguidas.
const FRASES = ['¡Miau, pareja!', '¡Qué ola!', '¡Puro sol!', '¡Al agua, gato!']
let fraseActual = 0
let volverAlConteo
function escribirCartel(texto, festejo = false) {
  clearTimeout(volverAlConteo)
  letrero.textContent = texto
  cartel.classList.toggle('festejo', festejo)
  cartel.classList.remove('voltea')
  void cartel.offsetWidth // reinicia la animación
  cartel.classList.add('voltea')
}
const cartelConteo = () => escribirCartel(intentos ? `Intento ${intentos}` : '¡A jugar!')

function mostrarIntentos() {
  const record = leerRecord(), meta = METAS[parejasEnMesa()]
  const referencia = record ? ` · Récord: ${record}` : meta ? ` · Meta: ${meta}` : ''
  conteo.textContent = enIntentos(intentos) + referencia
  contador.classList.remove('logrado')
}

function terminarIntento(acierto) {
  agregarHuella(acierto)
  mostrarIntentos()
  // Hay victoria cuando no queda ninguna carta sin pareja, en cualquier nivel.
  const gano = !$('tablero').querySelector('.ficha:not(.lista)')
  if (!gano) {
    if (!acierto) return cartelConteo()
    escribirCartel(FRASES[fraseActual++ % FRASES.length])
    volverAlConteo = setTimeout(cartelConteo, 1300)
    return
  }
  const record = leerRecord()
  const supera = record && intentos < record
  if (!record || supera) guardarRecord()
  conteo.textContent = `¡${supera ? 'Nuevo récord' : 'Lo lograste'} en ${enIntentos(intentos)}!`
  contador.classList.add('logrado')
  escribirCartel(supera ? `¡Nuevo récord: ${intentos}!` : `¡Lo lograste en ${intentos}!`, true)
}

function voltear(b, c) {
  if (mostrandoPista || abiertas.length === 2 || b.classList.contains('abierta')) return
  poner(b, true)
  sonar('voltear')
  arrancarReloj()
  abiertas.push({ b, c })
  if (abiertas.length < 2) return
  intentos++
  const [x, z] = abiertas
  if (x.c.numero === z.c.numero) {
    abiertas = []
    encontradas++
    x.b.classList.add('lista'); z.b.classList.add('lista')
    sonar('pareja')
    if (encontradas === Math.min(parejas, CARTAS.length)) pararReloj()
  } else {
    const este = turno
    setTimeout(() => {
      if (este !== turno) return
      poner(x.b, false); poner(z.b, false); abiertas = []
      actualizarPista()
    }, 900)
  }
  contar()
  terminarIntento(x.c.numero === z.c.numero)
}

function contar() {
  actualizarPista()
  $('estado').textContent = `${encontradas} de ${Math.min(parejas, CARTAS.length)} parejas`
}

function barajar(lista) {
  const mezcla = [...lista]
  for (let i = mezcla.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mezcla[i], mezcla[j]] = [mezcla[j], mezcla[i]]
  }
  return mezcla
}

function empezar() {
  turno++
  pistas = 3
  mostrandoPista = false
  abiertas = []; encontradas = 0
  pararReloj(); inicio = 0; mostrarTiempo(0)
  // Elige al azar las cartas del nivel y pone dos de cada una
  const elegidas = barajar(CARTAS).slice(0, parejas)
  const mazo = barajar([...elegidas, ...elegidas])
  $('tablero').replaceChildren(...mazo.map(crearFicha))
  contar()
  intentos = 0
  huellitas.replaceChildren()
  mostrarIntentos()
  cartelConteo()
}

// Niveles de dificultad: al elegir uno, el tablero se arma de nuevo
const botonesNivel = document.querySelectorAll('#niveles button')
botonesNivel.forEach((b) => {
  b.onclick = () => {
    parejas = Number(b.dataset.parejas)
    botonesNivel.forEach((x) => x.setAttribute('aria-pressed', x === b))
    empezar()
  }
})

// Quién hizo qué: una tarjeta por persona. Si el juego está publicado, trae sus pull requests de GitHub.
const FONDOS = ['celeste', 'lila', 'rosado', 'limon', 'arena', 'naranja']
const tarjetas = EQUIPO.map((p, i) => {
  const t = el('article', 'credito')
  const fondo = FONDOS[i % FONDOS.length]
  t.dataset.fondo = fondo
  t.style.background = COLORES[fondo]
  t.append(el('p', 'quien', p.nombre), el('p', 'historia', p.titulo), el('code', '', p.rama), el('span', 'espera', 'En camino'))
  t.dataset.rama = p.rama
  return t
})
$('creditos').replaceChildren(...tarjetas)
if (location.protocol.startsWith('http')) {
  fetch(`https://api.github.com/repos/${REPO}/pulls?state=closed&per_page=100`)
    .then((r) => (r.ok ? r.json() : []))
    .then((prs) => prs.filter((p) => p.merged_at).forEach((p) => {
      const t = tarjetas.find((x) => x.dataset.rama === p.head.ref)
      if (!t) return
      const a = el('a', 'pr', `PR #${p.number} · integrada`)
      a.href = p.html_url; a.target = '_blank'; a.rel = 'noopener noreferrer'
      t.querySelector('.espera')?.replaceWith(a)
    }))
    .catch(() => {})
}

// Si alguien borra una coma o unas comillas, su carta no carga. Avisamos.
if (CARTAS.length < 8) {
  document.querySelector('header').append(el('p', 'aviso', 'Falta una carta. Suele ser una coma o unas comillas borradas: pídele a tu asistente que lo revise.'))
}
// Modo oscuro: cambia entre claro y oscuro y recuerda la elección.
const botonTema = $('boton-tema')
function aplicarTema(oscuro) {
  document.body.classList.toggle('oscuro', oscuro)
  if (!botonTema) return
  botonTema.setAttribute('aria-pressed', String(oscuro))
  botonTema.setAttribute('aria-label', oscuro ? 'Activar modo claro' : 'Activar modo oscuro')
}
let modoOscuro = false
try { modoOscuro = localStorage.getItem('modo-oscuro') === 'true' } catch {}
aplicarTema(modoOscuro)
if (botonTema) {
  botonTema.onclick = () => {
    modoOscuro = !document.body.classList.contains('oscuro')
    aplicarTema(modoOscuro)
    try { localStorage.setItem('modo-oscuro', String(modoOscuro)) } catch {}
  }
}

empezar()

// Botón «Jugar de nuevo»: baraja las cartas y las pone boca abajo, también después de ganar.
const gato = document.querySelector('.gato')
gato.addEventListener('animationend', (e) => { if (e.animationName === 'salto') gato.classList.remove('salta') })
$('jugar').onclick = () => {
  empezar()
  gato.classList.remove('salta')
  void gato.getBoundingClientRect()
  gato.classList.add('salta')
}
