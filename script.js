// Funciones de sonido
function playCorrectsound() {
  const sound = document.getElementById("bien");
  sound.currentTime = 0;
  sound.play();
}

function playErrorsound() {
  const sound = document.getElementById("mal");
  sound.currentTime = 0;
  sound.play();
}

// Variables del puntaje
let puntos = 0;
let intentos = 0;
const totalItems = 9; // cantidad total de billetes/monedas
const puntosPorItem = Math.round(100 / totalItems); // 11 puntos por acierto




// el contenedor visual del puntaje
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

// Emparejar Billetes y Monedas
const valores = document.querySelectorAll('.valor');
const billetes = document.querySelectorAll('.billete, .moneda');
const reiniciarBtn = document.getElementById('reiniciar');

// Manejar arrastre
valores.forEach(valor => {
  valor.addEventListener('dragstart', e => {
    e.dataTransfer.setData('value', valor.dataset.value);
  });
});

// Soltar sobre billete o moneda
billetes.forEach(billete => {
  billete.addEventListener('dragover', e => e.preventDefault());
  billete.addEventListener('drop', e => {
    const valorArrastrado = e.dataTransfer.getData('value');

    // Evitar contar dos veces el mismo billete
    if (billete.classList.contains('respondido')) return;

    intentos++;
    billete.classList.add('respondido'); // marca que ya fue evaluado

    if (valorArrastrado === billete.dataset.value) {
      billete.classList.add('correcto');
      playCorrectsound();
      puntos += puntosPorItem;
    } else {
      billete.classList.add('incorrecto');
      playErrorsound();
    }

    // Actualiza el marcador visual
    marcador.textContent = `Puntaje: ${puntos}`;

    // Si ya se evaluaron todos los ítems, mostrar resultado final
    if (intentos === totalItems) {
      setTimeout(() => mostrarResultadoFinal(), 1000);
    }
  });
});

// Reiniciar
reiniciarBtn?.addEventListener('click', () => {
  puntos = 0;
  intentos = 0;
  marcador.textContent = `Puntaje: ${puntos}`;
  billetes.forEach(b => {
    b.style.border = 'none';
    b.classList.remove('correcto', 'incorrecto', 'respondido');
  });
});

function mostrarResultadoFinal() {
  // Crear contenedor del mensaje final
  const mensajeFinal = document.createElement("div");
  mensajeFinal.classList.add("mensaje-final");
  
  let texto = "";
  if (puntos === 100) {
    texto = "🎉 ¡Excelente! Lograste los 100 puntos, eres un campeón🎉";
    playCorrectsound();
    lanzarConfeti();
  } else if (puntos >= 60) {
    texto = `¡Muy bien! Tu puntaje final es ${puntos}/100. ¡Sigue practicando!`;
    playCorrectsound();
    lanzarConfeti();
  } else {
    texto = `Tu puntaje final es ${puntos}/100. Puedes hacerlo mejor la próxima vez.`;
    playErrorsound();
  }

  mensajeFinal.textContent = texto;
  document.body.appendChild(mensajeFinal);

  // Animación de aparición
  setTimeout(() => {
    mensajeFinal.classList.add("visible");
  }, 100);

  // Eliminar mensaje luego de unos segundos
  setTimeout(() => {
    mensajeFinal.classList.remove("visible");
    setTimeout(() => mensajeFinal.remove(), 1000);
  }, 5000);
}


// 🎊 Efecto confeti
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












