// ============================================================
//  GIT QUIZ — script.js
// ============================================================

const TOPICS = [
  {
    id: "install", label: "Instalación",
    questions: [
      {
        type: "mc",
        text: "¿Cuál es el comando para verificar la versión de Git instalada?",
        options: ["git version", "git --version", "git -v", "git check"],
        answer: "git --version",
        explanation: "git --version imprime la versión actual de Git instalada en tu sistema."
      },
      {
        type: "fill",
        text: "Completá el comando para ver la versión de Git:",
        code: "git ___",
        answer: "--version",
        explanation: "El flag --version le indica a Git que imprima su versión."
      },
      {
        type: "mc",
        text: "¿Desde dónde se descarga Git oficialmente?",
        options: ["github.com", "git-scm.com", "git.org", "bitbucket.org"],
        answer: "git-scm.com",
        explanation: "El sitio oficial de Git es git-scm.com donde podés descargar el instalador."
      }
    ]
  },
  {
    id: "config", label: "Configuración",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para configurar tu nombre de usuario globalmente:",
        code: 'git config --global user.___  "TuNombre"',
        answer: "name",
        explanation: "user.name define el nombre que aparecerá en tus commits."
      },
      {
        type: "fill",
        text: "Completá el comando para configurar tu email globalmente:",
        code: 'git config --global user.___  "tu@email.com"',
        answer: "email",
        explanation: "user.email define el email asociado a tus commits."
      },
      {
        type: "mc",
        text: "¿Qué flag hace que la configuración aplique a todos los repositorios del sistema?",
        options: ["--local", "--system", "--global", "--all"],
        answer: "--global",
        explanation: "--global guarda la configuración en el archivo ~/.gitconfig del usuario actual."
      }
    ]
  },
  {
    id: "getstarted", label: "Primeros Pasos",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para inicializar un nuevo repositorio Git:",
        code: "git ___",
        answer: "init",
        explanation: "git init crea un repositorio vacío o reinicializa uno existente."
      },
      {
        type: "mc",
        text: "¿Qué carpeta oculta crea Git al inicializar un repositorio?",
        options: [".git", ".gitrepo", ".repo", ".svn"],
        answer: ".git",
        explanation: "La carpeta .git contiene toda la información del repositorio: historial, ramas, configuración, etc."
      },
      {
        type: "mc",
        text: "¿Qué comando muestra el estado actual del repositorio?",
        options: ["git check", "git info", "git status", "git show"],
        answer: "git status",
        explanation: "git status muestra qué archivos fueron modificados, cuáles están en staging y cuáles sin rastrear."
      }
    ]
  },
  {
    id: "newfiles", label: "Nuevos Archivos",
    questions: [
      {
        type: "mc",
        text: "¿Cómo se llaman los archivos que Git no rastrea todavía?",
        options: ["modified", "staged", "untracked", "ignored"],
        answer: "untracked",
        explanation: "Los archivos 'untracked' son nuevos archivos que Git no está siguiendo todavía."
      },
      {
        type: "fill",
        text: "Completá el comando para ver los archivos no rastreados:",
        code: "git ___",
        answer: "status",
        explanation: "git status lista los archivos untracked, modificados y los que están en staging."
      },
      {
        type: "mc",
        text: "¿Qué indica 'Untracked files' en git status?",
        options: [
          "Archivos que fueron eliminados",
          "Archivos nuevos que Git no rastrea",
          "Archivos con conflictos de merge",
          "Archivos ignorados por .gitignore"
        ],
        answer: "Archivos nuevos que Git no rastrea",
        explanation: "Son archivos que existen en tu directorio pero Git aún no los conoce ni guarda cambios de ellos."
      }
    ]
  },
  {
    id: "staging", label: "Staging",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para agregar un archivo al área de staging:",
        code: "git ___ archivo.txt",
        answer: "add",
        explanation: "git add mueve archivos al staging area, preparándolos para el próximo commit."
      },
      {
        type: "fill",
        text: "Completá el comando para agregar TODOS los archivos al staging:",
        code: "git add ___",
        answer: ".",
        explanation: "El punto '.' agrega todos los archivos modificados y nuevos del directorio actual."
      },
      {
        type: "mc",
        text: "¿Cuál es otro nombre para el staging area?",
        options: ["Workspace", "Index", "Cache", "Index y Cache son correctos"],
        answer: "Index y Cache son correctos",
        explanation: "El staging area también se conoce como Index o Cache. Todos son nombres válidos."
      }
    ]
  },
  {
    id: "commit", label: "Commit",
    questions: [
      {
        type: "fill",
        text: "Completá el flag para hacer un commit con mensaje:",
        code: 'git commit ___ "Mi primer commit"',
        answer: "-m",
        explanation: "El flag -m permite escribir el mensaje del commit en la línea de comandos."
      },
      {
        type: "mc",
        text: "¿Qué hace git commit -a -m \"mensaje\"?",
        options: [
          "Agrega todos los archivos nuevos y hace commit",
          "Hace commit de archivos rastreados modificados sin pasar por staging",
          "Cancela el último commit",
          "Muestra el historial de commits"
        ],
        answer: "Hace commit de archivos rastreados modificados sin pasar por staging",
        explanation: "El flag -a hace el stage automáticamente de archivos ya rastreados. No incluye archivos nuevos (untracked)."
      },
      {
        type: "fill",
        text: "Completá para ver el historial de commits:",
        code: "git ___",
        answer: "log",
        explanation: "git log muestra el historial de commits con autor, fecha y mensaje."
      },
      {
        type: "mc",
        text: "¿Qué información NO contiene un commit de Git?",
        options: ["Mensaje", "Autor", "Contraseña del autor", "Fecha"],
        answer: "Contraseña del autor",
        explanation: "Un commit guarda: hash, mensaje, autor, email y fecha. Nunca almacena contraseñas."
      }
    ]
  },
  {
    id: "branch", label: "Ramas",
    questions: [
      {
        type: "mc",
        text: "¿Qué comando lista todas las ramas locales?",
        options: ["git branches", "git branch", "git list", "git show branches"],
        answer: "git branch",
        explanation: "git branch sin argumentos lista todas las ramas locales y marca con * la rama actual."
      },
      {
        type: "mc",
        text: "¿Qué comando crea una rama Y cambia a ella al mismo tiempo?",
        options: ["git branch -new nombre", "git checkout -b nombre", "git switch nombre", "git new nombre"],
        answer: "git checkout -b nombre",
        explanation: "git checkout -b es un atajo que equivale a: git branch nombre + git checkout nombre."
      },
      {
        type: "fill",
        text: "Completá para cambiar a la rama 'main':",
        code: "git ___ main",
        answer: "checkout",
        explanation: "git checkout <rama> cambia tu directorio de trabajo a esa rama."
      }
    ]
  },
  {
    id: "merge", label: "Merge",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para fusionar una rama en la actual:",
        code: "git ___ nombre-rama",
        answer: "merge",
        explanation: "git merge integra los cambios de la rama indicada en la rama donde estás parado."
      },
      {
        type: "mc",
        text: "¿Qué tipo de merge ocurre cuando no hay commits divergentes?",
        options: ["Three-way merge", "Fast-forward", "Rebase merge", "Squash merge"],
        answer: "Fast-forward",
        explanation: "Fast-forward ocurre cuando la rama base no tiene commits nuevos; Git simplemente mueve el puntero."
      },
      {
        type: "mc",
        text: "¿Qué indica un 'merge conflict'?",
        options: [
          "Que las ramas no existen",
          "Que dos ramas modificaron las mismas líneas y Git no puede resolver solo",
          "Que el merge fue exitoso",
          "Que la rama fue eliminada"
        ],
        answer: "Que dos ramas modificaron las mismas líneas y Git no puede resolver solo",
        explanation: "Los conflictos deben resolverse manualmente editando los archivos marcados con <<<<<<< y >>>>>>>."
      },
      {
        type: "fill",
        text: "Tras resolver un conflicto, completá el comando para finalizar el merge:",
        code: "git ___ -m \"merge resuelto\"",
        answer: "commit",
        explanation: "Luego de resolver conflictos y hacer git add, ejecutás git commit para completar el merge."
      }
    ]
  },
  {
    id: "remote", label: "Remoto",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para clonar un repositorio remoto:",
        code: "git ___ https://github.com/usuario/repo.git",
        answer: "clone",
        explanation: "git clone descarga el repositorio completo con todo su historial en tu máquina local."
      },
      {
        type: "mc",
        text: "¿Qué comando sube tus commits locales al remoto?",
        options: ["git upload", "git send", "git push", "git export"],
        answer: "git push",
        explanation: "git push envía los commits de tu rama local al repositorio remoto."
      },
      {
        type: "fill",
        text: "Completá para bajar y fusionar cambios del remoto:",
        code: "git ___ origin main",
        answer: "pull",
        explanation: "git pull equivale a git fetch + git merge. Descarga y fusiona cambios remotos."
      },
      {
        type: "mc",
        text: "¿Cuál es el nombre por defecto del repositorio remoto en Git?",
        options: ["upstream", "main", "origin", "remote"],
        answer: "origin",
        explanation: "Por convención, el remoto principal se llama 'origin'. Es el nombre que git clone asigna automáticamente."
      }
    ]
  },
  {
    id: "revert", label: "Revert / Reset",
    questions: [
      {
        type: "mc",
        text: "¿Cuál es la diferencia principal entre git revert y git reset?",
        options: [
          "No hay diferencia",
          "revert crea un nuevo commit deshaciendo cambios; reset mueve el puntero HEAD",
          "reset es más seguro para repositorios compartidos",
          "revert elimina commits del historial"
        ],
        answer: "revert crea un nuevo commit deshaciendo cambios; reset mueve el puntero HEAD",
        explanation: "git revert es seguro para repositorios compartidos porque no reescribe el historial."
      },
      {
        type: "mc",
        text: "¿Qué hace git reset --hard HEAD~1?",
        options: [
          "Deshace el commit y mantiene los cambios en staging",
          "Deshace el commit y mantiene los archivos modificados",
          "Deshace el commit y ELIMINA todos los cambios permanentemente",
          "Crea un nuevo commit de reversión"
        ],
        answer: "Deshace el commit y ELIMINA todos los cambios permanentemente",
        explanation: "--hard es destructivo: elimina los cambios del commit y del directorio de trabajo."
      },
      {
        type: "fill",
        text: "Completá para deshacer el último commit manteniendo los cambios en staging:",
        code: "git reset ___ HEAD~1",
        answer: "--soft",
        explanation: "--soft deshace el commit pero mantiene los cambios listos en staging para volver a commitear."
      }
    ]
  },
  {
    id: "gitignore", label: ".gitignore",
    questions: [
      {
        type: "mc",
        text: "¿Para qué sirve el archivo .gitignore?",
        options: [
          "Para eliminar archivos del repositorio",
          "Para listar archivos que Git debe ignorar",
          "Para configurar el repositorio remoto",
          "Para guardar el historial de commits"
        ],
        answer: "Para listar archivos que Git debe ignorar",
        explanation: ".gitignore define patrones de archivos/carpetas que Git no debe rastrear (logs, node_modules, .env, etc.)."
      },
      {
        type: "fill",
        text: "¿Cómo ignorás todos los archivos .log en .gitignore?",
        code: "___",
        answer: "*.log",
        explanation: "El asterisco * es un comodín que representa cualquier nombre de archivo con esa extensión."
      },
      {
        type: "mc",
        text: "Si un archivo ya está siendo rastreado, ¿agregarlo a .gitignore lo ignora?",
        options: [
          "Sí, inmediatamente",
          "No, hay que quitarlo del tracking con git rm --cached",
          "Sí, en el próximo commit",
          "No, .gitignore solo funciona para carpetas"
        ],
        answer: "No, hay que quitarlo del tracking con git rm --cached",
        explanation: ".gitignore solo funciona para archivos no rastreados. Si Git ya lo sigue, usá git rm --cached."
      }
    ]
  },
  {
    id: "stash", label: "Stash",
    questions: [
      {
        type: "fill",
        text: "Completá el comando para guardar temporalmente los cambios sin commitear:",
        code: "git ___",
        answer: "stash",
        explanation: "git stash guarda los cambios en una pila temporal y deja el directorio de trabajo limpio."
      },
      {
        type: "mc",
        text: "¿Qué comando recupera el último stash y lo elimina de la pila?",
        options: ["git stash apply", "git stash pop", "git stash restore", "git stash get"],
        answer: "git stash pop",
        explanation: "git stash pop aplica el último stash y lo elimina de la pila. apply lo aplica pero lo mantiene."
      },
      {
        type: "fill",
        text: "Completá para ver todos los stashes guardados:",
        code: "git stash ___",
        answer: "list",
        explanation: "git stash list muestra todos los stashes guardados con su índice y descripción."
      }
    ]
  }
];

// ============================================================
//  ESTADO GLOBAL
// ============================================================
let selectedTopics  = [];
let activeQuestions = [];
let currentIndex    = 0;
let score           = 0;
let selectedOption  = null;
let answered        = false;

// ============================================================
//  INIT
// ============================================================
window.addEventListener("DOMContentLoaded", () => {
  renderTopicChips();
  showScreen("startScreen");
});

function renderTopicChips() {
  const grid = document.getElementById("topicGrid");
  grid.innerHTML = "";
  TOPICS.forEach(t => {
    const chip = document.createElement("button");
    chip.className = "topic-chip";
    chip.dataset.id = t.id;
    chip.innerHTML = `<span class="chip-dot"></span>${t.label}`;
    chip.addEventListener("click", () => toggleTopic(t.id, chip));
    grid.appendChild(chip);
  });
}

function toggleTopic(id, el) {
  if (selectedTopics.includes(id)) {
    selectedTopics = selectedTopics.filter(t => t !== id);
    el.classList.remove("selected");
  } else {
    selectedTopics.push(id);
    el.classList.add("selected");
  }
}

// ============================================================
//  INICIAR QUIZ
// ============================================================
function startQuiz() {
  const topics = selectedTopics.length > 0
    ? TOPICS.filter(t => selectedTopics.includes(t.id))
    : TOPICS;

  activeQuestions = shuffle(topics.flatMap(t => t.questions));
  currentIndex = 0;
  score = 0;

  const label = selectedTopics.length === 1
    ? TOPICS.find(t => t.id === selectedTopics[0])?.label
    : selectedTopics.length === 0 ? "Todos los temas" : "Mixto";
  document.getElementById("topicLabel").textContent = label;

  showScreen("quizScreen");
  loadQuestion();
}

// ============================================================
//  CARGAR PREGUNTA
// ============================================================
function loadQuestion() {
  answered = false;
  selectedOption = null;

  const q   = activeQuestions[currentIndex];
  const tot = activeQuestions.length;

  document.getElementById("questionCounter").textContent = `${currentIndex + 1} / ${tot}`;
  document.getElementById("questionNumber").textContent  = `Pregunta ${String(currentIndex + 1).padStart(2, "0")}`;
  document.getElementById("progressBar").style.width     = `${(currentIndex / tot) * 100}%`;

  // Resetear feedback
  const fb = document.getElementById("feedback");
  fb.style.display = "none";
  fb.className = "feedback";

  // Resetear botones
  const btnCheck = document.getElementById("btnCheck");
  const btnNext  = document.getElementById("btnNext");
  btnCheck.style.display = "inline-flex";
  btnCheck.disabled      = true;
  btnNext.style.display  = "none";

  // Resetear hint
  document.getElementById("actionHint").textContent =
    q.type === "fill" ? "Escribí el comando para continuar" : "Seleccioná una opción para continuar";

  // Ocultar secciones
  document.getElementById("fillSection").style.display = "none";
  document.getElementById("mcSection").style.display   = "none";

  if (q.type === "fill") loadFill(q);
  else                   loadMC(q);
}

function loadFill(q) {
  document.getElementById("fillSection").style.display = "block";
  document.getElementById("fillQuestionText").textContent = q.text;

  const codeEl = document.getElementById("fillCodeBlock");
  codeEl.textContent   = q.code || "";
  codeEl.style.display = q.code ? "block" : "none";

  const input    = document.getElementById("fillInput");
  const btnCheck = document.getElementById("btnCheck");

  input.value           = "";
  input.disabled        = false;
  input.style.borderColor = "";
  input.style.color       = "";

  // Habilitar verificar al escribir
  input.oninput = () => {
    btnCheck.disabled = input.value.trim().length === 0;
    if (!btnCheck.disabled) {
      document.getElementById("actionHint").textContent = "";
    }
  };
  input.onkeydown = (e) => { if (e.key === "Enter") checkAnswer(); };
  input.focus();
}

function loadMC(q) {
  document.getElementById("mcSection").style.display = "block";
  document.getElementById("mcQuestionText").textContent = q.text;

  const codeEl = document.getElementById("mcCodeBlock");
  codeEl.textContent   = q.code || "";
  codeEl.style.display = q.code ? "block" : "none";

  const grid = document.getElementById("optionsGrid");
  grid.innerHTML = "";
  shuffle([...q.options]).forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className    = "option-btn";
    btn.dataset.value = opt;
    btn.innerHTML    = `<span class="opt-letter">${String.fromCharCode(65 + i)}</span>${opt}`;
    btn.addEventListener("click", () => selectOption(btn, opt));
    grid.appendChild(btn);
  });
}

function selectOption(btn, value) {
  if (answered) return;
  selectedOption = value;
  document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");

  // Habilitar verificar
  document.getElementById("btnCheck").disabled = false;
  document.getElementById("actionHint").textContent = "";
}

// ============================================================
//  VERIFICAR
// ============================================================
function checkAnswer() {
  if (answered) return;
  const q = activeQuestions[currentIndex];
  let isCorrect = false;

  if (q.type === "fill") {
    const input = document.getElementById("fillInput");
    if (input.value.trim().length === 0) return;
    isCorrect = input.value.trim().toLowerCase() === q.answer.trim().toLowerCase();
    input.disabled          = true;
    input.style.borderColor = isCorrect ? "var(--green)" : "var(--red)";
    input.style.color       = isCorrect ? "var(--green)" : "var(--red)";
  } else {
    if (!selectedOption) return;
    isCorrect = selectedOption === q.answer;
    document.querySelectorAll(".option-btn").forEach(btn => {
      btn.disabled = true;
      if (btn.dataset.value === q.answer) {
        btn.classList.remove("selected");
        btn.classList.add("correct");
      } else if (btn.dataset.value === selectedOption && !isCorrect) {
        btn.classList.remove("selected");
        btn.classList.add("wrong");
      }
    });
  }

  answered = true;
  if (isCorrect) score++;
  showFeedback(isCorrect, q);

  document.getElementById("btnCheck").style.display = "none";
  document.getElementById("btnNext").style.display  = "inline-flex";
  document.getElementById("actionHint").textContent  = "";
}

function showFeedback(isCorrect, q) {
  const fb = document.getElementById("feedback");
  fb.className = `feedback ${isCorrect ? "correct-fb" : "wrong-fb"}`;
  document.getElementById("feedbackIcon").textContent  = isCorrect ? "✅" : "❌";
  document.getElementById("feedbackText").textContent  =
    isCorrect ? "¡Correcto!" : `Respuesta correcta: ${q.answer}`;
  document.getElementById("explanationBox").textContent = q.explanation;
  fb.style.display = "flex";
}

// ============================================================
//  SIGUIENTE
// ============================================================
function nextQuestion() {
  currentIndex++;
  if (currentIndex >= activeQuestions.length) showResults();
  else loadQuestion();
}

// ============================================================
//  RESULTADOS
// ============================================================
function showResults() {
  const total = activeQuestions.length;
  const pct   = Math.round((score / total) * 100);

  document.getElementById("finalScore").textContent     = score;
  document.getElementById("totalQuestions").textContent = total;

  let emoji, msg;
  if (pct >= 90)      { emoji = "🏆"; msg = "¡Excelente! Estás más que listo para el examen."; }
  else if (pct >= 70) { emoji = "🎉"; msg = "¡Muy bien! Repasá un poco más los detalles."; }
  else if (pct >= 50) { emoji = "💪"; msg = "Vas bien, pero conviene repasar. ¡Volvé a intentarlo!"; }
  else                { emoji = "📖"; msg = "Hay que estudiar un poco más. ¡Leé la teoría y volvé!"; }

  document.getElementById("resultEmoji").textContent = emoji;
  document.getElementById("resultMsg").textContent   = msg;

  setTimeout(() => {
    document.getElementById("resultBarFill").style.width = `${pct}%`;
  }, 200);

  showScreen("resultScreen");
}

// ============================================================
//  NAVEGACIÓN
// ============================================================
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => {
    s.classList.remove("active");
    s.style.display = "none";
  });
  const el = document.getElementById(id);
  el.style.display = "flex";
  el.classList.add("active");
  window.scrollTo(0, 0);
}

function goHome()      { showScreen("startScreen"); }
function restartQuiz() { startQuiz(); }

// ============================================================
//  UTILIDADES
// ============================================================
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}