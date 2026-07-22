// Elementos principales
const cuerpo = document.body;
const pantallaInicial = document.querySelector("#pantalla-inicial");
const abrirCarta = document.querySelector("#abrir-carta");
const carta = document.querySelector("#carta");
const ambiente = document.querySelector("#ambiente");
const brilloCursor = document.querySelector("#brillo-cursor");

const botonNo = document.querySelector("#boton-no");
const botonSi = document.querySelector("#boton-si");
const zonaBotones = document.querySelector("#zona-botones");

const mensaje = document.querySelector("#mensaje-disculpa");
const fraseFinal = document.querySelector("#frase-final");
const titulo = document.querySelector("#titulo-principal");
const sello = document.querySelector("#sello");

const celebracion = document.querySelector("#celebracion");
const corazonParticulas = document.querySelector("#corazon-particulas");

let cartaAbierta = false;
let perdonAceptado = false;

// Genera un numero aleatorio
function aleatorio(minimo, maximo) {
  return Math.random() * (maximo - minimo) + minimo;
}

// Abre el sobre y muestra la carta
function mostrarCarta() {
  if (cartaAbierta) {
    return;
  }

  cartaAbierta = true;
  abrirCarta.disabled = true;
  pantallaInicial.classList.add("abriendo");

  setTimeout(() => {
    pantallaInicial.classList.add("saliendo");
    cuerpo.classList.add("experiencia-activa");
  }, 1050);

  setTimeout(() => {
    pantallaInicial.hidden = true;
  }, 1750);
}

// Comprueba si dos areas se cruzan
function seCruzan(areaUno, areaDos, margen = 12) {
  return !(
    areaUno.derecha + margen < areaDos.izquierda ||
    areaUno.izquierda > areaDos.derecha + margen ||
    areaUno.abajo + margen < areaDos.arriba ||
    areaUno.arriba > areaDos.abajo + margen
  );
}

// Mueve el boton No
function moverBotonNo(evento) {
  if (perdonAceptado) {
    return;
  }

  if (evento) {
    evento.preventDefault();
  }

  const margen = 7;
  const anchoZona = zonaBotones.clientWidth;
  const altoZona = zonaBotones.clientHeight;
  const anchoNo = botonNo.offsetWidth;
  const altoNo = botonNo.offsetHeight;

  const limiteX = Math.max(margen, anchoZona - anchoNo - margen);
  const limiteY = Math.max(margen, altoZona - altoNo - margen);

  const zonaRect = zonaBotones.getBoundingClientRect();
  const siPantalla = botonSi.getBoundingClientRect();

  const areaSi = {
    izquierda: siPantalla.left - zonaRect.left,
    derecha: siPantalla.right - zonaRect.left,
    arriba: siPantalla.top - zonaRect.top,
    abajo: siPantalla.bottom - zonaRect.top
  };

  let nuevaX = limiteX;
  let nuevaY = limiteY;
  let encontrada = false;

  for (let intento = 0; intento < 80; intento += 1) {
    const posibleX = aleatorio(margen, limiteX);
    const posibleY = aleatorio(margen, limiteY);

    const areaNo = {
      izquierda: posibleX,
      derecha: posibleX + anchoNo,
      arriba: posibleY,
      abajo: posibleY + altoNo
    };

    if (!seCruzan(areaNo, areaSi, 13)) {
      nuevaX = posibleX;
      nuevaY = posibleY;
      encontrada = true;
      break;
    }
  }

  if (!encontrada) {
    nuevaX = Math.max(margen, anchoZona - anchoNo - margen);
    nuevaY = Math.max(margen, altoZona - altoNo - margen);
  }

  botonNo.style.transform = "none";
  botonNo.style.left = `${nuevaX}px`;
  botonNo.style.top = `${nuevaY}px`;
}

// Crea corazones flotantes
function crearCorazones() {
  const colores = [
    "#7197ef",
    "#a998e0",
    "#e49ab7",
    "#ffffff",
    "#87b4ff"
  ];

  for (let indice = 0; indice < 42; indice += 1) {
    const corazon = document.createElement("span");

    corazon.className = "corazon-animado";
    corazon.textContent = Math.random() > 0.35 ? "♥" : "♡";

    corazon.style.setProperty("--posicion", `${aleatorio(2, 98)}%`);
    corazon.style.setProperty("--tamano", `${aleatorio(11, 27)}px`);
    corazon.style.setProperty("--duracion", `${aleatorio(3.8, 6.5)}s`);
    corazon.style.setProperty("--retraso", `${aleatorio(0, 2)}s`);

    corazon.style.setProperty(
      "--desplazamiento",
      `${aleatorio(-110, 110)}px`
    );

    corazon.style.setProperty(
      "--rotacion",
      `${aleatorio(-45, 45)}deg`
    );

    corazon.style.setProperty(
      "--color",
      colores[Math.floor(Math.random() * colores.length)]
    );

    celebracion.appendChild(corazon);

    corazon.addEventListener("animationend", () => {
      corazon.remove();
    });
  }
}

// Dibuja un corazon usando particulas
function dibujarCorazonParticulas() {
  const cantidad = 72;
  const colores = ["#ffffff", "#8db2ff", "#e9a6bd", "#b9a9e8"];

  corazonParticulas.innerHTML = "";
  corazonParticulas.classList.remove("desaparecer");

  for (let indice = 0; indice < cantidad; indice += 1) {
    const angulo = (Math.PI * 2 * indice) / cantidad;

    const x = 16 * Math.pow(Math.sin(angulo), 3);

    const y = -(
      13 * Math.cos(angulo) -
      5 * Math.cos(2 * angulo) -
      2 * Math.cos(3 * angulo) -
      Math.cos(4 * angulo)
    );

    const particula = document.createElement("span");
    particula.className = "particula-corazon";

    particula.style.setProperty("--x", `${x * 7}px`);
    particula.style.setProperty("--y", `${y * 7}px`);
    particula.style.setProperty("--tamano", `${aleatorio(4, 8)}px`);

    particula.style.setProperty(
      "--retraso",
      `${indice * 0.012}s`
    );

    particula.style.setProperty(
      "--color",
      colores[indice % colores.length]
    );

    corazonParticulas.appendChild(particula);

    requestAnimationFrame(() => {
      particula.classList.add("visible");
    });
  }

  setTimeout(() => {
    corazonParticulas.classList.add("desaparecer");
  }, 2600);

  setTimeout(() => {
    corazonParticulas.innerHTML = "";
  }, 3500);
}

// Acepta el perdon
function aceptarPerdon() {
  if (perdonAceptado) {
    return;
  }

  perdonAceptado = true;

  botonSi.disabled = true;
  botonNo.disabled = true;

  zonaBotones.classList.add("oculta");
  titulo.classList.add("cambiando");
  mensaje.classList.add("cambiando");

  setTimeout(() => {
    titulo.innerHTML = `
      <span class="nombre">Gracias, Malory.</span>
      <span class="pregunta">Voy a hacerlo mejor.</span>
    `;

    mensaje.textContent =
      "Gracias por perdonarme y darme otra oportunidad. " +
      "Prometo demostrarte con acciones que puedo hacerlo mejor 💙";

    carta.classList.add("estado-perdonado");
    sello.classList.add("aceptado");

    titulo.classList.remove("cambiando");
    mensaje.classList.remove("cambiando");
    fraseFinal.setAttribute("aria-hidden", "false");

    crearCorazones();
    dibujarCorazonParticulas();
  }, 320);
}

// Efecto 3D y movimiento del fondo
function moverProfundidad(evento) {
  if (!cartaAbierta || evento.pointerType === "touch") {
    return;
  }

  const ancho = window.innerWidth;
  const alto = window.innerHeight;

  const porcentajeX = evento.clientX / ancho - 0.5;
  const porcentajeY = evento.clientY / alto - 0.5;

  carta.style.setProperty(
    "--rotacion-y",
    `${porcentajeX * 3.5}deg`
  );

  carta.style.setProperty(
    "--rotacion-x",
    `${porcentajeY * -3.5}deg`
  );

  ambiente.style.transform =
    `translate(${porcentajeX * -12}px, ${porcentajeY * -12}px)`;

  brilloCursor.style.left = `${evento.clientX}px`;
  brilloCursor.style.top = `${evento.clientY}px`;
  brilloCursor.style.opacity = "1";
}

// Restablece la inclinacion
function restablecerProfundidad() {
  carta.style.setProperty("--rotacion-x", "0deg");
  carta.style.setProperty("--rotacion-y", "0deg");
  ambiente.style.transform = "translate(0, 0)";
}

// Eventos
abrirCarta.addEventListener("click", mostrarCarta);

botonNo.addEventListener("pointerenter", moverBotonNo);
botonNo.addEventListener("pointerdown", moverBotonNo);

botonNo.addEventListener("click", (evento) => {
  evento.preventDefault();
  moverBotonNo(evento);
});

botonSi.addEventListener("click", aceptarPerdon);

window.addEventListener("pointermove", moverProfundidad);
window.addEventListener("pointerleave", restablecerProfundidad);