<div align="center">

# Sanrio Quiz

Quiz interactivo que indica qué personaje de Sanrio eres según tus respuestas. Muestra el resultado con un gráfico de afinidad y permite compartirlo en redes con la imagen del personaje obtenido.

[![Jugar](docs/badges/jugar-sanrio-quiz.svg)](https://sanrio-quiz.vercel.app)

![HTML5](docs/badges/html5.svg)
![CSS3](docs/badges/css3.svg)
![JavaScript](docs/badges/javascript.svg)
![Chart.js](docs/badges/chart-js.svg)

</div>

## Acerca del proyecto

El quiz consta de seis preguntas con imágenes, en las que se pueden elegir hasta dos opciones. Al terminar, muestra el personaje con mayor afinidad y un gráfico con los tres primeros. Los puntajes están equilibrados para que cada personaje aparezca en alrededor del 10% de las partidas.

Está construido con HTML, CSS y JavaScript, sin frameworks, y no requiere instalación: basta con abrir `index.html` en el navegador.

## Funcionalidades

- Pantalla de inicio y barra de progreso a lo largo de las preguntas.
- Resultado animado con el personaje principal y un gráfico de afinidad de los tres primeros.
- Botón para compartir el resultado: el enlace muestra la imagen del personaje obtenido en la vista previa de WhatsApp y otras redes.
- Diseño adaptado a teléfono y escritorio, en tonos azules y blancos.
- Imágenes en formato WebP para una carga rápida.

## Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de las pantallas de inicio, preguntas y resultado |
| CSS3 | Estilos, animaciones y diseño adaptable |
| JavaScript | Preguntas, cálculo de puntajes y lógica para compartir |
| Chart.js 4.4.1 | Gráfico de afinidad del resultado, cargado desde CDN |
| Open Graph | Vista previa del resultado al compartir el enlace en redes |

## Estructura del proyecto

```
sanrio-quiz/
├── index.html      Estructura de la página
├── style.css       Estilos y animaciones
├── main.js         Preguntas, puntajes y descripciones de los personajes
├── favicon.png
├── r/              Una página por personaje, usada solo para la vista previa al compartir
└── assets/         Imágenes en WebP, imagen general para redes (og.jpg)
                    y carpeta share/ con la vista previa de cada personaje
```

## Créditos

Idea de Sinai ♥

## Autor

Desarrollado por **Sneider Araque**.

[![GitHub](docs/badges/github-sneider22.svg)](https://github.com/Sneider22)
