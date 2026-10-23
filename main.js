const questions = [
    {
        question: "¿Cuál es tu color favorito?",
        options: [
            { answer: "Rojo", img: "rojo.webp", points: { "Hello Kitty": 5, "My Melody": 3, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 1, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Rosado", img: "rosado.webp", points: { "Hello Kitty": 3, "My Melody": 5, "Cinnamoroll": 1, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Azul", img: "azul.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 3, "Chococat": 0, "Tuxedo Sam": 5, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 1 } },
            { answer: "Verde", img: "verde.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 1, "Kuromi": 0, "Pompompurin": 3, "Keroppi": 5, "Badtz-Maru": 0 } },
            { answer: "Negro", img: "negro.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 3, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 1, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 5 } },
            { answer: "Blanco", img: "blanco.webp", points: { "Hello Kitty": 3, "My Melody": 0, "Cinnamoroll": 5, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 1, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Amarillo", img: "amarillo.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 5, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Morado", img: "morado.webp", points: { "Hello Kitty": 0, "My Melody": 3, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 1 } }
        ]
    },
    {
        question: "¿Qué tipo de comida prefieres?",
        options: [
            { answer: "Galletas", img: "galletas.webp", points: { "Hello Kitty": 3, "My Melody": 5, "Cinnamoroll": 1, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Comida saludable", img: "saludable.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 1, "Chococat": 5, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 3, "Badtz-Maru": 0 } },
            { answer: "Rollos de canela", img: "rollos_canela.webp", points: { "Hello Kitty": 0, "My Melody": 1, "Cinnamoroll": 5, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 3, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Comida japonesa", img: "japonesa.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 3, "Tuxedo Sam": 5, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 1 } },
            { answer: "Pies", img: "pies.webp", points: { "Hello Kitty": 5, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 1, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Pasteles", img: "pasteles.webp", points: { "Hello Kitty": 0, "My Melody": 3, "Cinnamoroll": 1, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Pudín", img: "pudin.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 3, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 5, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Comida rápida", img: "comida_rapida.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 3 } }
        ]
    },
    {
        question: "¿Cómo describes tu personalidad?",
        options: [
            { answer: "Amigable", img: "amigable.webp", points: { "Hello Kitty": 5, "My Melody": 0, "Cinnamoroll": 3, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Creativo/a", img: "creativo.webp", points: { "Hello Kitty": 0, "My Melody": 5, "Cinnamoroll": 0, "Chococat": 3, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 1, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Inteligente y analítico/a", img: "inteligente.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 5, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 1 } },
            { answer: "Travieso/a", img: "travieso.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 3, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 1 } },
            { answer: "Enérgico/a", img: "energico.webp", points: { "Hello Kitty": 1, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 3, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 5, "Badtz-Maru": 0 } },
            { answer: "Rebelde", img: "rebelde.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 3 } },
            { answer: "Divertido/a", img: "divertido.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 5, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Sarcastico/a", img: "sarcastico.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 3, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 5 } }
        ]
    },
    {
        question: "¿Cuál es tu deporte favorito?",
        options: [
            { answer: "Patinaje", img: "patinaje.webp", points: { "Hello Kitty": 3, "My Melody": 1, "Cinnamoroll": 5, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Baile", img: "baile.webp", points: { "Hello Kitty": 1, "My Melody": 5, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 3, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Natación", img: "natacion.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 1, "Chococat": 0, "Tuxedo Sam": 5, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 3, "Badtz-Maru": 0 } },
            { answer: "Golf", img: "golf.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 5, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 1, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Béisbol", img: "beisbol.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 1, "Badtz-Maru": 3 } },
            { answer: "Fútbol", img: "futbol.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 0, "Pompompurin": 3, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Deportes extremos", img: "extremos.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 1, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 3 } },
            { answer: "Voleibol", img: "voleibol.webp", points: { "Hello Kitty": 3, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 1, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 5, "Badtz-Maru": 0 } }
        ]
    },
    {
        question: "¿Cuál es tu pasatiempo favorito?",
        options: [
            { answer: "Cocinar", img: "cocinar.webp", points: { "Hello Kitty": 5, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 1, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 3, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Manualidades", img: "manualidades.webp", points: { "Hello Kitty": 1, "My Melody": 5, "Cinnamoroll": 3, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Escuchar música", img: "musica.webp", points: { "Hello Kitty": 0, "My Melody": 1, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 3, "Badtz-Maru": 0 } },
            { answer: "Leer", img: "leer.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 1, "Chococat": 3, "Tuxedo Sam": 5, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Decorar pasteles", img: "pasteles.webp", points: { "Hello Kitty": 1, "My Melody": 0, "Cinnamoroll": 3, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 5, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Dibujar", img: "dibujar.webp", points: { "Hello Kitty": 0, "My Melody": 3, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 1, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 5 } },
            { answer: "Experimentar con ciencia", img: "ciencia.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 5, "Tuxedo Sam": 1, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 3 } },
            { answer: "Jugar videojuegos", img: "videojuegos.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 3, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 5 } },
            { answer: "Jugar al aire libre", img: "aire_libre.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 0, "Pompompurin": 1, "Keroppi": 3, "Badtz-Maru": 0 } },
            { answer: "Escribir", img: "escribir.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 5, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 3, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Ver películas", img: "peliculas.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 3, "Pompompurin": 1, "Keroppi": 0, "Badtz-Maru": 5 } },
            { answer: "Programar", img: "programar.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 5, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 1, "Badtz-Maru": 3 } },
        ]
    },
    {
        question: "¿Cuál de estos lugares te gusta más?",
        options: [
            { answer: "Jardín", img: "jardin.webp", points: { "Hello Kitty": 5, "My Melody": 3, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 1, "Badtz-Maru": 0 } },
            { answer: "Bosque", img: "bosque.webp", points: { "Hello Kitty": 0, "My Melody": 3, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 5, "Badtz-Maru": 0 } },
            { answer: "Playa", img: "playa.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 5, "Pochacco": 1, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 3, "Badtz-Maru": 0 } },
            { answer: "Montañas", img: "montanas.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 5, "Kuromi": 0, "Pompompurin": 1, "Keroppi": 0, "Badtz-Maru": 3 } },
            { answer: "Parque", img: "parque.webp", points: { "Hello Kitty": 1, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 0, "Tuxedo Sam": 0, "Pochacco": 3, "Kuromi": 0, "Pompompurin": 5, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Noche estrellada", img: "noche_estrellada.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 5, "Chococat": 3, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 1, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 0 } },
            { answer: "Lago", img: "lago.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 3, "Pochacco": 0, "Kuromi": 0, "Pompompurin": 0, "Keroppi": 5, "Badtz-Maru": 0 } },
            { answer: "Noche oscura", img: "noche_oscura.webp", points: { "Hello Kitty": 0, "My Melody": 0, "Cinnamoroll": 0, "Chococat": 1, "Tuxedo Sam": 0, "Pochacco": 0, "Kuromi": 5, "Pompompurin": 0, "Keroppi": 0, "Badtz-Maru": 3 } }
        ]
    }
];

const MAX_SELECTIONS = 2;
const CHART_COLORS = ['#007cf0', '#00b4d8', '#48cae4'];
const SHARE_URL = 'https://sanrio-quiz.vercel.app/';

let scores = {
    "Hello Kitty": 0,
    "My Melody": 0,
    "Cinnamoroll": 0,
    "Pompompurin": 0,
    "Keroppi": 0,
    "Badtz-Maru": 0,
    "Chococat": 0,
    "Tuxedo Sam": 0,
    "Pochacco": 0,
    "Kuromi": 0
};
let currentQuestion = 0;
let answers = []; // Cada elemento es un array con los índices elegidos en esa pregunta
let lastResult = null;

const $ = (id) => document.getElementById(id);

// "Badtz-Maru" -> "assets/badtz_maru.webp"
const characterImage = (name) => `assets/${name.toLowerCase().replace(/[ -]/g, '_')}.webp`;

// "Hello Kitty" -> "https://sanrio-quiz.vercel.app/r/hello-kitty/"
// Cada personaje tiene su propia página para que WhatsApp muestre su foto en la vista previa del link
const characterShareUrl = (name) => `${SHARE_URL}r/${name.toLowerCase().replace(/ /g, '-')}/`;

// Muestra una pantalla con una pequeña animación de entrada
function showScreen(id) {
    ['start-screen', 'quiz-screen', 'result-container'].forEach((screen) => {
        $(screen).classList.toggle('hidden', screen !== id);
    });
    replayAnimation($(id), 'screen-enter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function replayAnimation(el, className) {
    el.classList.remove(className);
    void el.offsetWidth; // fuerza al navegador a reiniciar la animación
    el.classList.add(className);
}

function displayQuestion(index) {
    const question = questions[index];
    if (!Array.isArray(answers[index])) answers[index] = [];

    $('question').textContent = question.question;
    $('progress-label').textContent = `Pregunta ${index + 1} de ${questions.length}`;
    $('progress-fill').style.width = `${(index / questions.length) * 100}%`;

    const optionsContainer = $('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, i) => {
        const wrapper = document.createElement('button');
        wrapper.type = 'button';
        wrapper.className = 'option-wrapper';
        wrapper.setAttribute('aria-pressed', 'false');
        wrapper.onclick = () => toggleOption(index, i, wrapper);

        const box = document.createElement('div');
        box.className = 'option';
        box.innerHTML = `
            <img class="option-img" src="assets/${option.img}" alt="" loading="lazy">
            <span class="option-check" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
            </span>`;
        wrapper.appendChild(box);

        const label = document.createElement('span');
        label.className = 'option-label';
        label.textContent = option.answer;
        wrapper.appendChild(label);

        optionsContainer.appendChild(wrapper);
        setSelected(wrapper, answers[index].includes(i));
    });

    $('prev-button').style.visibility = index === 0 ? 'hidden' : 'visible';
    $('next-button').textContent = index === questions.length - 1 ? 'Ver resultado' : 'Siguiente';
    updateSelectionState(index);
    replayAnimation($('question-container'), 'screen-enter');
}

function setSelected(wrapper, selected) {
    wrapper.classList.toggle('selected', selected);
    wrapper.setAttribute('aria-pressed', String(selected));
}

// Marca o desmarca sin volver a dibujar todas las opciones (así no parpadean las imágenes)
function toggleOption(qIndex, optionIndex, wrapper) {
    const selected = answers[qIndex];
    const pos = selected.indexOf(optionIndex);

    if (pos > -1) {
        selected.splice(pos, 1);
        setSelected(wrapper, false);
    } else if (selected.length >= MAX_SELECTIONS) {
        replayAnimation($('selection-hint'), 'warn');
        return;
    } else {
        selected.push(optionIndex);
        setSelected(wrapper, true);
    }
    updateSelectionState(qIndex);
}

function updateSelectionState(qIndex) {
    const count = answers[qIndex].length;
    const hint = $('selection-hint');
    hint.classList.remove('warn');
    hint.textContent = count === 0 ? `Elige hasta ${MAX_SELECTIONS}` : `${count} de ${MAX_SELECTIONS} elegidas`;
    $('next-button').disabled = count === 0;
}

// Cuántas respuestas elegidas tienen a cada personaje como principal (sirve para desempatar)
let mainPicks = {};

function calculateScores() {
    for (const key in scores) scores[key] = 0;
    mainPicks = {};
    answers.forEach((selectedIndices, qIndex) => {
        selectedIndices.forEach((optionIndex) => {
            const points = questions[qIndex].options[optionIndex].points;
            const best = Math.max(...Object.values(points));
            for (const character in points) {
                scores[character] += points[character];
                if (points[character] === best) mainPicks[character] = (mainPicks[character] || 0) + 1;
            }
        });
    });
}

// Ordena por puntaje; si hay empate, gana el que más veces fue respuesta principal, y si sigue empatado, al azar
function ranking() {
    return Object.entries(scores)
        .map(([name, value]) => ({ name, value, picks: mainPicks[name] || 0, luck: Math.random() }))
        .sort((a, b) => b.value - a.value || b.picks - a.picks || a.luck - b.luck);
}

// Reparte 100% entre los 3 primeros, redondeando de forma que la suma dé exactamente 100
function toPercentages(values) {
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const raw = values.map((v) => (v / total) * 100);
    const result = raw.map(Math.floor);
    let missing = 100 - result.reduce((a, b) => a + b, 0);
    raw.map((v, i) => ({ i, rest: v - Math.floor(v) }))
        .sort((a, b) => b.rest - a.rest)
        .forEach(({ i }) => {
            if (missing > 0) {
                result[i]++;
                missing--;
            }
        });
    return result;
}

function showResult() {
    const top3 = ranking().slice(0, 3);
    const percentages = toPercentages(top3.map((t) => t.value));
    const main = top3[0];
    lastResult = { name: main.name, percentage: percentages[0] };

    showScreen('result-container');
    replayAnimation($('result-container'), 'reveal');

    $('result-name').textContent = main.name;
    $('result-description').textContent = characterDescriptions[main.name] || '';
    $('result-percentage').textContent = `${percentages[0]}% de afinidad`;
    $('result-main-img').src = characterImage(main.name);
    $('result-main-img').alt = main.name;

    $('top3-list').innerHTML = top3.map((t, i) => `
        <li class="top3-item" style="--swatch:${CHART_COLORS[i]}">
            <img src="${characterImage(t.name)}" alt="">
            <span class="top3-name">${i + 1}. ${t.name}</span>
            <span class="top3-pct">${percentages[i]}%</span>
        </li>`).join('');

    drawChart(top3.map((t) => t.name), percentages);
}

function drawChart(labels, data) {
    if (typeof Chart === 'undefined') return; // si el CDN no carga, el resultado igual se ve
    if (window.resultChart) window.resultChart.destroy();
    window.resultChart = new Chart($('result-chart').getContext('2d'), {
        type: 'doughnut',
        data: {
            labels,
            datasets: [{ data, backgroundColor: CHART_COLORS, borderWidth: 2 }]
        },
        options: {
            plugins: {
                legend: { display: false },
                tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%` } }
            },
            cutout: '65%',
            responsive: false,
            animation: { animateRotate: true, duration: 1200 }
        }
    });
}

async function shareResult() {
    if (!lastResult) return;
    const text = `¡Me salió ${lastResult.name} con ${lastResult.percentage}% de afinidad en el Sanrio Quiz! ¿Qué personaje eres tú?`;
    const url = characterShareUrl(lastResult.name);
    const button = $('share-button');

    if (navigator.share) {
        try {
            await navigator.share({ title: 'Sanrio Quiz', text, url });
        } catch (e) {
            // La persona cerró el menú de compartir: no pasa nada
        }
        return;
    }

    try {
        await navigator.clipboard.writeText(`${text} ${url}`);
        button.textContent = '¡Copiado!';
    } catch (e) {
        window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, '_blank', 'noopener');
    }
    setTimeout(() => { button.textContent = 'Compartir resultado'; }, 2000);
}

function startQuiz() {
    currentQuestion = 0;
    answers = [];
    showScreen('quiz-screen');
    displayQuestion(0);
}

$('start-button').onclick = startQuiz;
$('restart-button').onclick = startQuiz;
$('share-button').onclick = shareResult;

$('next-button').onclick = function () {
    if (!answers[currentQuestion] || answers[currentQuestion].length === 0) return;
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion(currentQuestion);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        calculateScores();
        showResult();
    }
};

$('prev-button').onclick = function () {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion(currentQuestion);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};


const characterDescriptions = {
    "Hello Kitty": "Hello Kitty es una figura emblemática de amabilidad y optimismo. Siempre está dispuesta a ayudar a los demás, lo que la convierte en una amiga leal y confiable. Su personalidad amigable la hace popular entre todos, y su capacidad para escuchar y ofrecer apoyo la convierte en una confidente ideal.",
    "My Melody": "My Melody es una conejita dulce y amable, aunque un poco tímida. Siempre busca hacer felices a los demás y es conocida por su gran corazón. Es una amiga cariñosa y comprensiva, que a menudo organiza actividades para alegrar a sus amigos.",
    "Cinnamoroll": "Cinnamoroll es un perrito juguetón y amigable que siempre busca hacer nuevos amigos. Su naturaleza alegre y su deseo de ayudar lo convierten en un compañero encantador. Es muy sociable y disfruta de la compañía de otros, organizando juegos y actividades divertidas.",
    "Chococat": "Chococat es un gato curioso e inteligente, siempre ansioso por aprender y compartir su conocimiento. Su personalidad inquisitiva lo lleva a hacer preguntas y a investigar diversos temas, lo que lo convierte en un buen amigo y compañero de estudio.",
    "Tuxedo Sam": "Tuxedo Sam es un pingüino amigable y un poco torpe que disfruta de la buena comida y la diversión. Su carácter jovial lo hace popular entre sus amigos, aunque a veces su torpeza puede causar situaciones cómicas.",
    "Pochacco": "Pochacco es un perro activo y divertido, amante de los deportes. Su energía contagiosa y su entusiasmo por la actividad física lo convierten en un amigo ideal para aquellos que disfrutan de un estilo de vida activo.",
    "Kuromi": "Kuromi es traviesa y rebelde, pero también tiene un gran corazón. Su personalidad fuerte y su estilo único la hacen destacar entre sus amigos. Aunque a menudo actúa como una antagonista, es leal y siempre está dispuesta a ayudar a sus amigos cuando más lo necesitan.",
    "Pompompurin": "Pompompurin es un golden retriever relajado y amigable que disfruta de la compañía de sus amigos. Su naturaleza tranquila y su amor por la diversión lo convierten en un compañero ideal para pasar el tiempo.",
    "Keroppi": "Keroppi es una rana alegre y enérgica que siempre busca aventuras. Su espíritu aventurero y su entusiasmo lo hacen popular entre sus amigos, y siempre está dispuesto a explorar nuevos lugares.",
    "Badtz-Maru": "Badtz-Maru es un pingüino rebelde y sarcástico, pero tiene un lado dulce que solo sus amigos más cercanos conocen. Su actitud desafiante y su sentido del humor lo convierten en un amigo divertido, aunque a veces puede ser un poco problemático."
};