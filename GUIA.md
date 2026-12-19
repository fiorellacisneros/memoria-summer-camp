# Memoria de verano: trabajamos como un equipo

Entre las 8 personas vamos a terminar un juego de memoria. Ya tiene las cartas, los stickers de Dani y los estilos del Summer Camp, pero **le faltan funciones**.
Cada persona tiene **su propia historia de usuario**: una función que debe construir, con su asistente de IA, en su rama.
Después todo se junta, **como en un equipo de producto**: nadie sube directo a `main`. Cada quien propone su cambio con una pull request y **otra persona lo aprueba**.

Todo lo haces con tu asistente de IA, y en cada paso ves **qué comandos usó por ti**. No tienes que escribirlos, pero sí aprender a leerlos.

Mi historia: ____________________   Mi rama: feat/____________

**Dónde ver qué te toca:** en la página del taller (summercamp.forhuman.studio/taller) o en el archivo `equipo.js`.

**Cómo usar esta guía:** abre la carpeta con tu asistente. En cada ronda, copia el texto de la caja y pégalo en el chat, **de uno en uno**. Lee lo que responde antes de seguir.

---

## Ronda 1 · Trae el proyecto (10 min)

Hoy el proyecto vive en GitHub. Vas a traer una copia a tu computadora.

```text
Trae a mi computadora el repositorio fiorellacisneros/memoria-summer-camp en mi carpeta de Documentos. Explícame qué hizo cada comando y luego dime en qué rama estoy.
```

**Lo que ejecuta el asistente**
```bash
gh repo clone fiorellacisneros/memoria-summer-camp
cd memoria-summer-camp
git branch --show-current
```

Abre esa carpeta con tu asistente y haz doble clic en `index.html`. Juega una partida: **notarás todo lo que le falta**.

**Lo lograste si** estás en la rama `main` y ves el juego.

---

## Ronda 2 · Tu historia, tu rama (35 min)

Una rama es una copia del proyecto donde puedes probar sin tocar lo principal. Nunca se trabaja en `main`.

**Cómo nombrar (la convención del equipo)**

| Tipo | Para qué | Rama | Commit |
|---|---|---|---|
| `feat` | una función nueva | `feat/cronometro` | `feat: agrego el cronómetro` |
| `fix` | un arreglo | `fix/color-del-boton` | `fix: arreglo el color del botón` |
| `hotfix` | un arreglo urgente | `hotfix/juego-no-carga` | `hotfix: arreglo el juego que no carga` |
| `docs` | textos y guías | `docs/guia` | `docs: aclaro un paso de la guía` |
| `style` | solo colores y espacios | `style/colores` | `style: ajusto los colores` |

La rama es `tipo/lo-que-haces`, en minúsculas y con guiones. El commit es `tipo: qué hice`, en presente, corto y claro.

**1. Crea tu rama**
```text
Crea una rama nueva desde main llamada TU-RAMA (con el formato tipo/lo-que-haces) y cámbiame a ella. Explícame con una comparación con Figma qué es una rama.
```
```bash
git switch -c feat/tu-funcion
```

**2. Cuéntale tu historia al asistente**
Copia tu historia de usuario y los puntos de «listo cuando» en el chat. Dile **cómo quieres que se vea**: tú eres quien diseña.
```text
Esta es mi historia de usuario: PEGA AQUÍ TU HISTORIA. Antes de programar, dime con tus palabras qué vas a construir y pregúntame cómo quiero que se vea.
```

**3. Constrúyela y pruébala**
Pídele los cambios, recarga el juego y juega. Si algo no te gusta, díselo y ajusta. Revisa cada punto de «listo cuando».

**4. Mira qué cambió y guarda**
```text
Dime con palabras simples qué cambié, archivo por archivo. Después haz un commit con la convención del equipo: tipo, dos puntos y qué hice (por ejemplo «feat: agrego el cronómetro»).
```
```bash
git status
git diff
git add index.html juego/juego.js juego/estilos.css
git commit -m "feat: agrego mi función"
```

**Extra · Una rama sobre otra rama.** Para probar una idea sin arriesgar lo que ya tienes, crea una rama a partir de la tuya:
```bash
git switch -c feat/tu-funcion-prueba
git switch feat/tu-funcion
```

**Lo lograste si** tu función anda en tu computadora y tu rama tiene al menos 1 commit.

---

## Ronda 3 · Tu PR y la main protegida (20 min)

**1. Intenta subir directo a `main`**
Para que veas por qué existe la regla:
```text
Estoy en main. Intenta subir un cambio directo a main y explícame qué dice GitHub.
```
GitHub lo va a rechazar. `main` está **protegida**: así no se rompe lo que ve todo el equipo.

**2. Sube tu rama y abre tu PR**
```text
Vuelve a mi rama, súbela y abre una pull request hacia main. Escribe una descripción corta con qué hace mi función y cómo probarla. No hagas merge.
```
```bash
git push -u origin feat/tu-funcion
gh pr create --base main --title "feat: mi función" --body "Qué hace y cómo probarla"
```

**3. Revisa la PR de otra persona y apruébala**
Pregunta por el enlace de la PR de quien tienes al lado.
```text
Explícame qué cambia esta pull request: ENLACE. ¿Cumple su historia? No la apruebes ni hagas merge todavía: ayúdame a escribir un comentario con tres partes: qué funciona, qué cambiaría y por qué. Muéstramelo antes de publicarlo.
```
Si todo está bien, tú decides aprobarla:
```text
Ya la revisé y estoy de acuerdo. Apruébala.
```
```bash
gh pr review ENLACE --approve --body "Funciona..."
```

**Lo lograste si** abriste tu PR y revisaste la de otra persona.

---

## Ronda 4 · Juntamos todo y resolvemos los choques (25 min)

Cuando entra la primera PR, las demás se quedan con una versión vieja de `main`. Como todas tocaron los mismos archivos, **van a chocar**. Es lo normal en un equipo: no se pierde nada y tu asistente te ayuda a resolverlo.

**Fio lo hace primero en la pantalla grande.** Después va una persona a la vez.

**1. Integra tu PR cuando alguien la apruebe**
Sin aprobación, GitHub no te deja hacer merge.
```text
Mi pull request ya fue aprobada. Explícame qué va a pasar al integrarla y, si no hay problema, haz el merge y borra mi rama.
```
```bash
gh pr merge --merge --delete-branch
```

**2. Si te sale un conflicto, que la IA te lo explique**
```text
Mi pull request tiene un conflicto con main. Explícame con palabras simples qué pasó, enséñame las dos versiones y de quién es cada una. Propón cómo combinarlas para que las dos funciones sigan andando, y pregúntame antes de guardar.
```
```bash
git fetch origin
git merge origin/main
git diff
```

**3. Decide tú, prueba y guarda**
Pídele que te muestre cómo queda el archivo. Antes de seguir, **abre el juego y comprueba que tu función y la de la otra persona andan**. Luego:
```bash
git add index.html juego/juego.js juego/estilos.css
git commit -m "fix: resuelvo el conflicto"
git push
```

**Lo lograste si** puedes explicar qué eran las dos versiones y cómo las combinaste.

---

## Ronda 5 · A jugar (5 min)

```text
Vuelve a main y trae los últimos cambios. Dime qué funciones ya entraron.
```
```bash
git switch main
git pull
```

Abre `index.html`. Con todas las funciones juntas, **a jugar**. Mira "Quién hizo qué": ahí está cada persona con su pull request.

---

## Para llevarte

| Quiero | Le digo al asistente | Por detrás |
|---|---|---|
| Traer el proyecto | "Trae este repo a mi compu" | `gh repo clone` |
| Probar sin romper | "Créame una rama desde main" | `git switch -c mi-rama` |
| Ver qué cambié | "¿Qué he cambiado?" | `git status` y `git diff` |
| Guardar una versión | "Guárdalo y explícame qué guardaste" | `git add` y `git commit` |
| Subir a GitHub | "Súbelo a GitHub" | `git push` |
| Que me revisen | "Ábreme una PR, no hagas merge" | `gh pr create` |
| Revisar a otra persona | "Explícame esta PR" | `gh pr diff` y `gh pr review` |
| Traer lo último | "Trae los últimos cambios" | `git pull` |
| Resolver un choque | "Explícame las dos versiones" | `git merge` y `git diff` |
