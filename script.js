const TOPICS = [
  {
    id: "basics", label: "Fundamentos",
    questions: [
      { type: "mc", text: "¿Cuál es el comando para verificar la versión de Git?", options: ["git version", "git --version", "git -v", "git check"], answer: "git --version", explanation: "git --version es el estándar para consultar la versión instalada." },
      { type: "fill", text: "Inicializá un nuevo repositorio local:", code: "git ___", answer: "init", explanation: "init crea la carpeta oculta .git donde se guarda todo el historial." },
      { type: "mc", text: "¿Qué comando muestra el estado del repositorio?", options: ["git status", "git log", "git check", "git info"], answer: "git status", explanation: "Status te dice qué archivos cambiaste y qué está en staging." }
    ]
  },
  {
    id: "staging", label: "Archivos y Commits",
    questions: [
      { type: "fill", text: "Agregá todos los archivos al área de staging:", code: "git add ___", answer: ".", explanation: "El punto (.) le dice a Git que agregue todo lo nuevo o modificado." },
      { type: "fill", text: "Hacé un commit con el mensaje 'v1':", code: 'git commit ___ "v1"', answer: "-m", explanation: "El flag -m es para escribir el mensaje directamente en la terminal." },
      { type: "mc", text: "¿Cómo ves el historial de commits realizados?", options: ["git history", "git show", "git log", "git list"], answer: "git log", explanation: "Log te muestra la lista de todos los commits hechos hasta ahora." }
    ]
  },
  {
    id: "undo", label: "Deshacer (Undo)",
    questions: [
      { type: "mc", text: "¿Cómo corregís el mensaje del último commit?", options: ["git commit --fix", "git commit --amend", "git commit --edit", "git commit --redo"], answer: "git commit --amend", explanation: "Amend permite 'enmendar' el último commit sin crear uno nuevo." },
      { type: "fill", text: "Volvé atrás (reset) de forma suave (soft):", code: "git reset ___", answer: "--soft", explanation: "El reset soft borra el commit pero mantiene tus cambios en los archivos." }
    ]
  },
  {
    id: "branches", label: "Ramas",
    questions: [
      { type: "mc", text: "¿Comando para crear una rama Y cambiarte a ella?", options: ["git branch -new", "git checkout -b", "git switch -c", "git branch -go"], answer: "git checkout -b", explanation: "Es el atajo más usado para no tener que hacer dos comandos por separado." },
      { type: "fill", text: "Fusioná la rama 'dev' en la actual:", code: "git ___ dev", answer: "merge", explanation: "Merge une los cambios de 'dev' con la rama donde estés parado." }
    ]
  },
  {
    id: "github", label: "Remotos y GitHub",
    questions: [
      { type: "fill", text: "Descargá un repositorio de internet por primera vez:", code: "git ___ [url]", answer: "clone", explanation: "Clone descarga todo el proyecto y configura el origen automáticamente." },
      { type: "mc", text: "¿Qué comando sube tus commits al servidor?", options: ["git pull", "git send", "git push", "git upload"], answer: "git push", explanation: "Push 'empuja' tus cambios locales hacia el repositorio remoto." },
      { type: "fill", text: "Traé y fusioná cambios del servidor:", code: "git ___", answer: "pull", explanation: "Pull es igual a hacer un fetch (descargar) seguido de un merge (unir)." }
    ]
  },
  {
    id: "ignore", label: "Ignorar",
    questions: [
      { type: "mc", text: "¿Cómo se llama el archivo para ignorar carpetas?", options: [".gitconfig", ".gitignore", ".gitinfo", ".gitexclude"], answer: ".gitignore", explanation: "Es fundamental para no subir archivos basura o carpetas pesadas al servidor." },
      { type: "fill", text: "Para ignorar todos los archivos .txt escribís:", code: "___", answer: "*.txt", explanation: "El asterisco funciona como comodín para cualquier nombre de archivo." }
    ]
  },
    {
  id: "avanzado", label: "Avanzado",
  questions: [
    {
      type: "mc",
      text: "¿Qué diferencia hay entre git fetch y git pull?",
      options: ["Son exactamente iguales", "fetch solo descarga, pull descarga y fusiona", "pull solo descarga, fetch descarga y fusiona", "fetch elimina ramas remotas"],
      answer: "fetch solo descarga, pull descarga y fusiona",
      explanation: "git pull es un atajo que hace git fetch + git merge en un solo paso."
    },
    {
      type: "fill",
      text: "Completá para ver todas las ramas remotas:",
      code: "git branch ___",
      answer: "-r",
      explanation: "El flag -r lista todas las ramas que existen en el repositorio remoto."
    },
    {
      type: "mc",
      text: "¿Qué hace git stash?",
      options: ["Elimina todos los commits", "Guarda cambios temporalmente sin hacer commit", "Crea una rama nueva", "Fusiona dos ramas"],
      answer: "Guarda cambios temporalmente sin hacer commit",
      explanation: "stash es útil cuando necesitás cambiar de rama pero no querés perder los cambios actuales."
    },
    {
      type: "fill",
      text: "Recuperá los cambios guardados con stash:",
      code: "git stash ___",
      answer: "pop",
      explanation: "stash pop recupera el último stash guardado y lo elimina de la pila."
    },
    {
      type: "mc",
      text: "¿Qué comando muestra quién modificó cada línea de un archivo?",
      options: ["git log", "git show", "git blame", "git diff"],
      answer: "git blame",
      explanation: "git blame muestra el autor y el commit de cada línea de un archivo. Útil para rastrear cambios."
    }
   ]
  },
  {
  id: "tags", label: "Tags y Más",
  questions: [
    {
      type: "fill",
      text: "Completá para crear un tag en el commit actual:",
      code: "git ___ v1.0",
      answer: "tag",
      explanation: "Los tags marcan puntos importantes del historial, como versiones de lanzamiento."
    },
    {
      type: "mc",
      text: "¿Qué hace git rebase?",
      options: ["Elimina el historial", "Mueve o reaplica commits sobre otra base", "Crea un repositorio nuevo", "Descarga cambios remotos"],
      answer: "Mueve o reaplica commits sobre otra base",
      explanation: "rebase reescribe el historial moviendo commits. Genera un historial más limpio que merge."
    },
    {
      type: "fill",
      text: "Completá para ver las diferencias entre staging y el último commit:",
      code: "git ___ --staged",
      answer: "diff",
      explanation: "git diff --staged muestra exactamente qué líneas van a entrar en el próximo commit."
    },
    {
      type: "mc",
      text: "¿Cómo eliminás una rama local que ya no necesitás?",
      options: ["git branch --remove rama", "git delete rama", "git branch -d rama", "git remove branch rama"],
      answer: "git branch -d rama",
      explanation: "El flag -d elimina la rama solo si ya fue fusionada. Usá -D para forzar el borrado."
    },
    {
      type: "fill",
      text: "Completá para subir un tag al repositorio remoto:",
      code: "git push origin ___",
      answer: "v1.0",
      explanation: "Los tags no se suben automáticamente con git push, hay que especificarlos o usar --tags para subirlos todos."
    }
    ]
  }
];

let selectedTopicIds = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedValue = null;

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('topicGrid');
    grid.innerHTML = TOPICS.map(t => `
        <div class="topic-chip" id="chip-${t.id}" onclick="toggleTopic('${t.id}')">${t.label}</div>
    `).join('');
});

function toggleTopic(id) {
    const idx = selectedTopicIds.indexOf(id);
    if (idx > -1) selectedTopicIds.splice(idx, 1);
    else selectedTopicIds.push(id);
    document.getElementById(`chip-${id}`).classList.toggle('selected');
}

function startQuiz() {
    let pool = selectedTopicIds.length > 0 ? TOPICS.filter(t => selectedTopicIds.includes(t.id)) : TOPICS;
    currentQuestions = pool.flatMap(t => t.questions).sort(() => Math.random() - 0.5);
    if (currentQuestions.length === 0) return alert("Seleccioná al menos un tema");
    currentIndex = 0; score = 0;
    showScreen('quizScreen');
    renderQuestion();
}

function renderQuestion() {
    const q = currentQuestions[currentIndex];
    selectedValue = null;
    document.getElementById('topicLabel').innerText = q.type === 'mc' ? 'Opción Múltiple' : 'Completar';
    document.getElementById('questionCounter').innerText = `${currentIndex + 1} / ${currentQuestions.length}`;
    document.getElementById('progressBar').style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;
    document.getElementById('btnCheck').style.display = 'block';
    document.getElementById('btnCheck').disabled = true;
    document.getElementById('btnNext').style.display = 'none';
    document.getElementById('feedback').style.display = 'none';

    const container = document.getElementById('questionContent');
    if (q.type === 'mc') {
        container.innerHTML = `<p class="question-text">${q.text}</p><div class="options-list">${q.options.map(o => `<button class="opt-btn" onclick="selectMC(this, '${o}')">${o}</button>`).join('')}</div>`;
    } else {
        container.innerHTML = `<p class="question-text">${q.text}</p><div class="code-box">${q.code.replace('___', '<span style="color:var(--green)">___</span>')}</div><input type="text" id="fillInput" class="fill-input" placeholder="Tu respuesta..." oninput="validateFill(this)">`;
    }
}

function selectMC(btn, val) {
    document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedValue = val;
    document.getElementById('btnCheck').disabled = false;
}

function validateFill(input) { document.getElementById('btnCheck').disabled = input.value.trim().length === 0; }

function checkAnswer() {
    const q = currentQuestions[currentIndex];
    let isCorrect = false;
    if (q.type === 'mc') {
        isCorrect = (selectedValue === q.answer);
        document.querySelectorAll('.opt-btn').forEach(b => {
            if (b.innerText === q.answer) b.classList.add('correct');
            else if (b.classList.contains('selected')) b.classList.add('wrong');
        });
    } else {
        const val = document.getElementById('fillInput').value.trim().toLowerCase();
        isCorrect = (val === q.answer.toLowerCase());
    }
    if (isCorrect) score++;
    document.getElementById('feedback').style.display = 'block';
    document.getElementById('feedbackText').innerText = isCorrect ? "✅ ¡Muy bien!" : "❌ Incorrecto";
    document.getElementById('feedbackText').style.color = isCorrect ? "var(--green)" : "var(--red)";
    document.getElementById('explanationBox').innerText = q.explanation;
    document.getElementById('btnCheck').style.display = 'none';
    document.getElementById('btnNext').style.display = 'block';
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < currentQuestions.length) renderQuestion();
    else showResults();
}

function showResults() {
    showScreen('resultScreen');
    document.getElementById('finalScore').innerText = score;
    document.getElementById('totalQuestions').innerText = currentQuestions.length;
    document.getElementById('resultBarFill').style.width = `${(score / currentQuestions.length) * 100}%`;
    document.getElementById('resultMsg').innerText = score > (currentQuestions.length / 2) ? "¡Buen trabajo! Estás listo para el examen." : "Seguí practicando un poco más.";
}

function showScreen(id) { document.querySelectorAll('.screen').forEach(s => s.classList.remove('active')); document.getElementById(id).classList.add('active'); }
function goHome() { showScreen('startScreen'); }
function restartQuiz() { startQuiz(); }
