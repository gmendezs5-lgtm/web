
document.addEventListener("DOMContentLoaded", () => {
  // Config
  const nivelesTotales = 10;
  const puntosPorNivel = 10; // cada nivel vale 10 puntos
  const rangoMin = 50;
  const rangoMax = 500;

  // Elementos 
  const zonaSuma = document.getElementById('zonaSuma');
  const paleta = document.getElementById('paleta');
  const totalEl = document.getElementById('totalAcumulado');
  const metaEl = document.getElementById('meta');
  const nivelEl = document.getElementById('nivelActual');
  const puntajeEl = document.getElementById('puntajeNiveles');
  const btnSiguiente = document.getElementById('btnSiguiente');
  const btnReintentar = document.getElementById('btnReintentar');
  const audioBien = document.getElementById('audioBien');
  const audioMal = document.getElementById('audioMal');

  // Estado
  let niveles = [];
  let nivelIndex = 0;
  let puntaje = 0;
  let total = 0;

  // Crear 10 metas aleatorias entre rangoMin y rangoMax (redondeadas a 5)
  function generarMetas() {
    const metas = [];
    for (let i = 0; i < nivelesTotales; i++) {
      let valor = Math.round((Math.random() * (rangoMax - rangoMin) + rangoMin) / 5) * 5;
      // asegurar variedad y que no sea cero
      if (valor < rangoMin) valor = rangoMin;
      metas.push(valor);
    }
    return metas;
  }

  niveles = generarMetas();
  updateUI();

  // Drag & drop: hacer los billetes arrastrables (clonar al arrastrar)
  paleta.querySelectorAll('.billete-item').forEach(item => {
    item.addEventListener('dragstart', e => {
      e.dataTransfer.setData('value', item.dataset.value);
      // guardar HTML para clonar si hace falta
      e.dataTransfer.setData('html', item.outerHTML);
    });
  });

  // Permitir soltar en la zona
  zonaSuma.addEventListener('dragover', e => e.preventDefault());
  zonaSuma.addEventListener('drop', e => {
    e.preventDefault();
    const value = parseFloat(e.dataTransfer.getData('value')) || 0;
    // crear clon visual dentro de zona (para poder eliminarlo después)
    const clon = document.createElement('div');
    clon.className = 'drop-billete';
    clon.dataset.value = value;
    // puedes mostrar mini imagen dentro
    const img = document.createElement('img');
    // buscamos la imagen original por valor (primera coincidencia)
    const origen = Array.from(paleta.querySelectorAll('.billete-item')).find(b => b.dataset.value === String(value));
    if (origen) {
      const src = origen.querySelector('img')?.src || '';
      img.src = src;
      img.alt = `Q${value}`;
      img.style.maxWidth = '100%';
      img.style.maxHeight = '100%';
      clon.appendChild(img);
    } else {
      clon.textContent = `Q${value}`;
    }

    // añadir funcionalidad: al hacer clic en el billete dentro de la zona, se elimina y resta al total
    clon.addEventListener('click', () => {
      // eliminar del DOM y restar
      zonaSuma.removeChild(clon);
      total = Math.max(0, total - value);
      zonaSuma.classList.remove('error','tocado');
      totalEl.textContent = total;
      // desactivar siguiente si total ya no es meta exacta
      btnSiguiente.disabled = true;
    });

    zonaSuma.appendChild(clon);
    total += value;
    totalEl.textContent = total;

    // Evaluar estado
    if (total === niveles[nivelIndex]) {
      // éxito
      zonaSuma.classList.add('tocado');
      zonaSuma.classList.remove('error');
      audioBien.currentTime = 0; audioBien.play();
      puntaje += puntosPorNivel;
      puntajeEl.textContent = puntaje;
      btnSiguiente.disabled = false;
      lanzarConfeti(); // efecto confeti
    } else if (total > niveles[nivelIndex]) {
      // error (se permite seguir intentando quitando billetes)
      zonaSuma.classList.add('error');
      zonaSuma.classList.remove('tocado');
      audioMal.currentTime = 0; audioMal.play();
      btnSiguiente.disabled = true;
    } else {
      // ni llegó ni pasó: estado neutro
      zonaSuma.classList.remove('error','tocado');
      btnSiguiente.disabled = true;
    }
  });

  // Botón siguiente nivel
  btnSiguiente.addEventListener('click', () => {
    // pasar al siguiente nivel
    nivelIndex++;
    if (nivelIndex >= nivelesTotales) {
      // fin del juego
      mostrarFinal();
      return;
    }
    // reset zona
    limpiarZona();
    updateUI();
  });

  // Reintentar nivel actual: limpiar zona y dejar puntaje como estaba antes del éxito
  btnReintentar.addEventListener('click', () => {
    // No quitar puntos; solo limpiar acumulado de este nivel
    limpiarZona();
  });

  // Utilidades
  function updateUI() {
    nivelEl.textContent = nivelIndex + 1;
    metaEl.textContent = niveles[nivelIndex];
    puntajeEl.textContent = puntaje;
    total = 0;
    totalEl.textContent = total;
    zonaSuma.classList.remove('error','tocado');
    btnSiguiente.disabled = true;
  }

  function limpiarZona() {
    total = 0;
    totalEl.textContent = total;
    // eliminar hijos con clase drop-billete
    Array.from(zonaSuma.querySelectorAll('.drop-billete')).forEach(n => n.remove());
    zonaSuma.classList.remove('error','tocado');
    btnSiguiente.disabled = true;
  }


  

  // Mostrar final con mensaje + confeti
  function mostrarFinal() {
    // contenedor del mensaje
    const mensaje = document.createElement('div');
    mensaje.className = 'mensaje-final';
    mensaje.textContent = `🎉 ¡Completaste los ${nivelesTotales} niveles! Puntaje final: ${puntaje}/100`;
    document.body.appendChild(mensaje);
    setTimeout(()=> mensaje.classList.add('visible'), 80);
    audioBien.currentTime = 0; audioBien.play();
    lanzarConfeti(120);
    // ocultar después
    setTimeout(()=> {
      mensaje.classList.remove('visible');
      setTimeout(()=> mensaje.remove(), 600);
    }, 5000);
  }

  function lanzarConfeti() {
  const confetiContainer = document.createElement("div");
  confetiContainer.classList.add("confeti-container");
  confetiContainer.style.position = "fixed";
  confetiContainer.style.top = "0";
  confetiContainer.style.left = "0";
  confetiContainer.style.width = "100%";
  confetiContainer.style.height = "100%";
  confetiContainer.style.pointerEvents = "none";
  confetiContainer.style.overflow = "hidden";
  document.body.appendChild(confetiContainer);

  // Crear confetis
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

  // Animación del confeti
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

  //  Cuando termine el confeti (después de 4 segundos), reiniciamos el juego automáticamente
  setTimeout(() => {
      confetiContainer.remove();
      reiniciarJuego(); // aquí reiniciamos todo automáticamente
    }, 4000);
  }


  function reiniciarJuego() {
    // Reiniciar variables globales
    puntos = 0;
    nivelActual = 1;
    totalAcumulado = 0;

    // Actualizar interfaz
    document.getElementById("puntaje").textContent = `Puntaje: ${puntos}`;
    document.getElementById("nivel").textContent = `Nivel ${nivelActual}`;
    document.getElementById("meta").textContent = `Crea la cantidad de Q${metasPorNivel[nivelActual - 1]}`;
    document.getElementById("acumulado").textContent = `Total acumulado: Q0`;

    // Limpiar área de juego y mensaje final
    const zonaJuego = document.getElementById("zonaJuego");
    if (zonaJuego) zonaJuego.innerHTML = "";

    const mensajeFinal = document.querySelector(".mensaje-final");
    if (mensajeFinal) mensajeFinal.remove();

    // Volver a iniciar el primer nivel
    iniciarNivel(nivelActual);
  }
});




