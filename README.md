# Sanrio Quiz

¡Descubre qué personaje de Sanrio eres!
Quiz interactivo hecho en HTML, CSS y JavaScript puro: [sanrio-quiz.vercel.app](https://sanrio-quiz.vercel.app)

## Características

- Pantalla de inicio y barra de progreso.
- 6 preguntas con imágenes; en cada una se pueden elegir hasta 2 opciones.
- Resultado animado con el personaje principal y gráfico de afinidad de los 3 primeros (Chart.js).
- Botón para compartir el resultado: el link muestra la foto del personaje que te salió en la vista previa de WhatsApp y redes.
- Puntajes equilibrados: cada personaje sale en ~10% de las partidas.
- Vista previa al compartir el link en redes (Open Graph).
- Diseño responsivo, optimizado para móvil y escritorio, en tonos azules y blancos.
- Imágenes en WebP para que cargue rápido.

## Estructura

```
sanrio-quiz/
├── index.html
├── style.css
├── main.js       (preguntas, puntajes y descripciones de los personajes)
├── favicon.png
├── r/            (una página por personaje, solo para la vista previa al compartir)
└── assets/       (imágenes .webp, og.jpg y share/ con la vista previa de cada personaje)
```

## Uso

Abre `index.html` en tu navegador. No necesita instalación.

## Dependencias

- [Chart.js 4.4.1](https://www.chartjs.org/) (CDN incluido en el HTML)

## Créditos

- Idea de Sinai ♥

---

¡Disfruta el quiz y comparte tu resultado con tus amigos!
