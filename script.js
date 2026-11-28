// --- 1. REFERENCIAS AL DOM ---
const pantalla = document.getElementById("pantalla");
const btnAC = document.getElementById("btn-ac");
const btnIgual = document.getElementById("btn-igual");
const botones = document.querySelectorAll(".teclat button[data-valor]");

// Variable donde guardamos la expresión que escribe el usuario
let expresion = "";

// --- 2. FUNCIÓN DE LOG (interruptor) ---
const ACTIVAR_LOG = true;

/**
 * Muestra un mensaje en la consola si el interruptor está activo.
 * @param {string} texto
 */
function log(texto) {
  if (ACTIVAR_LOG) {
    console.log("[LOG] " + texto);
  }
}

// --- 3. OPERACIONES ARITMÉTICAS ---

/**
 * Realiza una operación aritmética básica.
 * @param {number} num1
 * @param {string} operador
 * @param {number} num2
 * @returns {number}
 * @throws {Error} Si el operador no es válido o se divide entre cero.
 */
function operar(num1, operador, num2) {
  if (operador === "+") return num1 + num2;
  if (operador === "-") return num1 - num2;
  if (operador === "*") return num1 * num2;

  if (operador === "/") {
    if (num2 === 0) {
      throw new Error("No se puede dividir entre cero");
    }
    return num1 / num2;
  }

  if (operador === "%") {
    if (num2 === 0) {
      throw new Error("No se puede calcular el módulo entre cero");
    }
    return num1 % num2;
  }

  throw new Error("Operador desconocido: " + operador);
}

// --- 4. CÁLCULO DE LA EXPRESIÓN ---

/**
 * Evalúa una expresión en texto (ej: "7+3").
 * @param {string} entrada
 * @returns {number}
 * @throws {Error} Si la expresión no es válida.
 */
function calcular(entrada) {
  // Buscamos el operador en la expresión
  let operador = "";
  if (entrada.includes("+")) operador = "+";
  else if (entrada.includes("-")) operador = "-";
  else if (entrada.includes("*")) operador = "*";
  else if (entrada.includes("/")) operador = "/";
  else if (entrada.includes("%")) operador = "%";
  else throw new Error("No hay ningún operador");

  // Separamos los dos números
  const partes = entrada.split(operador);
  if (partes.length !== 2) {
    throw new Error("La expresión debe tener dos números");
  }

  const num1 = parseFloat(partes[0]);
  const num2 = parseFloat(partes[1]);

  if (isNaN(num1) || isNaN(num2)) {
    throw new Error("Entrada no válida");
  }

  log("Calculando: " + num1 + " " + operador + " " + num2);
  return operar(num1, operador, num2);
}

// --- 5. INTERACCIÓN CON LA PÁGINA ---

/**
 * Actualiza el texto de la pantalla.
 * @param {string} texto
 */
function actualizarPantalla(texto) {
  pantalla.textContent = texto;
}

/**
 * Se ejecuta al pulsar un botón numérico u operador.
 * @param {Event} event
 */
function alPulsarTecla(event) {
  const valor = event.target.getAttribute("data-valor");
  expresion += valor;
  actualizarPantalla(expresion);
  log("Expresión actual: " + expresion);
}

/**
 * Se ejecuta al pulsar el botón "=".
 * Aquí está el único try/catch principal del programa.
 */
function alPulsarIgual() {
  if (expresion === "") return;

  try {
    log("Calculando expresión: " + expresion);
    const resultado = calcular(expresion);
    actualizarPantalla(resultado);
    expresion = resultado.toString(); // Permite encadenar operaciones
  } catch (error) {
    log("Error capturado: " + error.message);
    actualizarPantalla("Error");
    expresion = ""; // Reiniciamos tras un error
  }
}

/**
 * Se ejecuta al pulsar "AC". Reinicia la calculadora.
 */
function alPulsarAC() {
  expresion = "";
  actualizarPantalla("0");
  log("Calculadora reiniciada");
}

// --- 6. EVENTOS ---
botones.forEach(function (boton) {
  boton.addEventListener("click", alPulsarTecla);
});

btnIgual.addEventListener("click", alPulsarIgual);
btnAC.addEventListener("click", alPulsarAC);

// --- 7. ARRANQUE ---
log("Calculadora lista. Pulsa los botones para operar.");
