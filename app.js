console.log("JS cargó ✅");

const btn = document.getElementById("btn");
const reset = document.getElementById("reset");
const msg = document.getElementById("msg");

const theme = document.getElementById("theme");

const nameInput = document.getElementById("name");
const hello = document.getElementById("hello");
const helloMsg = document.getElementById("helloMsg");

let contador = 0;

btn.addEventListener("click", () => {
  contador++;
  msg.textContent = `Clic número ${contador} 🔥`;
});

reset.addEventListener("click", () => {
  contador = 0;
  msg.textContent = "Reiniciado ✅";
});

theme.addEventListener("click", () => {
  document.body.classList.toggle("light");
});

hello.addEventListener("click", () => {
  const nombre = nameInput.value.trim();
  helloMsg.textContent = nombre ? `Hola, ${nombre} :)` : "Escribe tu nombre primero.";
});
// ===== Mini-juego: Adivina el número =====
let secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById("guess");
const guessBtn = document.getElementById("guessBtn");
const newGameBtn = document.getElementById("newGame");
const hint = document.getElementById("hint");
const tries = document.getElementById("tries");

function renderAttempts() {
  tries.textContent = `Intentos: ${attempts}`;
}

function resetGame() {
  secret = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  hint.textContent = "Nuevo número generado 😈 ¡dale!";
  guessInput.value = "";
  renderAttempts();
  guessInput.focus();
}

function handleGuess() {
  const value = Number(guessInput.value);

  if (!value || value < 1 || value > 100) {
    hint.textContent = "Pon un número válido del 1 al 100 👀";
    return;
  }

  attempts++;
  renderAttempts();

  if (value === secret) {
    hint.textContent = `¡BINGO! 🎉 Era ${secret}. Lo lograste en ${attempts} intento(s).`;
  } else if (value < secret) {
    hint.textContent = "Muy bajo 📉 Sube un poco.";
  } else {
    hint.textContent = "Muy alto 📈 Baja un poco.";
  }

  guessInput.select();
}

guessBtn.addEventListener("click", handleGuess);
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});
newGameBtn.addEventListener("click", resetGame);

// Arranca con estado inicial
hint.textContent = "Estoy listo, escribe un número y presiona Probar. Perderas";
renderAttempts();
