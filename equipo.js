// ───────────────────────────────────────────────
//  EL EQUIPO · una historia de usuario por persona
//
//  Cada persona construye SU historia en SU rama, con su asistente de IA.
//  El juego usa esta lista para mostrar "Quién hizo qué".
//  Cuando una pull request con esa rama entra a main, aparece "integrada".
// ───────────────────────────────────────────────

window.EQUIPO = [
  {
    nombre: "Luis Angel",
    rama: "feat/contador-intentos",
    titulo: "Contador de intentos",
    historia: "Como jugador, quiero ver cuántos intentos llevo, para saber si estoy mejorando.",
    listo: ["Junto a las parejas aparece «N intentos».", "Sube 1 cada vez que volteas dos cartas.", "Al ganar, el mensaje dice en cuántos intentos lo lograste."],
  },
  {
    nombre: "Gaby",
    rama: "feat/cronometro",
    titulo: "Cronómetro",
    historia: "Como jugador, quiero ver cuánto tiempo llevo, para retarme a ser más rápido.",
    listo: ["Aparece un reloj (0:00) en el encabezado.", "Empieza cuando volteas la primera carta.", "Se detiene cuando encuentras todas las parejas."],
  },
  {
    nombre: "Yelitza",
    rama: "feat/pantalla-victoria",
    titulo: "Pantalla de victoria",
    historia: "Como jugador, quiero una celebración al ganar, para sentir que logré algo.",
    listo: ["Al encontrar todas las parejas aparece un mensaje grande con la marca del Summer Camp.", "Tiene una animación (confeti, estrellas o lo que diseñes).", "Se puede cerrar."],
  },
  {
    nombre: "Claudia",
    rama: "feat/modo-oscuro",
    titulo: "Modo oscuro",
    historia: "Como jugadora de noche, quiero un botón de modo oscuro, para no cansar mis ojos.",
    listo: ["Hay un botón que cambia entre claro y oscuro.", "Usa los colores de la marca (navy, sky, lemon…).", "El texto se lee bien en los dos modos."],
  },
  {
    nombre: "Christopher",
    rama: "feat/sonidos",
    titulo: "Sonidos",
    historia: "Como jugador, quiero oír un sonido al voltear y otro al encontrar una pareja, para que el juego se sienta vivo.",
    listo: ["Suena algo al voltear una carta.", "Suena algo distinto al encontrar una pareja.", "Hay un botón para silenciar."],
  },
  {
    nombre: "Kevin",
    rama: "feat/pista",
    titulo: "Botón de pista",
    historia: "Como jugador, quiero un botón de pista que me muestre una pareja por un segundo, para no atascarme.",
    listo: ["Hay un botón «Pista».", "Al tocarlo se muestra una pareja por 1 segundo.", "Solo hay 3 pistas y el botón dice cuántas quedan."],
  },
  {
    nombre: "Glisse",
    rama: "feat/dificultad",
    titulo: "Niveles de dificultad",
    historia: "Como jugador, quiero elegir cuántas parejas jugar, para empezar fácil y subir de a poco.",
    listo: ["Hay un selector: Fácil (4 parejas), Normal (6) y Difícil (8).", "Al elegir, el tablero se arma de nuevo con esas parejas.", "El conteo de parejas se actualiza."],
  },
  {
    nombre: "Sandra",
    rama: "feat/jugar-de-nuevo",
    titulo: "Jugar de nuevo",
    historia: "Como jugadora, quiero un botón para empezar otra partida, para no tener que recargar la página.",
    listo: ["Hay un botón «Jugar de nuevo» en el encabezado.", "Baraja las cartas y las pone boca abajo.", "Funciona también después de ganar."],
  },
]
