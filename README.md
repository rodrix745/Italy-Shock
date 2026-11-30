# Italy Shock! 🇮🇹 vs 🇨🇴

Juego web sobre choques culturales entre Italia y Colombia: expresiones, refranes, gestos, muletillas y costumbres. Basado en el documento `DISEÑO VIDEOJUEGO.pdf`.

> ¡Benvenuto in Italia! Vive un día completo en Italia y sobrevive a los choques culturales con solo 3 vidas, o serás expulsado del país.

## Cómo jugar

- Empiezas con **3 vidas**. Cada respuesta incorrecta te quita una.
- Cada acierto suma **100 puntos**.
- Si completas una escena **sin errores**, recuperas una vida (máximo 3).
- Después de cada respuesta ves la explicación de **cómo es en Italia** y **cómo sería en Colombia**.
- Puedes responder con el ratón o con las teclas **1, 2 y 3**.
- El menú incluye un **glosario Italia ↔ Colombia** con todo el contenido del juego.

## Escenas

| # | Escena | Contenido | Origen |
|---|--------|-----------|--------|
| 1 | Il bar ☕ | El «bar» como falso amigo, cómo se toma el café, qué es «un caffè» | PDF + ampliada |
| 2 | L'esame 📚 | «In bocca al lupo», saludo al profesor, gesto en video, muletillas «Mi faccia pensare» e «Insomma» | PDF + ampliada |
| 3 | Il regalo 💐 | Regalos a un enfermo, «Permesso?», «Sei un tesoro», dónde dejar la gorra | PDF + ampliada |
| 4 | A tavola 🍝 | «Buon appetito / Altrettanto», queso en pasta con mariscos, «fare la scarpetta», cappuccino después de comer | Nueva |
| 5 | I proverbi della nonna 👵 | Cinco refranes italianos y su equivalente colombiano | Nueva |
| 6 | La notte in città 🛵 | «Sciopero», «Che palle!», la «mano a borsa», «Boh», el saludo con dos besos, «Acqua in bocca» | Nueva |

## Ejecutar

No necesita instalación ni dependencias. Abre `index.html` en el navegador, o sirve la carpeta:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

Para publicarlo gratis: en GitHub ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`.

## Estructura

```
index.html        Página principal
css/styles.css    Estilos (colores de Italia y Colombia)
js/data.js        Contenido: escenas, preguntas, glosario y rangos
js/game.js        Lógica del juego (vidas, puntaje, pantallas)
```

Para agregar o editar preguntas solo hay que modificar `js/data.js`. Cada pregunta tiene `context`, `options`, `correct` (índice de la opción correcta), `feedback` (Italia) y `colombia` (contraste).
