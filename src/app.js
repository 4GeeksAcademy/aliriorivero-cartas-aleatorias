import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {

   // 1. Fondo verde de la mesa
  document.body.style.backgroundColor = "green";

  // 2. Contenedor raíz
  const root = document.querySelector("#root");

  // 3. Crear la carta base
  const cardDiv = document.createElement("div");
  cardDiv.classList.add("card", "d-flex", "flex-column", "justify-content-between");
  root.appendChild(cardDiv);

  // 4. Palos disponibles
  const pintas = ["♦", "♥", "♠", "♣"];

  // 5. Elegir un palo aleatorio
  const pintaRandomIndex = Math.floor(Math.random() * pintas.length);
  const pinta = pintas[pintaRandomIndex];

  // 6. Elegir un valor aleatorio entre 2 y 10
  const valor = Math.floor(Math.random() * 9) + 2; // 2–10

  // 7. Determinar color según el palo
  const color = pinta === "♦" || pinta === "♥" ? "red" : "black";

  // 8. Pinta superior
  const pintaSuperiorDiv = document.createElement("div");
  pintaSuperiorDiv.classList.add("pinta-superior");
  pintaSuperiorDiv.textContent = pinta;
  pintaSuperiorDiv.style.color = color;
  cardDiv.appendChild(pintaSuperiorDiv);

  // 9. Valor central
  const valorDiv = document.createElement("div");
  valorDiv.classList.add("valor-central");
  valorDiv.textContent = valor;
  valorDiv.style.color = color;
  cardDiv.appendChild(valorDiv);

  // 10. Pinta inferior
const pintaInferiorDiv = document.createElement("div");
pintaInferiorDiv.classList.add("pinta-inferior");
pintaInferiorDiv.textContent = pinta;
pintaInferiorDiv.style.color = color;
cardDiv.appendChild(pintaInferiorDiv);
};