const botonesComprar = document.querySelectorAll(".producto button");
const modal = document.getElementById("modal-compra");
const cerrar = document.querySelector(".cerrar");
const cerrarBtn = document.querySelector(".cerrar-btn");

botonesComprar.forEach(boton => {
  boton.addEventListener("click", () => {
    modal.classList.add("show");
  });
});

cerrar.addEventListener("click", () => {
  modal.classList.remove("show");
});

cerrarBtn.addEventListener("click", () => {
  modal.classList.remove("show");
});

window.addEventListener("click", e => {
  if (e.target == modal) {
    modal.classList.remove("show");
  }
});
