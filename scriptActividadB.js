// Funciones de sonido
function playCorrectSound() {
  const sound = document.getElementById("sound-correct");
  sound.currentTime = 0;
  sound.play();
}

function playErrorSound() {
  const sound = document.getElementById("sound-error");
  sound.currentTime = 0;
  sound.play();
}

// Variables de puntaje
let puntos = 0;
let intentos = 0;
const totalItems = 25; // Total de productos
const puntosPorItem = Math.round(100 / totalItems); // 4 puntos por acierto

//  Marcador visual
const marcador = document.createElement("div");
marcador.id = "marcador";
marcador.textContent = `Puntaje: ${puntos}`;
marcador.style.position = "fixed";
marcador.style.top = "10px";
marcador.style.right = "10px";
marcador.style.background = "rgba(255, 215, 0, 0.9)";
marcador.style.color = "#000";
marcador.style.fontSize = "2.6rem";
marcador.style.fontWeight = "bold";
marcador.style.padding = "10px 20px";
marcador.style.borderRadius = "12px";
marcador.style.boxShadow = "0 0 10px gold";
document.body.appendChild(marcador);

//  Lógica principal
document.addEventListener("DOMContentLoaded", () => {
  const productos = document.querySelectorAll(".producto");

  productos.forEach(producto => {
    const precio = parseFloat(producto.querySelector("p").textContent.replace(/Precio:|precio:|Q/g, "").trim());
    const billetes = producto.querySelectorAll(".billete");

    const mensaje = document.createElement("div");
    mensaje.classList.add("mensaje");
    producto.appendChild(mensaje);

    billetes.forEach(billete => {
      billete.addEventListener("click", () => {
        const valor = parseFloat(billete.dataset.value);

        // Evitar doble conteo
        if (producto.classList.contains("respondido")) return;

        producto.classList.remove("correcto", "incorrecto");
        mensaje.style.display = "none";
        intentos++;
        producto.classList.add("respondido");

        if (valor === precio) {
          producto.classList.add("correcto");
          playCorrectSound();
          puntos += puntosPorItem;
          mensaje.textContent = "✅ ¡Muy bien!";
          mensaje.className = "mensaje correcto";
        } else {
          producto.classList.add("incorrecto");
          playErrorSound();
          mensaje.textContent = "❌ Error";
          mensaje.className = "mensaje incorrecto";
        }

        mensaje.style.display = "block";
        marcador.textContent = `Puntaje: ${puntos}`;

        if (intentos === totalItems) {
          setTimeout(() => mostrarResultadoFinal(), 1000);
        }
      });
    });
  });
});

// Resultado final
function mostrarResultadoFinal() {
  const mensajeFinal = document.createElement("div");
  mensajeFinal.classList.add("mensaje-final");

  let texto = "";
  if (puntos === 100) {
    texto = "🎉 ¡Excelente! Lograste los 100 puntos, eres un campeón 🎉";
    playCorrectSound();
    lanzarConfeti();
  } else if (puntos >= 60) {
    texto = `¡Muy bien! Tu puntaje final es ${puntos}/100. ¡Sigue practicando!`;
    playCorrectSound();
    lanzarConfeti();
  } else {
    texto = `Tu puntaje final es ${puntos}/100. Puedes hacerlo mejor la próxima vez.`;
    playErrorSound();
  }

  mensajeFinal.textContent = texto;
  document.body.appendChild(mensajeFinal);

  setTimeout(() => mensajeFinal.classList.add("visible"), 100);
  setTimeout(() => {
    mensajeFinal.classList.remove("visible");
    setTimeout(() => mensajeFinal.remove(), 1000);
  }, 5000);
}

// Confeti
function lanzarConfeti() {
  const confetiContainer = document.createElement("div");
  confetiContainer.style.position = "fixed";
  confetiContainer.style.top = "0";
  confetiContainer.style.left = "0";
  confetiContainer.style.width = "100%";
  confetiContainer.style.height = "100%";
  confetiContainer.style.pointerEvents = "none";
  confetiContainer.style.overflow = "hidden";
  document.body.appendChild(confetiContainer);

  for (let i = 0; i < 80; i++) {
    const confeti = document.createElement("div");
    confeti.style.position = "absolute";
    confeti.style.width = "10px";
    confeti.style.height = "10px";
    confeti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
    confeti.style.left = `${Math.random() * 100}%`;
    confeti.style.top = `-10px`;
    confeti.style.opacity = "0.8";
    confeti.style.borderRadius = "50%";
    confeti.style.animation = `caer ${2 + Math.random() * 3}s linear forwards`;
    confetiContainer.appendChild(confeti);
  }

  const style = document.createElement("style");
  style.textContent = `
    @keyframes caer {
      to {
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  setTimeout(() => confetiContainer.remove(), 4000);
}

// Reiniciar juego
const reiniciarBtn = document.getElementById("reiniciar");

reiniciarBtn?.addEventListener("click", () => {
  puntos = 0;
  intentos = 0;
  marcador.textContent = `Puntaje: ${puntos}`;

  const productos = document.querySelectorAll(".producto");
  productos.forEach(producto => {
    producto.classList.remove("correcto", "incorrecto", "respondido");
    const mensaje = producto.querySelector(".mensaje");
    if (mensaje) {
      mensaje.style.display = "none";
    }
  });
});












